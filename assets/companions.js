(function(root){
'use strict';
const levels=[0,5,20,50], names=['Iniciante','Aprendiz','Experiente','Mestre'];
function level(h){return h>=50?3:h>=20?2:h>=5?1:0;}
function svg(k,l,m){
 l=Math.max(0,Math.min(3,Number(l)||0)); m=['run','rest','done','idle','light','map','file'].includes(m)?m:'idle';
 const colors={atlas:['#7792bc','#d9e2ed','#354d73'],lumi:['#dba184','#f3dfcd','#a97065'],nox:['#827da9','#c4b8e4','#504669'],pixel:['#e2d5c8','#90d9ff','#293c62']};
 if(!colors[k])return ''; const [a,b,c]=colors[k];
 const path=(d,f,extra='')=>`<path d="${d}" fill="${f}" ${extra}/>`;
 const line=(d,col,w=3)=>path(d,'none',`stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
 const rect=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const ell=(x,y,rx,ry,f)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
 const eyes=(col,x=78,y=89)=>`<g class="ec-eyes">${line(m==='rest'?`M${x-7} ${y}q7 7 14 0 M${200-x-7} ${y}q7 7 14 0`:`M${x-7} ${y}q7 -11 14 0 M${200-x-7} ${y}q7 -11 14 0`,col)}</g>`;
 let o=`<svg class="ec-art ec-${k} ec-${m}" viewBox="0 0 200 185" role="img" aria-label="${k} · ${names[l]}" xmlns="http://www.w3.org/2000/svg">${ell(100,169,48,5,'#00000018')}<g class="ec-body">`;
 if(k==='pixel'){
 o+=`<g class="ec-leaf">${line('M100 57 Q100 38 96 31','#85a978')}${path('M96 39 Q75 39 75 22 Q96 20 96 39 M97 39 Q99 18 119 22 Q120 39 97 39','#85a978')}${l===3?ell(96,23,7,7,'#e5c17e'):''}</g>`;
 o+=rect(45,80,12,23,6,'#b4b9d1')+rect(143,80,12,23,6,'#b4b9d1')+rect(52,55,96,73,32,a)+rect(62,65,76,52,23,'#15243e')+eyes(b,81,90)+line(m==='rest'?'M95 103 Q100 99 105 103':'M94 101 Q100 108 106 101',b,2.8)+rect(69,122,62,35,14,'#d6c7b9');
 if(l>=1&&m!=='rest'&&m!=='done')o+=rect(71,122,58,28,5,c)+line('M100 129 V143 M93 136 H107','#86b8ff',2);
 if(l>=2)o+=rect(154,111,29,35,5,'#46618a')+line('M160 120 H177 M160 127 H173 M160 134 H177','#a7d4ff',1.5);
 }else if(k==='atlas'){
 o+=path('M57 77 L54 40 L80 55 Q100 47 120 55 L146 40 L143 77',a)+ell(100,108,48,52,a)+ell(100,124,30,32,b)+ell(79,87,23,25,'#e7eaf1')+ell(121,87,23,25,'#e7eaf1')+path('M92 101 H108 L100 113 Z','#d6ac72')+eyes('#263a5a');
 if(l>=1)o+=`<g fill="none" stroke="${c}" stroke-width="2.5"><circle cx="78" cy="87" r="21"/><circle cx="122" cy="87" r="21"/><path d="M99 85 H101"/></g>`;
 if(l>=2)o+=path('M62 113 L71 153 L100 141 L129 153 L138 113 L100 124 Z',c)+path('M96 120 H104 L100 136 Z','#d6b477');
 if(l>=3)o+=path('M61 38 L100 23 L139 38 L100 53 Z',c,'stroke="#d6b477" stroke-width="1.5"')+path('M77 43 V55 Q100 66 123 55 V43',c)+line('M137 39 V62','#d6b477');
 }else if(k==='lumi'){
 o+=`<g class="ec-tail">${path('M129 149 Q179 154 170 111 Q149 120 137 130',a)}${path('M170 111 Q177 129 165 139 L151 127 Z',b)}</g>`+ell(100,133,34,29,a)+path('M53 77 L51 34 Q70 34 85 57 H115 Q130 34 149 34 L147 77',a)+path('M60 48 L77 62 L62 70 Z M140 48 L123 62 L138 70 Z','#edc0af')+ell(100,86,50,36,a)+path('M51 88 Q72 75 100 100 Q128 75 149 88 Q141 122 100 122 Q59 122 51 88',b)+eyes('#654a4d',75)+line('M95 106 Q100 111 105 106','#654a4d')+ell(100,100,5,3,'#654a4d');
 if(l>=1)o+=path('M70 119 Q100 131 130 119 L127 132 Q100 142 73 132 Z M118 128 L136 150 L121 153 L108 132',c);
 if(l>=2)o+=rect(75,139,50,24,7,'#ad7965')+line('M90 140 V134 Q100 128 110 134 V140','#e8c8a5');
 if(l>=3)o+=path('M128 49 L133 58 L143 59 L136 66 L138 76 L128 71 L119 76 L121 66 L114 59 L124 58 Z','#e5c17e');
 }else{
 o+=line('M130 148 Q176 157 169 126',a,12)+ell(100,134,34,29,a)+path('M55 76 L54 38 L84 57 H116 L146 38 L145 76',a)+path('M62 48 L77 63 L63 67 Z M138 48 L123 63 L137 67 Z','#c1a9ce')+rect(52,56,96,68,32,a)+eyes('#e9e1f5',75)+line('M100 100 V104 Q95 109 91 104 M100 104 Q105 109 109 104','#e9e1f5',2.8)+path('M96 97 H104 L100 102 Z','#e4bbce');
 if(l>=1)o+=line('M55 83 Q51 35 100 35 Q149 35 145 83',b,6)+rect(44,76,15,29,7,'#b3a5d8')+rect(141,76,15,29,7,'#b3a5d8');
 if(l>=2)o+=path('M68 119 L60 156 Q100 174 140 156 L132 119 Q100 140 68 119',c)+line('M100 132 V158','#a59ac6',2);
 if(l>=3)o+=path('M113 135 A11 11 0 1 0 126 149 A9 9 0 0 1 113 135','#e5c17e');
 }
 if(m==='run'&&k!=='pixel')o+=`<g class="ec-book">${path('M65 123 Q83 118 100 130 Q117 118 135 123 L135 151 Q117 146 100 156 Q83 146 65 151 Z',c)}${path('M69 120 Q85 117 100 127 Q115 117 131 120 L131 145 Q115 142 100 151 Q85 142 69 145 Z','#e8dfd2')}${line('M100 127 V151 M75 128 L93 133 M107 133 L125 128','#b5a89e',1.3)}${ell(66,136,7,10,a)}${ell(134,136,7,10,a)}</g>`;
 if(k==='lumi' && m==='light'){
   o+='<g class="as-lamp">'+ell(148,133,27,27,'#f4cf7636')+line('M141 124v-4q6-10 12 0v4','#886546',2)
     +rect(137,123,21,24,4,'#795a47')+rect(140,126,15,16,2,'#ffe8a3')+line('M142 145h12','#edc778',2)+'</g>';
 }
 if(k==='atlas' && m==='map'){
   o+='<g class="as-chart">'+path('M58 123l24-5 23 6 27-6 9 28-26 8-22-7-24 8z','#ebdbb4')
     +line('M72 140l15-10 17 9 16-11 10 5','#8278a0',1.8);
   for(const [x,y] of [[72,140],[87,130],[104,139],[120,128],[130,133]])o+=ell(x,y,2.6,2.6,'#586188');
   o+='</g>';
 }
 if(k==='pixel' && m==='file'){
   o+=rect(102,141,56,17,4,'#7f9fb6')+rect(99,137,56,17,4,'#bddbe2')
     +'<g class="as-filing">'+rect(98,129,55,19,4,'#eaf3ef')+line('M105 136h21m-21 5h14','#527487',1.8)+'</g>';
 }
 if(m==='rest')o+=`<text x="158" y="58" fill="${a}" font-size="14">z</text><text x="174" y="42" fill="${a}" font-size="18">Z</text>`;
 if(m==='done')o+=ell(100,145,15,15,'#365c52')+line('M92 145 L98 151 L109 139','#9bd9bb');
 if(l===3||m==='done')for(const [x,y] of [[28,61],[168,42],[171,92]])o+=line(`M${x-4} ${y}h8 M${x} ${y-4}v8`,'#e5c17e',1.8);
 return o+'</g></svg>';
}
root.EstudosCompanions={svg,level,levels,names};
})(typeof window==='undefined'?globalThis:window);

/* Optional WebGL companion layer. The SVG collection also works offline on its own. */
if (typeof document !== 'undefined' && document.currentScript) {
  const layer = document.createElement('script');
  layer.src = new URL('companions-3d.js',document.currentScript.src).href;
  document.head.appendChild(layer);
}
