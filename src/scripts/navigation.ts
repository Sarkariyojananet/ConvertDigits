export function initializeNavigation() {
  const top = document.querySelector<HTMLElement>('#top');
  const floating = document.querySelector<HTMLButtonElement>('#floating-top');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (floating && top) {
    floating.hidden = false;
    const update = () => {
      const visible = window.scrollY > 440;
      if (!visible && document.activeElement === floating) top.focus({preventScroll:true});
      floating.classList.toggle('is-visible',visible);
      floating.tabIndex=visible?0:-1;
      if(visible) floating.removeAttribute('aria-hidden'); else floating.setAttribute('aria-hidden','true');
    };
    const goTop = (event?:Event) => {
      event?.preventDefault();
      top.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'});
    };
    floating.addEventListener('click',goTop);
    document.querySelector('.back-top')?.addEventListener('click',goTop);
    window.addEventListener('scroll',update,{passive:true}); window.addEventListener('pageshow',update);update();
  }
  const drawer=document.querySelector<HTMLDialogElement>('#mobile-drawer');
  const trigger=document.querySelector<HTMLButtonElement>('#drawer-open');
  const close=document.querySelector<HTMLButtonElement>('#drawer-close');
  if(!drawer||!trigger||!close||typeof drawer.showModal!=='function') return;
  const mobile=matchMedia('(max-width:850px)');
  document.documentElement.classList.add('drawer-ready');
  trigger.hidden=false;
  let closing=false, closeTimer:number|undefined;
  function cleanUp(){
    if(closeTimer!==undefined){clearTimeout(closeTimer);closeTimer=undefined;}
    closing=false;drawer!.classList.remove('is-visible','is-closing');document.documentElement.classList.remove('drawer-active');trigger!.setAttribute('aria-expanded','false');
    if(mobile.matches)trigger!.focus({preventScroll:true});
  }
  const finishClose=()=>{if(drawer.open)drawer.close();};
  function closeDrawer(immediate=false){
    if(!drawer!.open||closing&&!immediate)return;
    closing=true;drawer!.classList.remove('is-visible');drawer!.classList.add('is-closing');
    if(immediate||reduce.matches){finishClose();return;}
    closeTimer=window.setTimeout(finishClose,230);
  }
  trigger.addEventListener('click',()=>{
    if(!mobile.matches||drawer.open)return;
    drawer.showModal();trigger.setAttribute('aria-expanded','true');document.documentElement.classList.add('drawer-active');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(drawer.open&&!closing)drawer.classList.add('is-visible');}));
  });
  close.addEventListener('click',()=>closeDrawer());
  drawer.addEventListener('cancel',e=>{e.preventDefault();closeDrawer();});
  drawer.addEventListener('close',cleanUp);
  drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDrawer();}});
  mobile.addEventListener('change',()=>{if(!mobile.matches)closeDrawer(true);});
  window.addEventListener('pageshow',e=>{if(e.persisted&&drawer.open)closeDrawer(true);});
}