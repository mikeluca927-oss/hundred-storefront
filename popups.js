/* Site pop-ups: a first-order discount for email signups, and a nudge to take the stack quiz.
   Only one pop-up shows per page view, and each one rests for days after it is closed. */
(()=>{
const path=location.pathname.replace(/\.html$/,'');
if(/^\/(join|waitlist|order|quiz)\/?$/.test(path))return;
const DAY=864e5,now=Date.now();
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const sget=k=>{try{return sessionStorage.getItem(k)}catch{return null}};
const sset=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
const views=Number(sget('hundred_views')||0)+1;sset('hundred_views',views);
const CODE='WELCOME10';

const css=`
.hp-scrim{position:fixed;inset:0;background:#3A221D73;z-index:80;display:grid;place-items:center;padding:18px;opacity:0;transition:opacity .25s}
.hp-scrim.in{opacity:1}
.hp{position:relative;width:min(460px,100%);background:#FFF9F6;color:#3A221D;border-radius:30px;padding:34px 28px 26px;text-align:center;box-shadow:0 30px 80px #3A221D40;font-family:Manrope,system-ui,sans-serif;transform:translateY(12px);transition:transform .25s}
.hp-scrim.in .hp{transform:none}
.hp-x{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;border-radius:50%;background:#FBE7E9;color:#3A221D;font-size:20px;cursor:pointer}
.hp-eyebrow{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#7A5A53;margin:0 0 8px}
.hp h2{font:400 46px/1 "Instrument Serif",Georgia,serif;color:#C8202F;margin:0 0 10px;letter-spacing:-.02em}
.hp h2 i{font-style:italic}
.hp p{font-size:15px;line-height:1.55;margin:0 0 16px}
.hp-jars{display:flex;justify-content:center;align-items:flex-end;height:120px;margin:0 0 14px}
.hp-jars img{width:30%;max-height:100%;object-fit:contain;margin:0 -5%}
.hp-jars img:nth-child(2){width:36%;position:relative;z-index:1}
.hp form{display:grid;gap:10px}
.hp input[type=email]{min-height:52px;border:1.5px solid #E6CFCB;border-radius:24px;padding:0 18px;font:500 15px Manrope,system-ui,sans-serif;background:#fff;color:#3A221D;text-align:center}
.hp-btn{display:flex;align-items:center;justify-content:center;min-height:52px;border:0;border-radius:24px;background:#C8202F;color:#FFF9F6;font:800 15px Manrope,system-ui,sans-serif;cursor:pointer;text-decoration:none}
.hp-no{background:none;border:0;color:#7A5A53;font:600 13px Manrope,system-ui,sans-serif;text-decoration:underline;margin-top:10px;cursor:pointer}
.hp-code{display:inline-block;border:2px dashed #C8202F;border-radius:16px;padding:10px 22px;font:800 24px Manrope,system-ui,sans-serif;letter-spacing:.08em;margin:4px 0 12px;color:#C8202F;background:#fff}
.hp-fine{font-size:11px;color:#7A5A53;margin:10px 0 0}
.sc{position:relative;height:150px;border-radius:22px;overflow:hidden;margin:6px 0 4px;background:#fff;border:2px dashed #E6CFCB;touch-action:none;user-select:none}
.sc-prize{position:absolute;inset:0;display:grid;place-content:center;gap:2px}
.sc-big{font:400 54px/1 "Instrument Serif",Georgia,serif;color:#C8202F;letter-spacing:-.01em}
.sc-small{font-size:13px;font-weight:700;color:#7A5A53}
.sc-cover{position:absolute;inset:0;width:100%;height:100%;cursor:grab}
.sc.won{border-color:#C8202F;animation:sc-pop .5s ease}
@keyframes sc-pop{50%{transform:scale(1.04)}}
.sc-claim p{margin:12px 0}
.hp-err{color:#C8202F;font-size:13px;font-weight:700}
@media(prefers-reduced-motion:reduce){.hp-scrim,.hp{transition:none}}
`;
let open=false;
function show(html,onClose){
 if(open||document.querySelector('.bag.open'))return null;open=true;
 if(!document.getElementById('hp-css')){const st=document.createElement('style');st.id='hp-css';st.textContent=css;document.head.appendChild(st)}
 const scrim=document.createElement('div');scrim.className='hp-scrim';
 scrim.innerHTML=`<div class="hp" role="dialog" aria-modal="true" aria-labelledby="hp-title"><button class="hp-x" type="button" aria-label="Close">×</button>${html}</div>`;
 document.body.appendChild(scrim);requestAnimationFrame(()=>scrim.classList.add('in'));
 const prev=document.activeElement;const close=()=>{scrim.remove();open=false;removeEventListener('keydown',esc);onClose&&onClose();prev?.focus?.()};
 const esc=e=>{if(e.key==='Escape')close()};addEventListener('keydown',esc);
 scrim.addEventListener('click',e=>{if(e.target===scrim||e.target.closest('.hp-x,[data-hp-close]'))close()});
 setTimeout(()=>scrim.querySelector('input,a.hp-btn,button.hp-btn')?.focus(),50);
 return {scrim,close};
}
const jar=id=>window.PRODUCTS_BY_ID?.[id]?.img;
const jars=ids=>`<div class="hp-jars" aria-hidden="true">${ids.map(jar).filter(Boolean).map(s=>`<img src="/${s}" alt="">`).join('')}</div>`;

/* ---------- discount (scratch card) ---------- */
function discount(){
 set('hundred_pop_discount',String(now));
 const live=window.HUNDRED?.checkoutOn?.();
 const ui=show(`<p class="hp-eyebrow">Welcome to Hundred</p><h2 id="hp-title">Scratch for your <i>mystery discount.</i></h2>
  <p class="hp-sub">Drag your finger or mouse across the card.</p>
  <div class="sc" aria-live="polite"><div class="sc-prize"><span class="sc-big">10% OFF</span><span class="sc-small">your first order</span></div><canvas class="sc-cover" aria-hidden="true"></canvas></div>
  <button class="hp-no sc-reveal" type="button">Reveal it for me</button>
  <div class="sc-claim" hidden><p>It's yours. Join the list to claim your code, plus first access to every drop and new flavors.</p>
  <form novalidate><label for="hp-email" style="position:absolute;left:-9999px">Email address</label><input id="hp-email" type="email" name="email" placeholder="Your email address" autocomplete="email" required>
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-5000px"><button class="hp-btn" type="submit">Claim my 10% off</button></form>
  <p class="hp-err" hidden></p><p class="hp-fine">One use per customer, on your first order. By signing up you agree to get emails from Hundred. Unsubscribe anytime.</p></div>
  <button class="hp-no" type="button" data-hp-close>No thanks</button>`);
 if(!ui)return;
 const root=ui.scrim;const card=root.querySelector('.sc'),cv=root.querySelector('.sc-cover'),ctx=cv.getContext('2d');
 let revealed=false,strokes=0,last=null;
 function paint(){const r=card.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=r.width*d;cv.height=r.height*d;ctx.setTransform(d,0,0,d,0,0);
  const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#C8202F');g.addColorStop(.5,'#E8606A');g.addColorStop(1,'#A91B28');
  ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);
  ctx.fillStyle='#FFF9F633';for(let i=0;i<60;i++){ctx.beginPath();ctx.arc(Math.random()*r.width,Math.random()*r.height,Math.random()*2+1,0,7);ctx.fill()}
  ctx.fillStyle='#FFF9F6';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 13px Manrope,system-ui,sans-serif';ctx.fillText('SCRATCH HERE',r.width/2,r.height/2-12);
  ctx.font='italic 400 26px "Instrument Serif",Georgia,serif';ctx.fillText('mystery discount',r.width/2,r.height/2+14)}
 paint();
 const pos=e=>{const r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
 function scratch(p){ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=38;ctx.beginPath();
  if(last){ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y)}else{ctx.arc(p.x,p.y,19,0,7)}ctx.stroke();ctx.fill();last=p;
  if(++strokes%8===0&&cleared()>0.5)reveal()}
 function cleared(){const {width:w,height:h}=cv;const data=ctx.getImageData(0,0,w,h).data;let clear=0,n=0;for(let i=3;i<data.length;i+=4*40){n++;if(data[i]<40)clear++}return clear/n}
 function reveal(){if(revealed)return;revealed=true;cv.style.transition='opacity .5s';cv.style.opacity='0';setTimeout(()=>cv.remove(),500);
  card.classList.add('won');root.querySelector('.sc-reveal').remove();root.querySelector('#hp-title').innerHTML='You got <i>10% off.</i>';root.querySelector('.hp-sub').remove();
  root.querySelector('.sc-claim').hidden=false;setTimeout(()=>root.querySelector('#hp-email')?.focus(),550)}
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);last=null;scratch(pos(e))});
 cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')scratch(pos(e))});
 cv.addEventListener('pointerup',()=>{last=null});
 root.querySelector('.sc-reveal').addEventListener('click',reveal);
 const form=root.querySelector('form'),err=root.querySelector('.hp-err');
 form.addEventListener('submit',async e=>{
  e.preventDefault();const email=form.email.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){err.textContent='Enter a valid email address.';err.hidden=false;return}
  const btn=form.querySelector('button');btn.disabled=true;btn.textContent='Saving…';
  try{const r=await fetch('https://formspree.io/f/xpprlney',{method:'POST',headers:{Accept:'application/json'},body:new URLSearchParams({email,_subject:'New Hundred signup (scratch card 10%)',source:'scratch-popup',_gotcha:form._gotcha.value})});
   if(!r.ok)throw 0;
   set('hundred_signed_up','1');
   root.querySelector('.hp').innerHTML=`<button class="hp-x" type="button" aria-label="Close">×</button><p class="hp-eyebrow">You're on the list</p><h2 id="hp-title">Here's your <i>10% off.</i></h2><div class="hp-code">${CODE}</div>
    <p>${live?'Enter it at checkout on your first order.':'Save it for launch day. We will email you the moment the first drop goes live.'}</p>
    <a class="hp-btn" href="/quiz">Find my stack</a><button class="hp-no" type="button" data-hp-close>Keep browsing</button>`;
  }catch{err.textContent='That did not go through. Please try again.';err.hidden=false;btn.disabled=false;btn.textContent='Claim my 10% off'}
 });
}

/* ---------- quiz ---------- */
function quiz(){
 set('hundred_pop_quiz',String(now));
 show(`${jars(['spark-strawberry','form-vanilla','unwind'])}<p class="hp-eyebrow">The Mat Match</p><h2 id="hp-title">Find your <i>stack.</i></h2>
  <p>Five quick questions about your class schedule and your day. Get a routine built for before class, after class and lights out.</p>
  <a class="hp-btn" href="/quiz">Take the quiz</a><button class="hp-no" type="button" data-hp-close>Maybe later</button>`);
}

/* ---------- triggers ---------- */
const since=k=>now-Number(get(k)||0);
const canDiscount=!get('hundred_signed_up')&&since('hundred_pop_discount')>7*DAY;
const canQuiz=!get('hundred_quiz_done')&&since('hundred_pop_quiz')>3*DAY&&since('hundred_pop_discount')>60*1000;
let fired=false;
function fire(){if(fired)return;fired=true;
 if(canDiscount&&!sget('hundred_pop_shown'))discount();
 else if(canQuiz&&(views>=2||!canDiscount))quiz();
 sset('hundred_pop_shown','1');
}
if(!canDiscount&&!canQuiz)return;
if(sget('hundred_pop_shown')&&!canQuiz)return;
const delay=canDiscount&&!sget('hundred_pop_shown')?9000:15000;
const t=setTimeout(fire,delay);
// leaving the page (desktop) or scrolling deep (mobile) shows it sooner
document.addEventListener('mouseout',e=>{if(!e.relatedTarget&&e.clientY<8){clearTimeout(t);fire()}});
addEventListener('scroll',()=>{if(scrollY>document.documentElement.scrollHeight*0.45){clearTimeout(t);fire()}},{passive:true});
})();
