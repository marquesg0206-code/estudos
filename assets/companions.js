(function(root){
'use strict';
const levels=[0,5,20,50], names=['Iniciante','Aprendiz','Experiente','Mestre'];
function level(h){return h>=50?3:h>=20?2:h>=5?1:0;}
root.EstudosCompanions={level,levels,names};
})(typeof window==='undefined'?globalThis:window);
if (typeof document !== 'undefined' && document.currentScript) {
  const layer = document.createElement('script');
  layer.src = new URL('companions-3d.js',document.currentScript.src).href;
  document.head.appendChild(layer);
}
