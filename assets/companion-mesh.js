/* Generate one character at a time, away from the timer's UI thread.
   Local coordinates use +Y up and +Z toward the camera. */
'use strict';
const pi=Math.PI,T=2*pi,{cos,sin,sqrt,abs,pow}=Math,S=[-1,1];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x],norm=a=>mul(a,1/(Math.hypot(...a)||1)),sp=(x,p)=>Math.sign(x)*pow(abs(x),p),mix=(a,b,t)=>add(mul(a,1-t),mul(b,t)),rgb=c=>c.match(/../g).map(h=>pow(parseInt(h,16)/255,2.2));
function rot([x,y,z],[a=0,b=0,c=0]){[y,z]=[cos(a)*y-sin(a)*z,sin(a)*y+cos(a)*z];[x,z]=[cos(b)*x+sin(b)*z,cos(b)*z-sin(b)*x];return [cos(c)*x-sin(c)*y,sin(c)*x+cos(c)*y,z]}
const O=[0,0,0];let groups,g;
function start(n){groups=[];group(n,O,-1)}
function group(name,p,parent=0,wave=null){g={name,p,parent,wave,parts:[]};return groups.push(g)-1}
function grid(c,N,M,fn,loop=false,gloss=0){
 let pos=[],tri=[],n=[],col=[],color=typeof c=='string'?rgb(c):null;
 for(let j=0;j<(loop?M:M+1);j++)for(let i=0;i<N;i++){
   let k=j*N+i,a=j*N+(i+1)%N,b=(j+1)%M*N+i,d=(j+1)%M*N+(i+1)%N;if(!loop){b=k+N;d=a+N}
   pos.push(fn(i/N,j/M));n.push([0,0,0]);col.push(color||rgb(c(i/N,j/M)));if(j<M)tri.push(k,b,a,a,b,d)
 }
 for(let i=0;i<tri.length;i+=3){let a=tri[i],b=tri[i+1],d=tri[i+2],v=cross(sub(pos[b],pos[a]),sub(pos[d],pos[a]));for(let k of [a,b,d])n[k]=add(n[k],v)}
 if(!loop)for(let off of [0,M*N])if(Math.hypot(...sub(pos[off],pos[off+N/2]))<.0001){let u=n.slice(off,off+N).reduce(add,O);for(let i=0;i<N;i++)n[off+i]=u}
 g.parts.push({pos,n:n.map(norm),tri,col,gloss})
}
function ball(c,p,r,e=1,ang=[],N=24,M=16,gloss=0,bend=null){
 let [a,b]=Array.isArray(e)?e:[e,e];grid(c,N,M,(u,t)=>{let f=(t-.5)*pi,h=sp(sin(f),a),w=sp(cos(f),a),v=[w*sp(cos(u*T),b),h,w*sp(sin(u*T),b)].map((x,i)=>x*r[i]);return add(p,rot(bend?bend(v,h):v,ang))},false,gloss)}
function line(c,pts,r,steps=16,N=10,caps=true,loop=false){
 let path=t=>{let x=t*(pts.length-1),i=Math.min(Math.floor(x),pts.length-2),f=x-i,v=pts[i],w=pts[i+1],l=pts[i-1]||v,h=pts[i+2]||w;return v.map((a,k)=>a+.5*f*(w[k]-l[k]+f*(2*l[k]-5*a+4*w[k]-h[k]+f*(-l[k]+3*a-3*w[k]+h[k]))))};
 let rr=typeof r=='function'?r:()=>r, ref,frame=[];for(let j=0;j<=steps;j++){let t=j/steps,d=norm(sub(path(Math.min(1,t+.001)),path(Math.max(0,t-.001))));if(!ref)ref=abs(d[2])>.92?[1,0,0]:[0,0,1];let b=norm(cross(ref,d));ref=cross(d,b);frame.push([path(t),b,ref])}
 grid(c,N,steps,(u,t)=>{let [p,x,z]=frame[Math.round(t*steps)];return add(p,mul(add(mul(x,cos(u*T)),mul(z,-sin(u*T))),rr(t)))},loop)
 if(caps)for(let i of [0,1]){let q=rr(i);if(q>.003)ball(typeof c=='string'?c:c(0,i),path(i),[q,q,q],1,[],10,6)}
}
function ring(c,p,w,h,r,axis=0){grid(c,10,48,(u,t)=>add(p,rot([(w+r*cos(u*T))*cos(t*T),(h+r*cos(u*T))*sin(t*T),r*sin(u*T)],[0,axis])),true)}
function dot3(c,x,y,z,r,rx=1){ball(c,[x,y,z],[r*rx,r,r],1,[],14,10)}
function ear(c,s,x,y,z,w,h,lean,depth,inner){
 for(let j=0;j<=(inner?1:0);j++)grid(j?inner:c,28,22,(u,t)=>{
 let a=1.18*t-.18,k=j?.155+.667*a:a,r=pow(1-Math.max(a,0),.68)*Math.sqrt(Math.max(0,1-(Math.min(0,a)/.18)**2))*(j?.59:1),dz=j?depth*(1-k)**.68*.82:0;
 return [s*(x+lean*k)+w*r*cos(u*T),y+h*k,z+depth*r*sin(T*u)*(j?.40:1)+dz-.09*k]})
}
function smile(c,x,y,z,w,h,r){line(c,[[-1,0],[-.52,.75],[0,1],[.52,.75],[1,0]].map(([i,j])=>[x+w*i,y+h*j,z-i*i*.014-(c==ink?.042*i*Math.sign(x):c=="fff8ff"?.037*i*Math.sign(x):0)]),r,12)}
const snow='fff6e6',ink='302538',peach='f69390',gold='ffbc51',milk='fffafa';
function face(c,y,z,nose,ns=.10){ball(nose,[0,y,z],[ns,.067,.057],.75,[],20,12,0,([x,y,z],h)=>[x*(1+.52*h),y,z]);line(c,[[0,y-.038,z+.012],[0,y-.13,z-.012]],.021,4);for(let s of S)line(c,[[0,y-.11,z-.016],[s*.086,y-.159,z-.028],[s*.164,y-.135,z-.04],[s*.192,y-.104,z-.055]],.023,12)}
function star(c,p,r,angle=0){grid(c,32,8,(u,t)=>{let l=r*pow(.5+.5*cos(4*T*u),2)*.51+r*.49;return add(p,rot([l*cos(T*u)*sin(pi*t),-.26*r*cos(pi*t),l*sin(T*u)*sin(pi*t)],[pi/2,angle]))})}
function eye(x,y,z,r){ball('212238',[x,y,z],[r,r*1.08,r*.56],1,[],28,18,1);dot3(milk,x-r*.27,y+r*.35,z+.51*r,.22*r);dot3('c8dafa',x+.38*r,y-.25*r,z+.51*r,.095*r)}
function feet(c,x,y,z=.21){for(let s of S)ball(c,[s*x,y,z],[.268,y,.338],.81,[0,s*.16])}
function nox(){
 start('Nox');let fur='9288c8',lite='b5a6e4',coat='574877',edge='77669c',pad='d0bcff';
 feet(fur,.35,.159);ball(coat,[0,.62,0],[.785,.58,.585],.72,[],36,20,0,([x,y,z],h)=>[x*(1-h*.21),y,z*(1-h*.13)]);
 ball(edge,[0,.94,-.13],[.816,.37,.68],.8,[],32);ball(edge,[0,.21,.02],[.792,.099,.591],.72);
 line(lite,[[0,.20,.604],[0,.52,.606],[0,.9,.541]],.019,10);ball(pad,[0,.82,.593],[.047,.085,.024],.52);
 for(let s of S){ball(coat,[s*.697,.591,.134],[.229,.427,.28],.89,[-.33,0,s*.26]);ball(edge,[s*.61,.385,.36],[.215,.139,.196],.78,[0,0,s*.32]);ball(fur,[s*.573,.304,.403],[.17,.16,.175])}
 group('Cauda',[.36,.36,-.3],0,['y',.14]);line(fur,[[.37,.34,-.3],[.91,.305,-.38],[1.3,.4,-.32],[1.48,.63,-.18],[1.46,.935,-.09]],t=>.123+.023*t,30,18);
 group('Cabeca e fones',[0,1.26,0],0,['z',.043]);ball(fur,[0,1.814,0],[1.038,.809,.802],.84,[],52,36);
 for(let s of S){
 ear(fur,s,.68,2.235,0,.347,.754,.301,.289,'efbadb');
 smile('fff8ff',s*.479,1.901,.763,.146,.123,.035);
 ball('db9dc9',[s*.662,1.715,.714],[.126,.061,.027],1,[0,s*.47]);
 }
 face('fff0ff',1.698,.826,'ffc2cf');
 line(pad,[[-1.054,1.88,0],[-1.02,2.29,0],[-.82,2.698,0],[-.45,2.947,0],[0,3.007,0],[.45,2.947,0],[.82,2.698,0],[1.02,2.29,0],[1.054,1.88,0]],.074,48,14);
 for(let s of S){
 ball('6a578f',[s*.999,1.878,0],[.169,.376,.364],.68);
 ball(pad,[s*1.118,1.878,0],[.186,.35,.345],.61);
 ball('ab96df',[s*1.271,1.878,0],[.057,.242,.244],.78);
 star(snow,[s*1.331,1.88,0],.144,s*pi/2)
 }
}
function lumi(){
 start('Lumi');let fox='e3936a',cream='fff1d9',brown='915441',rim='be7756';
 feet(brown,.329,.153);ball(fox,[0,.644,0],[.695,.601,.556],.82);ball(cream,[0,.574,.392],[.47,.42,.187]);
 group('Cauda',[.4,.33,-.26],0,['x',.16]);
 grid((u,t)=>t>.613+.035*cos(6*u*T)?cream:fox,32,32,(u,t)=>{
 let r=.395*pow(sin(t*pi),.72);return [.238+1.418*t+r*cos(u*T)*(.14+.68*t),.289+.17*t+.81*t**3-r*cos(u*T)*(1-t*.39),-.375+.20*t+r*sin(u*T)]});
 group('Leitura',[0,.49,0]);
 ball(brown,[0,.59,.625],[.569,.399,.108],.22,[-.1]);ball(cream,[0,.944,.64],[.516,.041,.074],.34);ball(rim,[0,.6,.719],[.554,.374,.038],.2,[-.1]);star('ffd993',[0,.626,.76],.134);for(let s of S){ball(fox,[s*.588,.615,.316],[.213,.231,.383],.9,[.1,-s*.44]);ball(brown,[s*.519,.575,.697],[.153,.127,.132])}
 ball('a85343',[0,1.045,0],[.71,.188,.578],.7);
 group('Cabeca',[0,1.31,0],0,['z',.048]);ball(fox,[0,1.833,0],[1.074,.845,.814],.88,[],52,34);
 for(let s of S){
 ear(fox,s,.65,2.193,0,.421,.852,.34,.342,'ffcbad');
 ball(cream,[s*.44,1.51,.46],[.60,.345,.297],.95,[0,s*.32,s*.22],32,22);
 smile(ink,s*.461,1.86,.758,.136,.093,.031);
 ball(peach,[s*.657,1.665,.718],[.108,.053,.025],1,[0,s*.47]);
 ball('fabb90',[s*.176,2.387,.596],[.049,.097,.029],1,[-.49,0,-s*.42]);
 }
 ball(cream,[0,1.491,.693],[.439,.301,.193]);face(ink,1.653,.91,'472c33',.112)
}
function owl(pip){
 let feather=pip?'4cb886':'7699cb',wing=pip?'31936c':'435982',belly=pip?'bef1b9':'dbeaf5',dark=pip?'20524c':'344765',frame=pip?'263e45':'37486b',tuft=pip?'6ad295':'92b4de';
 start(pip?'Pip':'Atlas');feet('f1a14a',.385,.123,.203);
 ball(feather,[0,1.128,0],[1.015,1.1,.753],.91,[],36,23);ball(belly,[0,.966,.47],[.829,.819,.368],.91,[],36,24);
 for(let s of S){ball(wing,[s*.89,1.101,.013],[.305,.704,.468],.95,[.16,0,s*.316]);for(let i=0;i<3;i++)ball(wing,[s*(.97+i*.086),.643+i*.046,.189-i*.098],[.136,.21,.189],1,[0,0,s*.31])}
 if(pip){
 let book=group('Livro aberto',[0,.59,.82],0,['x',.06]);
 for(let s of S){
 ball('e1893a',[s*.323,.561,.906],[.366,.356,.067],.22,[0,s*.27,s*.043]);ball('ffe5a0',[s*.319,.585,.944],[.342,.327,.06],.20,[0,s*.27,s*.043]);ball(snow,[s*.311,.586,.993],[.313,.302,.044],.24,[0,s*.27,s*.043]);
 for(let j=0;j<4;j++)line(j?'dcb27a':'ae795a',[[s*.144,.738-j*.093,1.09],[s*(j==3?.359:.481),.752-j*.093,j==3?1.028:1.000]],.014,4,8);
 ball(wing,[s*.744,.512,.703],[.186,.224,.306],.81,[0,-s*.47,s*.32])
 }
 ball('eab047',[0,.556,.993],[.045,.345,.069],.7);ball('e7745e',[.354,.282,1.012],[.051,.125,.015],.29)

 group('Folha',[0,.58,1.124],book);
 ball(snow,[.292,.58,1.046],[.297,.294,.017],.23,[0,.26,.043],20,12);
 for(let j=0;j<4;j++)line(j?'dcb27a':'ae795a',[[.12,.738-j*.093,1.118],[.455,.752-j*.093,1.029]],.011,4,8);
 }else{
 for(let s of S){
 ball(wing,[s*.407,.591,.692],[.475,.397,.133],.49,[0,s*.41,s*.38]);
 ball('a4bde7',[s*.265,.802,.863],[.33,.147,.058],.42,[0,s*.29,s*.57]);
 ball('f6fbff',[s*.253,.934,.846],[.274,.116,.051],.3,[0,s*.28,-s*.39]);
 }
 ball('df923f',[0,.616,.978],[.092,.228,.045],.4,[],18,12,0,([x,y,z],k)=>[x*(1-.27*k),y,z]);ball(gold,[0,.861,.999],[.118,.107,.066],.53,[0,0,pi/4]);star(gold,[.571,.587,.81],.086,.48)
 }
 if(!pip){
 group('Caderneta',[0,.42,1]);
 ball('4467a1',[0,.379,1.006],[.621,.215,.108],.33,[-.43]);
 ball(snow,[0,.417,1.035],[.583,.187,.11],.33,[-.43]);
 for(let i=0;i<3;i++)line('95abc6',[[-.44,.48-.071*i,1.132+.03*i],[-.11,.48-.071*i,1.132+.03*i]],.011,3,8);
 group('Lapis',[.25,.52,1.18]);
 line('eeb751',[[.221,.508,1.177],[.641,1.071,1.104]],.055,6);
 line('fdd6a2',[[.155,.424,1.19],[.221,.508,1.177]],t=>.017+.038*t,6);
 dot3(ink,.151,.416,1.19,.024);
 ball('e18882',[.659,1.094,1.10],[.058,.084,.058],.6,[0,0,-.64]);
 ball(wing,[.544,.659,1.01],[.209,.158,.201],.84,[0,-.34,.27]);
 group('Asa',[0,.49,0]);ball(wing,[-.654,.55,.895],[.18,.18,.231],.84);
 }
 let head=group('Cabeca',[0,1.446,0],0,['z',pip?.046:.034]);
 ball(feather,[0,1.878,0],[1.086,.848,.798],.88,[],42,28);
 for(let s of S){
 ear(feather,s,.627,2.267,-.08,.422,.806,.365,.319,tuft);
 ball(pip?'83da9c':'e1edff',[s*.461,1.834,.566],[.576,.531,.264],.93,[0,s*.328],32,21);
 let x=s*.463,y=1.854;
 if(pip){ball('e0f5c6',[x,y,.762],[.353,.357,.113]);eye(x,y,.838,.253)}
 else smile(frame,x,y-.019,.857,.16,.115,.03);
 if(!pip){let id=groups.findIndex(a=>a.name=='Oculos');if(id<0)id=group('Oculos',[0,1.85,.82],head);g=groups[id]}
 ring(frame,[x,y,.877],pip?.368:.431,pip?.369:.438,.034,s*.122);
 dot3(gold,s*(pip?.832:.896),y,.835,.052);line(frame,[[s*(pip?.832:.896),y,.835],[s*1.019,y,.646],[s*1.06,1.818,.324],[s*1.013,1.798,.145]],.028,12);
 g=groups[head];ball(pip?'f3ba87':'f4aec1',[s*.792,1.453,.675],[.109,.049,.031],1,[0,s*.33]);
 ball(tuft,[s*.143,2.459,.581],[.056,.127,.045],1,[-.62,0,s*.413])
 }
 if(!pip)g=groups.find(a=>a.name=='Oculos');line(frame,[[-.101,1.863,.925],[0,1.923,.936],[.101,1.863,.925]],.031,10);
 g=groups[head];ball('f29641',[0,1.518,.858],[.122,.132,.107],.82,[],22,14,0,([x,y,z],h)=>[x*(1+.56*h),y,z]);ball('ffca63',[0,1.586,.885],[.139,.097,.123],.86)
}
function pixel(){
 start('Pixel');let shell='fff0d8',blue='344776',glass='142443',cyan='79f1ff',accent='698fda';
 feet(blue,.314,.139,.094);ball(shell,[0,.62,0],[.668,.523,.451],.49);
 ball(blue,[0,.62,.131],[.627,.448,.384],.46);ball('48639c',[0,.6,.488],[.427,.317,.052],.41);
 for(let i=0;i<2;i++)ball(cyan,[0,.626,.55],[.032,.155,.019],.68,[0,0,i*pi/2]);
 for(let s of S){
 ball(accent,[s*.679,.746,.001],[.144,.177,.174]);ball(shell,[s*.805,.584,.063],[.152,.273,.167],.71,[-.3,0,s*.254]);ball(blue,[s*.857,.39,.116],[.142,.146,.153])
 }
 let screen=group('Cabeca',[0,1.071,0],0,['y',.096]);
 for(let s of S){ball(accent,[s*1.066,1.742,0],[.178,.312,.257],.68);ball(blue,[s*1.176,1.742,0],[.085,.215,.207],.68);dot3(cyan,s*1.245,1.742,0,.074)}
 ball(shell,[0,1.76,0],[1.098,.743,.656],.589,[],52,32);
 ball(blue,[0,1.752,.346],[.957,.613,.415],.61,[],48,28);ball(glass,[0,1.752,.42],[.896,.559,.374],.61,[],46,28,1);
 for(let s of S){

 for(let j=0;j<2;j++)ball('fb9fc5',[s*(.495+.075*j),1.673,.775-j*.012],[.02,.05,.016],.72,[0,s*.28,-.24])
 }
for(let mood of ['Foco','Sorriso','Estrelas','Sono']){
 group(mood,[0,1.75,.79],screen);
 for(let s of S){
 if(mood==='Foco')ball(cyan,[s*.403,1.857,.787],[.049,.103,.036],.65);
 if(mood==='Sorriso')smile(cyan,s*.403,1.834,.79,.122,.102,.033);
 if(mood==='Sono')smile(cyan,s*.403,1.841,.79,.129,-.056,.026);
 if(mood==='Estrelas')star('ffdb79',[s*.403,1.865,.803],.156);
 }
 if(mood==='Sono')dot3(cyan,0,1.626,.798,.043);
 else smile(cyan,0,1.655,.804,.143,mood==='Foco'?-.055:-.091,.023);
 }
 g=groups[screen];ball(blue,[0,2.496,0],[.196,.058,.178],.66);
 line('50aa78',[[0,2.51,0],[0,2.746,0],[-.073,2.889,0]],.046,10);
 for(let s of S){ball(s==1?'80d494':'64be85',[s*.255,2.866,0],[.321,.147,.103],.96,[0,0,s*.49],26,16,0,([x,y,z])=>[x,y+x*x*.641,z]);line('bef5a1',[[s*.067,2.762,.084],[s*.233,2.845,.106],[s*.405,2.963,.083]],.014,10)}
 group('Caderno',[1.336,.67,.24],0,['z',.103]);
 ball(accent,[1.336,.67,.24],[.289,.38,.092],.22,[0,0,-.104]);ball('426196',[1.345,.66,.293],[.26,.355,.072],.2,[0,0,-.104]);
 for(let j=0;j<3;j++)line('a8d7ff',[[1.216,.83-j*.104,.37],[j==2?1.347:1.488,.8-j*.104,.37]],.017,4)
}
function occlusion(parts){
 let pp=parts.flatMap(o=>o.pos),nn=parts.flatMap(o=>o.n),idx=[],len=pp.length,off=0;
 for(let o of parts){for(let i of o.tri)idx.push(i+off);off+=o.pos.length}
 let F=new Uint32Array(idx),R=312,X=new Float32Array(len),Y=X.slice(),Z=X.slice(),tot=X.slice(),ao=X.slice(),dep=new Float32Array(R*R);
 const K=24;for(let i=0;i<K;i++){
 let v=2*(i+.5)/K-1,f=i*2.3999632,w=sqrt(1-v*v),d=[w*cos(f),v,w*sin(f)],a=norm(cross(d,[0,1,0])),b=cross(d,a);dep.fill(-999);
 for(let j=0;j<len;j++){let p=pp[j],q=[p[0],p[1]-1.5,p[2]];X[j]=R/2+dot(a,q)*72;Y[j]=R/2+dot(b,q)*72;Z[j]=dot(d,q)*72}
 for(let j=0;j<F.length;j+=3){
 let h=F[j],k=F[j+1],l=F[j+2],x=X[h],y=Y[h],u=X[k]-x,v=Y[k]-y,s=X[l]-x,t=Y[l]-y,den=u*t-s*v;if(den<.001)continue;
 let xmin=Math.ceil(Math.min(x,X[k],X[l])),xmax=Math.max(x,X[k],X[l]),ymin=Math.ceil(Math.min(y,Y[k],Y[l])),ymax=Math.max(y,Y[k],Y[l]);
 for(let r=ymin;r<=ymax;r++)for(let c=xmin;c<=xmax;c++){
 let m=(c-x)*t-(r-y)*s,n=(r-y)*u-(c-x)*v;if(m<0||n<0||m+n>den)continue;
 let z=Z[h]+(m*(Z[k]-Z[h])+n*(Z[l]-Z[h]))/den;if(z>dep[r*R+c])dep[r*R+c]=z}
 }
 for(let j=0;j<len;j++){let ct=dot(nn[j],d);if(ct<=.05)continue;tot[j]+=ct;let dif=dep[Math.round(X[j])+R*Math.round(Y[j])]-Z[j];if(dif>1.1/ct)ao[j]+=ct*Math.max(.12,1-dif/89)}
 }
 let j=0;for(let p of parts){p.col=p.col.map(c=>{let k=1-.76*ao[j]/(tot[j]||1);j++;return c.map((x,i)=>x*(k+(1-k)*.08*i))})}
}

// Merge the shapes in each moving part into a draw call per material.
function pack(group, transfer) {
  const parts = [];
  for (const material of [0,1]) {
    const vertices=[], normals=[], colors=[], indices=[];
    for (const shape of group.parts) {
      if (shape.gloss!==material) continue;
      const base=vertices.length/3;
      for (let i=0;i<shape.pos.length;i++) {
        vertices.push(...sub(shape.pos[i],group.p));
        normals.push(...shape.n[i]);
        colors.push(...shape.col[i].map(x=>Math.min(255,Math.round(255*x))),255);
      }
      for (const i of shape.tri) indices.push(i+base);
    }
    if (!vertices.length) continue;
    const attributes=[new Float32Array(vertices),new Float32Array(normals),new Uint8Array(colors)];
    const faces=new Uint16Array(indices);
    for (const a of [...attributes,faces]) transfer.push(a.buffer);
    parts.push({attributes,faces,material});
  }
  return parts;
}
// Extra groups share the existing skeleton. Hidden levels incur no draw calls.
function flightCrew(key){
 const head=groups.findIndex(x=>x.name.startsWith('Cabeca'));
 const [coat,top]=({pip:['223259',2.53],atlas:['2c5367',2.54],lumi:['913e56',2.51],nox:['352e51',2.54],pixel:['275671',2.4]})[key];
 const gold='ffd268';
 group('Tripulacao',[0,top,0],head);
 if(key==='pip'||key==='lumi'){
   ball(coat,[0,top,.24],[.64,.23,.55],.68);
   ball(gold,[0,top-.105,.32],[.636,.046,.52],.68);
   ball('18243a',[0,top-.16,.65],[.61,.057,.412],.82);
   star(gold,[0,top+.04,.798],.108);
   for(const s of S)line(gold,[[s*.10,top+.03,.789],[s*.28,top+.06,.75]],.019);
 }
 if(key==='atlas'||key==='pixel'){
   for(const s of S){
     ball(coat,[s*.33,top-.19,.54],[.316,.17,.163],.72);
     ball('92d8e5',[s*.33,top-.19,.616],[.258,.125,.11],.74);
   }
   line(gold,[[-.08,top-.18,.695],[.08,top-.18,.695]],.03);
 }
 if(key==='nox'||key==='pixel'){
   line(coat,[[1,1.7,.08],[1,1.5,.55],[.69,1.34,.81],[.39,1.34,.91]],.04);
   ball(gold,[.37,1.34,.91],[.12,.068,.074]);
   if(key==='pixel')for(const s of S)ball(coat,[s*1.074,1.79,0],[.15,.32,.29],.7);
 }
 group('Breve',[0,.98,.78]);
 for(const s of S)ball(gold,[s*.19,1.006,.91],[.2,.044,.048],.78,[0,0,s*.22]);
 star(gold,[0,1,.95],.12);
}
function dailyGear(key){
 const [cover,fire,x,y,z,lean,side]={
   pip:['59896a','f8863c',.46,2.15,.96,.075,1],
   atlas:['496aa8','55c8f5',.46,2.13,.91,-.06,1],
   nox:['79689e','b084ff',.48,2.17,.76,.12,-1],
   lumi:['b96049','fc6844',.46,2.11,.76,-.09,-1],
   pixel:['34638f','44dadb',.41,2.05,.8,.01,-1]
 }[key];
 const head=groups.findIndex(a=>a.name.startsWith('Cabeca'));
 const gold='ffd373',ivory='fff1c0',bx=side*1.16;
 if(key==='nox'){
   group('Partitura',[0,.44,.7]);
   for(const s of S){
     ball(cover,[s*.26,.44,.72],[.28,.26,.06],.19,[0,s*.24],16,8);
     ball(ivory,[s*.25,.46,.76],[.25,.23,.055],.21,[0,s*.24],16,8);
     for(let j=0;j<3;j++)line(cover,[[s*.08,.52-j*.061,.87],[s*.42,.54-j*.061,.79]],.01,3,6);
   }
 }
 if(key!=='atlas'){
   const px=key==='pixel'?1.03:.53,py=key==='pixel'?.48:.25,pz=key==='pixel'?.51:key==='pip'?1.04:.84;
   group('Caneta',[px,py,pz]);
   line(gold,[[px,py,pz],[px+.24,py+.44,pz]],.04,4,8);
   line(cover,[[px-.035,py-.064,pz],[px,py,pz]],t=>.006+t*.034,4,8);
   ball('ff997d',[px+.26,py+.47,pz],[.044,.065,.044],.5,[0,0,-.49],10,6);
 }
 group('Nota',[bx,.35,.86]);
 ball(gold,[bx,.35,.86],[.22,.22,.025],.21,[0,0,-lean],12,6);
 for(let j=0;j<2;j++)ball(cover,[bx,.41-.09*j,.89],[.14-.04*j,.012,.01],.5,[],10,5);
 group('Livros',[bx,.05,.86]);
 for(let j=0;j<5;j++){
   if(j===2)group('Livros altos',[bx,.46,.86]);
   const a=lean*(j%2?2:-1),c=[cover,fire,cover,gold,cover][j];
   const pos=[bx+(j%2)*lean,.164+j*.219,.86];
   ball(c,pos,[.39,.112,.31],.22,[0,a],16,8);
   ball(ivory,add(pos,[.02,.0,.024]),[.38,.068,.31],.23,[0,a],16,8);
 }
 group('Atento',[0,y,z],head);
 for(const s of S)line(key==='pixel'?'aceafe':key==='nox'?'fff1ff':'553537',[[s*(x-.105),y-.03,z],[s*(x+.1),y+.054,z-.042]],.026,6,6);
 group('Animado',[0,y,z],head);
 for(const s of S)star(gold,[s*(x+.19),y-.41,z+.05],.083);
 for(const large of [false,true]){
   const base=key==='nox'||key==='pixel'?3:2.64;
   group(large?'Fogo alto':'Fogo',[0,base,.12],head);
   const r=large?.46:.29;
   function tongue(c,dx,h,d,slant){
     ball(c,[dx,base+h,.17+d],[h*.68,h,h*.44],1,[],16,12,0,([x,y,z],t)=>[x*(1-.85*t)+slant*t*t,y,z*(1-.7*t)]);
   }
   tongue(fire,0,r,0,lean*1.7);
   tongue(gold,.012,r*.66,r*.25,-lean*.8);
   if(large)for(const s of S)tongue(fire,s*.22,.27,-.06,s*.115);
 }
 for(let j=0;j<2;j++){
   group(j?'Centelhas extras':'Centelhas',[0,2,0]);
   for(const s of S)star(j?fire:gold,[s*(j?1.47:1.23),j?1.47:2.64+s*lean,.27],j?.071:.111,s*.2);
 }
 group('Aura',[0,1.62,-.62]);
 ring(fire,[0,1.62,-.62],1.61,1.61,.021);
 if(key==='nox'){
   // Crescent moon above the headphones.
   line(gold,[[.96,3.27,.13],[.81,3.02,.13],[.93,2.85,.13],[1.14,2.9,.13]],t=>.085*sin(pi*t),16,8);
 }else if(key==='pixel'){
   for(let i=-1;i<=1;i++)ball(gold,[i*.19,2.54,.49],[.056,.06,.04],.19,[],10,6);
 }else if(key==='lumi'){
   for(let j=0;j<5;j++)ball('ffa595',[1.02+.12*sin(j*T/5),2.95+.12*cos(j*T/5),.2],[.07,.07,.06],1,[],10,6);
   dot3(gold,1.02,2.95,.26,.074);
 }else if(key==='atlas'){
   for(const s of S)ring(gold,[s*.46,1.85,.91],.44,.45,.026,s*.122);
 }else for(const s of S)for(let j=0;j<3;j++)ball(gold,[s*(1.06+.13*j),2.35-.17*j,.04],[.075,.19,.053],1,[0,0,-s*.6],12,6);
}
self.onmessage = ({data:key})=>{
  const build = {pip:()=>owl(true),atlas:()=>owl(false),nox,lumi,pixel};
  if (!Object.hasOwn(build,key)) return;
  build[key]();flightCrew(key);
  occlusion(groups.filter(g=>g.name!=='Folha').flatMap(g=>g.parts));
  dailyGear(key);
  const transfer=[];
  const nodes=groups.map((group,i)=>({
    name:group.name,
    position:i?sub(group.p,groups[group.parent].p):O,
    children:[],
    parts:pack(group,transfer)
  }));
  groups.forEach((group,i)=>{ if(i) nodes[group.parent].children.push(i); });
  self.postMessage(nodes,transfer);
};
