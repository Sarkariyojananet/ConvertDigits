const TOOL_PATH=/^\/tools\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/;
export function contactToolHref(path=''){
 const m=String(path).match(TOOL_PATH);
 return m?'/contact/#report-'+m[1]+'/'+m[2]:'/contact/';
}
export function toolPathFromHash(hash){
 const m=String(hash).match(/^#report-([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
 return m?'/tools/'+m[1]+'/'+m[2]+'/':null;
}
