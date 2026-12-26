/* Resolve once per page. Late writes always belong to the original profile. */
(() => {
  'use strict';
  const prefix='estudos.cloud.v1.', sessionKey=prefix+'session';
  const read=k=>JSON.parse(localStorage.getItem(k)||'null');
  const ownerOf=s=>s?.access_token && typeof s.user?.id==='string' && s.user.id || null;
  const owner=ownerOf(read(sessionKey));
  // Keep the old device binding immutable. Unlinked history stays with guests.
  const legacy=read(prefix+'owner');
  const suffix=id=>id===legacy?'':id?'.user.'+encodeURIComponent(id):'.guest';
  const key=(name,id=owner)=>name+suffix(id);
  const main=id=>key('estudos_soldado_pe_v1',id);
  const current=()=>ownerOf(read(sessionKey))===owner;
  function reload(){
    document.documentElement.hidden=true;
    location.reload();
  }
  function check(){if(!current())reload();}
  window.addEventListener('storage',e=>{if(!e.key||e.key===sessionKey)check();});
  window.addEventListener('pageshow',check);
  window.addEventListener('focus',check);
  window.StudyProfiles=Object.freeze({owner,key,main,current,reload,sessionKey});
})();
