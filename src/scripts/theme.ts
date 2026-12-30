type ThemeMode = 'light' | 'dark' | 'system';
const KEY='convertdigits-theme';
const isMode=(v:unknown):v is ThemeMode => v==='light'||v==='dark'||v==='system';
const labels:Record<ThemeMode,string>={light:'Light',dark:'Dark',system:'System'};
export function initializeTheme(){
  const root=document.documentElement;
  const select=document.querySelector<HTMLSelectElement>('#theme-select');
  const indicator=document.querySelector<SVGElement>('.theme-indicator');
  const meta=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const menu=document.querySelector<HTMLDetailsElement>('#theme-menu');
  const trigger=document.querySelector<HTMLElement>('#theme-trigger');
  const label=document.querySelector<HTMLElement>('#theme-label');
  const choices=[...document.querySelectorAll<HTMLButtonElement>('[data-theme-choice]')];
  const control=document.querySelector<HTMLElement>('#theme-control');
  const mq=matchMedia('(prefers-color-scheme: dark)');
  let mode:ThemeMode=isMode(root.dataset.themeMode)?root.dataset.themeMode:'system';
  const icons:Record<ThemeMode,string>={
    system:'<rect x="3" y="4" width="14" height="10" rx="2"/><path d="M7 17h6M10 14v3"/>',
    light:'<circle cx="10" cy="10" r="3.4"/><path d="M10 1.8v2m0 12.4v2M1.8 10h2m12.4 0h2M4.2 4.2l1.4 1.4m8.8 8.8 1.4 1.4m0-11.6-1.4 1.4m-8.8 8.8-1.4 1.4"/>',
    dark:'<path d="M16.6 12.4A7.2 7.2 0 0 1 7.6 3.4a7.2 7.2 0 1 0 9 9Z"/><path d="M14.8 2v5m-2.5-2.5h5"/>'
  };
  function apply(value:ThemeMode,persist=false){
    mode=value;
    const resolved=mode==='system'?(mq.matches?'dark':'light'):mode;
    root.dataset.themeMode=mode;root.dataset.theme=resolved;
    if(select)select.value=mode;
    if(indicator)indicator.innerHTML=icons[mode];
    if(meta)meta.content=resolved==='dark'?'#111827':'#f7f8fc';
    if(label)label.textContent=labels[mode];
    if(trigger)trigger.setAttribute('aria-label','Color theme: '+labels[mode]);
    for(const choice of choices)choice.setAttribute('aria-pressed',String(choice.dataset.themeChoice===mode));
    if(persist){try{localStorage.setItem(KEY,mode);}catch{}}
  }
  select?.addEventListener('change',()=>{if(isMode(select.value))apply(select.value,true);});
  if(menu&&control&&trigger){
    menu.hidden=false; if(select)select.hidden=true;control.classList.add('theme-enhanced');
    const close=(returnFocus=false)=>{menu.open=false;if(returnFocus)trigger.focus({preventScroll:true});};
    for(const choice of choices)choice.addEventListener('click',()=>{const v=choice.dataset.themeChoice;if(isMode(v)){apply(v,true);close(true);}});
    menu.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.open){event.preventDefault();close(true);}});
    document.addEventListener('pointerdown',event=>{if(menu.open&&event.target instanceof Node&&!menu.contains(event.target))close();});
    document.addEventListener('focusin',event=>{if(menu.open&&event.target instanceof Node&&!menu.contains(event.target))close();});
  }
  mq.addEventListener('change',()=>{if(mode==='system')apply(mode);});
  window.addEventListener('storage',event=>{if(event.key===KEY || event.key===null)apply(isMode(event.newValue)?event.newValue:'system');});
  apply(mode);
}