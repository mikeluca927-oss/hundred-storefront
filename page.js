(async()=>{await Shop.catalog();document.querySelector(".loading-hero")?.remove();document.querySelectorAll("[aria-busy=true]").forEach(el=>{el.setAttribute("aria-busy","false");el.classList.add("loading-reveal")});
{
const $=i=>document.getElementById(i);
const RM=matchMedia('(prefers-reduced-motion: reduce)');

/* Shape helper for the original fallback product drawings. */
function sqPath(w,h,r){r=Math.min(r,w/2/1.6,h/2/1.6);const L=r*1.6,a=L*.18;
 return `M${L},0H${w-L}C${w-a},0 ${w},${a} ${w},${L}V${h-L}C${w},${h-a} ${w-a},${h} ${w-L},${h}H${L}C${a},${h} 0,${h-a} 0,${h-L}V${L}C0,${a} ${a},0 ${L},0Z`}

/* ---------- drawings ---------- */
let gid=0;
function pouch(p){const id='g'+(gid++),W=300,H=460,ink=p.ink||'#3A221D';
 return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><linearGradient id="${id}b" y1="0" y2="1" x1="0" x2="0"><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
 <path d="${sqPath(272,426,26).replace(/[\d.]+/g,m=>m)}" transform="translate(14,18)" fill="${p.c}"/>
 <path d="${sqPath(272,426,26)}" transform="translate(14,18)" fill="url(#${id})"/><path d="${sqPath(272,426,26)}" transform="translate(14,18)" fill="url(#${id}b)"/>
 <rect x="14" y="52" width="272" height="2" fill="#000" opacity=".08"/><rect x="14" y="40" width="272" height="1.5" fill="#fff" opacity=".35"/>
 <circle cx="40" cy="31" r="3" fill="#000" opacity=".12"/><circle cx="260" cy="31" r="3" fill="#000" opacity=".12"/>
 <path d="M14 392 Q150 372 286 392" stroke="#000" stroke-opacity=".08" stroke-width="2" fill="none"/>
 <g fill="${ink}"><rect x="40" y="86" width="5" height="22" rx="2.5"/><rect x="53" y="86" width="5" height="22" rx="2.5"/><rect x="42" y="96" width="14" height="2.4" rx="1.2"/></g><circle cx="49" cy="90" r="2" fill="#C8202F"/>
 <text x="66" y="106" font-family="Instrument Serif,Georgia,serif" font-size="26" fill="${ink}">hundred</text>
 <text x="40" y="240" font-family="Instrument Serif,Georgia,serif" font-size="${Math.min(68,Math.round(205/(p.name.length*.46)))}" fill="${ink}">${p.name}</text>
 <text x="42" y="272" font-family="Manrope,system-ui,sans-serif" font-size="15" font-weight="700" fill="${ink}">${p.fn}</text>
 <text x="42" y="292" font-family="Manrope,system-ui,sans-serif" font-size="12.5" fill="${ink}" opacity=".75">${p.base}</text>
 <text x="42" y="358" font-family="Manrope,system-ui,sans-serif" font-size="11" font-weight="600" fill="${ink}" opacity=".7">${p.size}</text>
 <circle cx="248" cy="352" r="16" fill="none" stroke="${ink}" stroke-opacity=".5"/><text x="248" y="356" text-anchor="middle" font-family="Manrope,sans-serif" font-size="9" font-weight="700" fill="${ink}" opacity=".7">USA</text></svg>`}
function jar(p){const id='g'+(gid++),ink=p.ink||'#3A221D';
 return `<svg viewBox="0 0 300 460" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
 <path d="${sqPath(170,70,16)}" transform="translate(65,40)" fill="${p.cap||'#FFF9F6'}"/><path d="${sqPath(170,70,16)}" transform="translate(65,40)" fill="url(#${id})"/>
 ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<rect x="${74+i*15}" y="48" width="2" height="54" fill="#000" opacity=".07"/>`).join('')}
 <path d="${sqPath(230,326,40)}" transform="translate(35,112)" fill="${p.c}"/><path d="${sqPath(230,326,40)}" transform="translate(35,112)" fill="url(#${id})"/>
 <path d="${sqPath(190,190,18)}" transform="translate(55,190)" fill="#FFF9F6" opacity="${p.lab||.92}"/>
 <g fill="#3A221D"><rect x="76" y="210" width="4" height="17" rx="2"/><rect x="86" y="210" width="4" height="17" rx="2"/><rect x="78" y="218" width="10" height="2" rx="1"/></g><circle cx="83" cy="213" r="1.6" fill="#C8202F"/>
 <text x="96" y="226" font-family="Instrument Serif,Georgia,serif" font-size="20" fill="#3A221D">hundred</text>
 <text x="74" y="300" font-family="Instrument Serif,Georgia,serif" font-size="${Math.min(50,Math.round(150/(p.name.length*.46)))}" fill="#3A221D">${p.name}</text>
 <text x="76" y="326" font-family="Manrope,system-ui,sans-serif" font-size="12.5" font-weight="700" fill="#3A221D">${p.fn}</text>
 <text x="76" y="346" font-family="Manrope,system-ui,sans-serif" font-size="10.5" fill="#3A221D" opacity=".75">${p.size}</text></svg>`}
const draw=(p,eager=false)=>p.img?`<img src="${p.img}" alt="${p.name}${p.variant?` in ${p.variant}`:''}" loading="${eager?'eager':'lazy'}" decoding="async">`:(p.jar?jar(p):pouch(p));

/* ingredient pieces, 100x100 */
function piece(k){const id='p'+(gid++);
 const S={
 straw:`<defs><radialGradient id="${id}" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#FF6B6B"/><stop offset="1" stop-color="#C21F2C"/></radialGradient></defs><path d="M50 96C26 84 10 58 14 40c3-14 18-18 36-16 18-2 33 2 36 16 4 18-12 44-36 56z" fill="url(#${id})"/>${[[34,44],[50,40],[66,44],[28,58],[44,56],[60,56],[72,58],[38,70],[54,70],[48,82]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry="2.4" fill="#FCE38A"/>`).join('')}<path d="M50 26c-6-10-20-12-26-6 8 0 12 4 14 8-10-2-18 2-20 8 10-4 20-2 32-6 12 4 22 2 32 6-2-6-10-10-20-8 2-4 6-8 14-8-6-6-20-4-26 6z" fill="#3F8A3A"/><rect x="48" y="6" width="4" height="16" rx="2" fill="#2F6B2B"/>`,
 strawhalf:`<path d="M50 96C26 84 10 58 14 40c3-14 18-18 36-16 18-2 33 2 36 16 4 18-12 44-36 56z" fill="#E5353F"/><path d="M50 88C32 78 22 58 25 44c3-10 14-12 25-11 11-1 22 1 25 11 3 14-7 34-25 44z" fill="#FF9AA2"/><path d="M50 82C40 74 36 60 38 50c2-6 7-8 12-8s10 2 12 8c2 10-2 24-12 32z" fill="#FFE1E4"/><path d="M50 26c-6-8-18-10-24-5 8 1 14 5 24 9 10-4 16-8 24-9-6-5-18-3-24 5z" fill="#3F8A3A"/>`,
 passion:`<defs><radialGradient id="${id}" cx=".4" cy=".4"><stop offset="0" stop-color="#FFD45E"/><stop offset="1" stop-color="#F0A21E"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#5B2346"/><circle cx="50" cy="50" r="40" fill="#F6E9D8"/><circle cx="50" cy="50" r="34" fill="url(#${id})"/>${Array.from({length:16},(_,i)=>{const a=i*2.4,r=8+(i%4)*6;return `<ellipse cx="${50+Math.cos(a)*r}" cy="${50+Math.sin(a)*r}" rx="2.6" ry="3.6" fill="#2A1A10" transform="rotate(${i*40} ${50+Math.cos(a)*r} ${50+Math.sin(a)*r})"/>`}).join('')}`,
 leaf:`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8DBA4E"/><stop offset="1" stop-color="#4F7F2A"/></linearGradient></defs><path d="M10 90C8 46 40 10 92 8c2 50-30 84-82 82z" fill="url(#${id})"/><path d="M12 88C36 64 60 38 90 10M40 62c-4-10-4-18-2-26M56 46c-2-8-1-16 2-22M40 62c10 2 20 0 30-6M56 46c8 2 16 0 22-4" stroke="#DCEFB8" stroke-width="2" fill="none" stroke-linecap="round"/>`,
 matcha:`<defs><radialGradient id="${id}" cx=".4" cy=".35"><stop offset="0" stop-color="#B5CF6A"/><stop offset="1" stop-color="#6E8F2C"/></radialGradient></defs><ellipse cx="50" cy="56" rx="44" ry="36" fill="#F3EEE4"/><ellipse cx="50" cy="50" rx="40" ry="30" fill="url(#${id})"/><path d="M30 46c10-6 30-8 42 0" stroke="#D7E8A6" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 chamo:`${Array.from({length:14},(_,i)=>`<ellipse cx="50" cy="22" rx="8" ry="20" fill="#fff" transform="rotate(${i*25.7} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="15" fill="#F2B81B"/><circle cx="46" cy="46" r="5" fill="#FFD95C"/>`,
 moon:`<path d="M66 10A42 42 0 1 0 90 74 34 34 0 1 1 66 10z" fill="#FFF4D6"/>`,
 caps:`<g transform="rotate(-35 50 50)"><path d="${sqPath(36,84,18)}" transform="translate(32,8)" fill="#FFF9F6"/><path d="M32 50h36v24c0 10-8 18-18 18s-18-8-18-18z" fill="#3A221D"/><rect x="38" y="14" width="6" height="30" rx="3" fill="#fff" opacity=".7"/></g>`,
 petal:`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE3E8"/><stop offset="1" stop-color="#F08AA0"/></linearGradient></defs><path d="M50 94C14 74 8 36 30 14c10-10 30-8 40 6 18 26 10 58-20 74z" fill="url(#${id})"/><path d="M50 90C40 66 40 40 48 18" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>`,
 pearl:`<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#F8DDE2"/><stop offset="1" stop-color="#D9A3AE"/></radialGradient></defs><circle cx="50" cy="50" r="44" fill="url(#${id})"/><ellipse cx="36" cy="32" rx="10" ry="6" fill="#fff" opacity=".9" transform="rotate(-30 36 32)"/>`,
 cream:`<path d="M14 70c0-20 16-22 22-34 4-10 18-14 26-6 6-8 22-4 22 10 10 4 10 22 0 30-8 10-62 12-70 0z" fill="#FFF7EA"/><path d="M30 60c10 4 30 4 42-2" stroke="#EAD9BE" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 lime:`<circle cx="50" cy="50" r="44" fill="#7BAF3A"/><circle cx="50" cy="50" r="38" fill="#E9F5C9"/><circle cx="50" cy="50" r="34" fill="#B9DB6E"/>${Array.from({length:8},(_,i)=>`<path d="M50 50L${50+31*Math.cos(i*.785)} ${50+31*Math.sin(i*.785)}" stroke="#E9F5C9" stroke-width="3"/>`).join('')}<circle cx="50" cy="50" r="4" fill="#E9F5C9"/>`
 };return `<svg viewBox="0 0 100 100" aria-hidden="true">${S[k]}</svg>`}

/* ---------- data ---------- */
const P=window.PRODUCTS;
const byId=window.PRODUCTS_BY_ID;
// SPARK takes the featured slot once its verified product and mockup are added.
const spark=P.find(p=>p.id==='spark-strawberry')||P.find(p=>p.group==='spark');
if ($('hero')) {
const HEROIDS=['form-vanilla','hydrate','greens','glow',spark?spark.id:'am','core'];
const selected=HEROIDS.map(id=>byId[id]).filter(Boolean);const HERO=selected.length?selected:P.slice(0,5);
const BOT={'form-vanilla':[460,160,520],'hydrate':[460,160,520],'glow':[460,160,520],'am':[475,155,490],'greens':[460,160,520],'core':[460,160,520]};
// Slightly deeper than the shop tints so the white type stays readable.
const HEROBG={greens:'#B9D497',core:'#E9C4B9'},heroBg=p=>HEROBG[p.id]||p.bg;
const POS=[[383,170,108,'fruit'],[960,226,122,'fruit'],[290,470,132,'fruit'],[1240,450,126,'fruit'],[966,590,112,'fruit'],[-15,585,255,'corner'],[1282,40,200,'corner']];
const KIT={'form-vanilla':['pearl','petal','petal','pearl','petal','petal','pearl'],'hydrate':['passion','lime','passion','passion','lime','passion','lime'],'glow':['petal','pearl','petal','pearl','petal','pearl','petal'],'am':['caps','moon','caps','moon','caps','moon','caps'],'greens':['leaf','lime','leaf','leaf','lime','leaf','lime'],'core':['pearl','cream','pearl','cream','pearl','pearl','pearl']};
if(spark){
 BOT[spark.id]=[475,155,490];
 KIT[spark.id]=spark.heroArt||(spark.id==='spark-strawberry'?['straw','cream','strawhalf','cream','straw','cream','strawhalf']:['pearl','petal','pearl','petal','pearl','petal','pearl']);
}
const ROT=[0,-12,-8,15,30,0,10];
const SHD=[[345,650,170,24],[720,708,320,30],[1318,638,160,22],[1045,760,150,22]];
const FAC={word:.40,shd:.30,bot:.15,fruit:.55,corner:.75};

/* ---------- build hero ---------- */
const stage=$('stage'),hero=$('hero');
const GEO={'form-vanilla':[0.3100,1.7693,3.6400,1.3751,3.7693,1.0267],'hydrate':[0.2300,1.6848,3.5500,1.3411,3.3348,1.0267],'greens':[0.2400,1.1874,3.4700,1.3109,3.1374,1.0267],'glow':[0.3900,2.6201,4.1900,1.5829,2.3201,0.8280],'spark-strawberry':[0.2300,1.6848,3.5500,1.3411,3.3348,1.0267],'core':[0.1650,1.8604,3.7000,1.3978,2.8104,1.0267]},CAM=24,RAD=1.004;
const SPIN=new WeakMap();let GL=null;
const px=v=>`calc(${v}*var(--u))`;
HERO.forEach((p,i)=>{
 const s=document.createElement('section');s.className='slide';s.style.background=heroBg(p);s.setAttribute('aria-label',p.name);
 const [bx,by,bw]=BOT[p.id]||[460,160,520];
 s.innerHTML=`<div class="frame">
 <div class="ly" data-l="word"><div class="word">${p.word}</div></div>
 <div class="ly" data-l="shd">${SHD.filter((_,j)=>j!==1).map(([cx,cy,w,h])=>`<div class="shd" style="left:${px(cx-w/2)};top:${px(cy-h/2)};width:${px(w)};height:${px(h)}"></div>`).join('')}</div>
 <div class="ly" data-l="bot"><div class="shd bt-shd" style="left:${px(SHD[1][0]-SHD[1][2]/2)};top:${px(SHD[1][1]-SHD[1][3]/2)};width:${px(SHD[1][2])};height:${px(SHD[1][3])}"></div><div class="bt" data-bw="${bw}" style="left:${px(bx)};top:${px(by)};width:${px(bw)};height:${px(bw)}"><div class="float"><div class="float-art">${GEO[p.id]?`<img src="/images/hero-${p.id}.webp?v=2" alt="${p.name}${p.variant?` in ${p.variant}`:''}" decoding="async">`:draw(p,true)}</div></div></div></div>
 <div class="ly" data-l="fruit">${POS.filter(q=>q[3]=='fruit').map((q,j)=>pc((KIT[p.id]||KIT.glow)[j],q,ROT[j])).join('')}</div>
 <div class="ly corner" data-l="corner">${POS.filter(q=>q[3]=='corner').map((q,j)=>pc((KIT[p.id]||KIT.glow)[5+j],q,ROT[5+j])).join('')}</div></div>`;
 stage.appendChild(s);
 const t=document.createElement('button');t.type='button';t.textContent=p.word;t.dataset.i=i;$('tabs').appendChild(t);
});
function pc(k,[x,y,w],r){return `<div class="pc" style="left:${px(x)};top:${px(y)};width:${px(w)};height:${px(w)}"><div style="--rt:${r}deg;--d:${(3.2+Math.random()*1.8).toFixed(2)}s;--dl:${(-Math.random()*4).toFixed(2)}s">${piece(k)}</div></div>`}
const slides=[...stage.children],tabs=[...$('tabs').querySelectorAll('button')];
let cur=0,busy=false,last=0;

/* ---------- scale + word fit ---------- */
const cv=document.createElement('canvas').getContext('2d');
function mobile(){return innerWidth<=820||innerHeight>innerWidth}
function layout(){
 const W=hero.clientWidth,H=hero.clientHeight,m=mobile();
 const u=m?Math.min(W/640,(H-200)/620):Math.min(W/1440,H/900);
 const R=document.documentElement.style;R.setProperty('--u',u+'px');R.setProperty('--fy',m?'8px':'0px');
 R.setProperty('--n',m?'1px':Math.max(.5,Math.min(1.3,Math.min(W/1440,H/900)))+'px');
 const maxW=m?Math.min(1440,W/u)*.92:1400;
 slides.forEach(s=>{const el=s.querySelector('.word'),txt=el.textContent;
  cv.font='400 100px "Instrument Serif"';let mm=cv.measureText(txt),ink=mm.actualBoundingBoxLeft+mm.actualBoundingBoxRight;
  let F=480,ls=-.01;if(ink*4.8>maxW*.95){ls=-.03;F=Math.min(480,maxW/(ink/100)*.98)}
  const hm=cv.measureText('H'),cap=hm.actualBoundingBoxAscent/100,asc=(mm.fontBoundingBoxAscent||90)/100,des=(mm.fontBoundingBoxDescent||25)/100;
  const base=403.5+cap*F/2,topOff=(1-(asc+des))/2*F+asc*F;
  el.style.fontSize=px(F);el.style.letterSpacing=ls+'em';el.style.top=px(base-topOff);
 });
 moveUL(cur,true);
 slides.forEach(s=>{const v=SPIN.get(s);if(v&&!busy){size(v);turn(v,0)}});
}
function moveUL(i,inst){const t=tabs[i],u=$('ul');if(inst){u.style.transition='none'}u.style.width=t.offsetWidth+'px';u.style.transform=`translateX(${t.offsetLeft}px)`;if(inst){u.offsetWidth;u.style.transition=''}
 tabs.forEach((b,j)=>b.setAttribute('aria-current',j==i?'true':'false'));
 const p=HERO[i];$('shopSub').textContent=`${p.name} · ${p.fn} · ${window.HUNDRED.money(p.price)}`;hero.style.background=heroBg(p)}

/* ---------- transition ---------- */
const CT=[0,.031,.134,.206,.278,.34,.412,.485,.546,.583,.62,.69,.79,.85,.93,1],CC=[0,.006,.012,.023,.047,.07,.105,.158,.246,.55,.825,.9,.94,.956,.975,1];
function cover(t){if(t<=0)return 0;if(t>=1)return 1;let i=0;while(CT[i+1]<t)i++;const k=(t-CT[i])/(CT[i+1]-CT[i]),s=3*k*k-2*k*k*k;return CC[i]+(CC[i+1]-CC[i])*s}
const L=s=>[...s.querySelectorAll('.ly')];
const inOut=t=>t<=0?0:t>=1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out3=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);
function setX(s,f){L(s).forEach(l=>{if(l.dataset.l!=='bot')l.style.transform=`translateX(${f(FAC[l.dataset.l])}px)`})}
// Hero jars are modeled and lit in Blender with a blank label. A small shader wraps the real flat label round the same cylinder,
// seen from the same camera, so the jar can turn to any angle and stay sharp. Values: label bottom, label top, frame size, frame middle, camera height, label coverage.
function glx(){
 if(GL!==null)return GL;const c=document.createElement('canvas'),g=c.getContext('webgl',{premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!g)return GL=false;
 const V='attribute vec2 p;varying vec2 q;void main(){q=p*.5+.5;gl_Position=vec4(p,0.,1.);}',F=`precision highp float;varying vec2 q;uniform sampler2D J,L;uniform float a,S,Ym,yc,y0,y1,cov,D,R,px;
 vec3 lin(vec3 c){return pow(c,vec3(2.2));}
 vec4 lab(vec2 o){vec2 w=vec2((q.x-.5)*S,(q.y-.5)*S+Ym)+o*S*px;float A=w.x*w.x+D*D,d=D*D*D*D-A*(D*D-R*R);if(d<=0.)return vec4(0.);
  float t=(D*D-sqrt(d))/A;vec3 P=vec3(t*w.x,yc+t*(w.y-yc),D-t*D);if(P.y<y0||P.y>y1)return vec4(0.);
  float th=mod(atan(P.x,P.z)+a+3.14159265,6.2831853)-3.14159265,u=th/(6.2831853*cov)+.5;if(u<0.||u>1.)return vec4(0.);
  return vec4(lin(texture2D(L,vec2(u,(P.y-y0)/(y1-y0))).rgb),1.);}
 void main(){vec4 j=texture2D(J,q);vec4 s=vec4(0.);for(int i=0;i<3;i++)for(int k=0;k<3;k++)s+=lab(vec2(float(i)-1.,float(k)-1.)/3.);s/=9.;
  vec3 b=j.a>0.?j.rgb/j.a:vec3(0.);vec3 bl=lin(b);vec3 c=bl*(1.-s.a)+min(vec3(1.),bl*1.27)*s.rgb;
  gl_FragColor=vec4(pow(c,vec3(1./2.2))*j.a,j.a);}`;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.warn(g.getShaderInfoLog(o));return o},P=g.createProgram();
 g.attachShader(P,sh(g.VERTEX_SHADER,V));g.attachShader(P,sh(g.FRAGMENT_SHADER,F));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return GL=false;g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
 const U={};['J','L','a','S','Ym','yc','y0','y1','cov','D','R','px'].forEach(n=>U[n]=g.getUniformLocation(P,n));g.uniform1i(U.J,0);g.uniform1i(U.L,1);g.uniform1f(U.D,CAM);g.uniform1f(U.R,RAD);
 return GL={c,g,U,an:g.getExtension('EXT_texture_filter_anisotropic')};
}
function tex(im,pre,pot){const {g,an}=GL,t=g.createTexture();let src=im;if(pot){src=document.createElement('canvas');src.width=2048;src.height=im.height>600?1024:512;src.getContext('2d').drawImage(im,0,0,src.width,src.height)}
 g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pre);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
 if(pot){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t}
async function spinner(s){
 const id=HERO[slides.indexOf(s)].id,G=GEO[id],img=s.querySelector('.float-art img');if(SPIN.has(s)||!G||!img||!glx())return;SPIN.set(s,null);
 const ld=u=>{const i=new Image();i.src=u;return i.decode().then(()=>i)};
 try{const [j,l]=await Promise.all([ld(`/images/hero-${id}-blank.webp?v=2`),ld(`/images/label-${id}.webp`)]);const cv=document.createElement('canvas');cv.className='spin';cv.setAttribute('aria-hidden','true');img.parentNode.appendChild(cv);
  const v={cv,x:cv.getContext('2d'),img,G,J:tex(j,true,false),L:tex(l,false,true),n:0};size(v);turn(v,0);cv.style.display='block';img.style.visibility='hidden';SPIN.set(s,v)}catch(_){}
}
function size(v){const n=Math.min(1200,Math.round((v.img.parentNode.clientWidth||400)*Math.min(devicePixelRatio||1,2)));if(n!==v.n){v.n=v.cv.width=v.cv.height=n}}
function turn(v,a){
 const {c,g,U}=GL,G=v.G;if(c.width!==v.n)c.width=c.height=v.n;g.viewport(0,0,v.n,v.n);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
 g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,v.J);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,v.L);
 [U.y0,U.y1,U.S,U.Ym,U.yc,U.cov].forEach((u,i)=>g.uniform1f(u,G[i]));g.uniform1f(U.a,a);g.uniform1f(U.px,1/v.n);g.drawArrays(g.TRIANGLES,0,3);
 v.x.clearRect(0,0,v.n,v.n);v.x.drawImage(c,0,0);
}
// x is the travel in px. The spin is matched to the distance, so it reads as rolling along, not sliding.
function roll(s,x,U){
 s.querySelector('.ly[data-l=bot]').style.transform=`translateX(${x}px)`;const v=SPIN.get(s);if(v)turn(v,-x*v.G[2]/(+s.querySelector('.bt').dataset.bw*U));
}
function go(to,dir){
 if(busy||to===cur)return;const A=slides[cur],B=slides[to];moveUL(to);
 if(RM.matches){A.classList.remove('on');B.classList.add('on');cur=to;return}
 busy=true;[A,B].forEach(s=>{const v=SPIN.get(s);if(v)size(v)});B.style.visibility='visible';B.style.zIndex=1;A.style.zIndex=2;
 const U=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')),FW=1440*U,t0=performance.now();
 const off=s=>hero.clientWidth/2+(+s.querySelector('.bt').dataset.bw)*.55*U,offA=off(A),offB=off(B);
 setX(B,f=>dir*f*FW);roll(B,dir*offB,U);
 (function fr(now){const t=Math.max(0,(now-t0)/1500),c=cover(t);
  A.style.clipPath=dir>0?`inset(0 ${c*100}% 0 0)`:`inset(0 0 0 ${c*100}%)`;
  setX(A,()=>-dir*c*.14*FW);roll(A,-dir*inOut(t/.74)*offA,U);
  let k=Math.min(1,Math.max(0,(t-.5)/.42));k=1-(1-k)*(1-k);setX(B,f=>dir*(1-k)*f*FW);
  roll(B,dir*(1-out3((t-.4)/.6))*offB,U);
  if(t<1)return requestAnimationFrame(fr);
  [A,B].forEach(s=>{s.style.clipPath='';s.style.zIndex='';s.style.visibility='';L(s).forEach(l=>l.style.transform='');const v=SPIN.get(s);if(v){size(v);turn(v,0)}});
  A.classList.remove('on');B.classList.add('on');cur=to;busy=false;
 })(t0);
}
const N=slides.length,touch=()=>last=Date.now();
$('next').onclick=()=>{touch();go((cur+1)%N,1)};
$('prev').onclick=()=>{touch();go((cur-1+N)%N,-1)};
tabs.forEach((b,i)=>b.onclick=()=>{touch();go(i,i>cur?1:-1)});
addEventListener('keydown',e=>{if(hero.getBoundingClientRect().bottom<80)return;if(e.key=='ArrowRight'){touch();go((cur+1)%N,1)}if(e.key=='ArrowLeft'){touch();go((cur-1+N)%N,-1)}});
let sx=0,sy=0,down=false;
hero.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;down=true;sx=e.clientX;sy=e.clientY});
addEventListener('pointerup',e=>{if(!down)return;down=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){touch();dx<0?go((cur+1)%N,1):go((cur-1+N)%N,-1)}});
setInterval(()=>{if(document.visibilityState=='visible'&&Date.now()-last>6000&&hero.getBoundingClientRect().bottom>0)go((cur+1)%N,1)},4200);
$('shopNow').href='/shop';
const resize=new ResizeObserver(layout);resize.observe(hero);

slides[0].classList.add('on');layout();
document.fonts.ready.then(()=>{layout();
 if(!RM.matches){const warm=async i=>{if(i<slides.length){await spinner(slides[i]);warm(i+1)}};warm(0)}
 const ris=[...document.querySelectorAll('.rise')];
 if(RM.matches){ris.forEach(r=>r.classList.add('in'));return}
 const FW=1440*parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u'));
 L(slides[0]).forEach(l=>l.animate([{transform:`translateX(${FAC[l.dataset.l]*FW}px)`},{transform:'translateX(0)'}],{duration:900,easing:'cubic-bezier(.22,.8,.3,1)'}));
 ris.forEach((r,i)=>setTimeout(()=>r.classList.add('in'),250+i*80));
});
setTimeout(()=>document.querySelectorAll('.rise').forEach(r=>r.classList.add('in')),3000);

}
/* ---------- product discovery ---------- */
const money=window.HUNDRED.money;
const highlights={
 'form-vanilla':'Your post-class vanilla moment.',
 'form-chocolate':'A little chocolate after class.',
 hydrate:'A peach mango pick for your water bottle.',
 glow:'One scoop. Whatever you’re sipping.',
 daily:'Your daily mushroom gummy ritual.',
 am:'Your morning coffee, with a little extra.',
 'spark-strawberry':'A strawberry shortcake kind of start.',
 'spark-fruit-punch':'A bright little pre-class ritual.',
 unwind:'A blackberry gummy for your wind-down.'
};
const momentLabel={before:'Before class',after:'After class',bed:'Wind down'};
function productCard(p){return `<article class="product-card" style="--product-bg:${p.bg}">
 <a href="/p/${p.id}" class="product-media" aria-label="Shop ${p.name}${p.variant?` in ${p.variant}`:''}">${draw(p)}<span class="product-chip">${momentLabel[p.when]||'Daily ritual'}</span></a>
 <div class="product-info"><p class="product-type">${p.fn}</p><a href="/p/${p.id}"><h3>${p.word||p.name}</h3></a><p class="product-desc">${highlights[p.id]||p.tagline}</p><p class="product-flavor"><span class="flavor-dot" aria-hidden="true"></span>${(()=>{const n=P.filter(o=>o.group===p.group).length;return n>1?`${n} flavors`:(p.flavor||p.variant||p.base)})()}</p><div class="product-row"><span class="product-price">${money(p.price)}</span>${window.HundredBuy?(P.filter(o=>o.group===p.group).length>1?`<a class="quick-add" href="/p/${p.id}">Choose flavor</a>`:HundredBuy.quickAdd(p)):`<a class="quick-add" href="/join" aria-label="Join the waitlist for ${p.name} ${p.variant||''}">Join the Waitlist</a>`}</div></div></article>`}
const featured=[...new Set([spark,byId['form-vanilla'],byId.hydrate,byId.glow,...P].filter(Boolean))].filter((p,i,a)=>a.findIndex(o=>o.group===p.group)===i).slice(0,4);
if ($('featuredGrid')) $('featuredGrid').innerHTML=featured.map(productCard).join('');
function art(id,ids){if(!$(id))return;$(id).innerHTML=ids.map(key=>byId[key]).filter(Boolean).map(p=>draw(p)).join('')}
art('momentBefore',[spark?spark.id:'am','hydrate']);
art('momentAfter',['form-vanilla','glow']);
art('momentBed',['unwind']);
art('storyProducts',['form-vanilla',spark?spark.id:'hydrate']);

/* ---------- routine ---------- */
const W=[
 ['before','Your first <i>sip.</i>','Put the kettle on, fill your water bottle, or find your pre-class flavor. Make the morning yours.',[spark?spark.id:'am','hydrate']],
 ['after','Your final <i>stretch.</i>','Roll up your mat. Mix your favorite shake. Take a little time before the next thing.',['form-vanilla','glow']],
 ['bed','Your little <i>wind-down.</i>','Save a little time at the end of the day. Reach for UNWIND and settle into a slower evening.',['unwind']]
];
if ($('steps')) $('steps').innerHTML=W.map(([key,title,copy,ids],i)=>`<div class="step"><span class="step-number">0${i+1}</span><h3 class="when">${title}</h3><p>${copy}</p><div class="routine-picks">${ids.map(id=>byId[id]).filter(Boolean).map(p=>`<a href="/p/${p.id}">${p.word}</a>`).join('')}</div></div>`).join('');

/* ---------- shop ---------- */
if ($('filters')) {
const F=[['all','Shop all'],['before','Before class'],['after','After class'],['bed','Wind down']];let flt='all';
$('filters').innerHTML=F.map(([key,title])=>`<button type="button" data-f="${key}" aria-pressed="${key==='all'}">${title}</button>`).join('');
const oneEach=P.filter((p,i)=>P.findIndex(o=>o.group===p.group)===i);
function renderGrid(){const products=oneEach.filter(p=>flt==='all'||p.when===flt);$('grid').innerHTML=products.map(productCard).join('');$('shopCount').textContent=`${products.length} products shown`;}
function setFilter(key){if(!F.some(([value])=>value===key))return;flt=key;$('filters').querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.f===key));renderGrid();}
setFilter(new URLSearchParams(location.search).get('moment')||'all');renderGrid();
$('filters').onclick=event=>{const button=event.target.closest('[data-f]');if(button)setFilter(button.dataset.f)};
}
if ($('stackP')) {
const H=window.HUNDRED,kit=H.kit('kit-studio');const stack=H.stack.ids.map(id=>byId[id]).filter(Boolean);$('stackP').innerHTML=stack.map(p=>draw(p)).join('');
const value=stack.reduce((n,p)=>n+p.price,0);$('stackPrice').textContent=money(kit.price);$('stackOriginal').textContent=money(value);$('stackSaving').textContent='Save '+money(H.round(value-kit.price));
if(window.HundredBuy){$('addStack').outerHTML='<div id="addStack"></div>';$('kits').innerHTML=H.kits.map(k=>HundredBuy.kitCard(k)).join('');$('kitsBand').hidden=false}
else $('addStack').href='/join';
}


}
})();
