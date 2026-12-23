/* Hundred bag and checkout UI. Only runs when HUNDRED.checkoutOn() is true. */
(()=>{
const H=window.HUNDRED;
if(!H||!H.checkoutOn())return;
document.documentElement.classList.add('checkout-on');
const money=H.money, byId=window.PRODUCTS_BY_ID;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const css=`
.bag-scrim{position:fixed;inset:0;background:#3A221D66;z-index:60;opacity:0;pointer-events:none;transition:opacity .2s}
.bag-scrim.open{opacity:1;pointer-events:auto}
.bag{position:fixed;top:0;right:0;bottom:0;width:min(420px,100vw);background:var(--milk,#FFF9F6);color:var(--cocoa,#3A221D);z-index:61;display:flex;flex-direction:column;transform:translateX(100%);transition:transform .25s ease;box-shadow:-12px 0 40px #3A221D22;font-family:var(--sans,Manrope,system-ui,sans-serif)}
.bag.open{transform:none}
.bag-head{display:flex;justify-content:space-between;align-items:center;padding:18px 22px;border-bottom:1px solid var(--line,#E6CFCB)}
.bag-head h2{font:400 30px/1 var(--serif,"Instrument Serif",Georgia,serif);margin:0}
.bag-close{background:none;border:0;font:600 14px var(--sans,Manrope,sans-serif);min-height:44px;cursor:pointer;color:inherit}
.bag-ship{text-align:center;margin:14px 22px 0;padding:12px 14px;border-radius:16px;background:var(--blush,#FBE7E9);font-size:13px;font-weight:600}
.bag-bar{height:6px;border-radius:6px;background:#fff;margin-top:8px;overflow:hidden}.bag-bar i{display:block;height:100%;background:var(--cherry,#C8202F)}
.bag-lines{flex:1;overflow:auto;padding:8px 22px;margin:0;list-style:none}
.bag-line{display:grid;grid-template-columns:64px 1fr auto;gap:12px;padding:14px 0;border-bottom:1px solid var(--line,#E6CFCB);align-items:center}
.bag-line img{width:64px;height:64px;object-fit:contain;border-radius:14px;background:var(--blush,#FBE7E9)}
.bag-line b{display:block;font-size:14px}.bag-line small{display:block;color:var(--muted,#7A5A53);font-size:12px;line-height:1.4}
.bag-qty{display:inline-flex;align-items:center;gap:6px;margin-top:6px}
.bag-qty button:not(.bag-remove){width:30px;height:30px;border-radius:50%;border:1px solid var(--line,#E6CFCB);background:#fff;cursor:pointer;font-weight:700;color:#3A221D}
.bag-remove{background:none;border:0;color:var(--muted,#7A5A53);font-size:12px;text-decoration:underline;cursor:pointer;margin-left:6px}
.bag-price{font-weight:700;font-size:14px;text-align:right}
.bag-empty{text-align:center;padding:40px 22px;text-align:center;color:var(--muted,#7A5A53)}
.bag-foot{padding:16px 22px 22px;border-top:1px solid var(--line,#E6CFCB)}
.bag-row{display:flex;justify-content:space-between;font-size:14px;margin:4px 0}.bag-row.total{font-weight:800;font-size:16px;margin-top:8px}
.bag-foot .btn{width:100%;margin-top:14px}
.bag-fine{text-align:center;font-size:11px;color:var(--muted,#7A5A53);margin:10px 0 0;line-height:1.5}
.bag-err{text-align:center;color:var(--cherry,#C8202F);font-size:13px;font-weight:600;margin:8px 0 0}
.buy{display:grid;gap:10px;width:100%;max-width:420px;margin:0 auto}
.buy-opt{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:4px;text-align:center;padding:14px 16px;border:1.5px solid var(--line,#E6CFCB);border-radius:18px;cursor:pointer;background:#fff;color:#3A221D;font-size:14px;text-align:left}
.buy-opt input{accent-color:#C8202F;margin-right:10px}
.buy-opt.on{border-color:var(--cherry,#C8202F);box-shadow:0 0 0 1px var(--cherry,#C8202F)}
.buy-opt small{display:block;color:#7A5A53;font-size:12px}
.buy-opt .buy-tag{background:var(--butter,#F4E3A8);color:#3A221D;border-radius:10px;padding:2px 8px;font-size:11px;font-weight:800;margin-left:6px}
.buy .btn{width:100%}
.kit select{width:100%;min-height:44px;border-radius:14px;border:1px solid var(--line,#E6CFCB);padding:0 12px;font:500 14px var(--sans,Manrope,sans-serif);background:#fff;color:#3A221D}
.kits-head{text-align:center}.kits{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-top:28px}
.kit{background:var(--blush,#FBE7E9);border-radius:28px;padding:24px;display:flex;flex-direction:column;gap:10px;text-align:center;align-items:stretch}
.kit h3{font:400 32px/1 var(--serif,"Instrument Serif",Georgia,serif);margin:0}
.kit .kit-price{font-weight:800;font-size:18px}.kit .kit-price s{color:#7A5A53;font-weight:600;font-size:14px;margin-left:8px}
.kit .kit-pick{font-size:12px;font-weight:700;display:grid;gap:4px}
.toast-added{position:fixed;left:50%;top:20px;transform:translateX(-50%);background:#3A221D;color:#FFF9F6;padding:12px 18px;border-radius:20px;font:600 14px var(--sans,Manrope,sans-serif);z-index:70}
`;
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);

/* ---------- drawer ---------- */
const scrim=document.createElement('div');scrim.className='bag-scrim';
const bag=document.createElement('aside');bag.className='bag';bag.setAttribute('aria-label','Your bag');bag.setAttribute('aria-hidden','true');bag.inert=true;
document.body.append(scrim,bag);

function lineInfo(l){
 if(l.kit){const kit=H.kit(l.kit);const parts=kit.items.map(slot=>{const opts=H.slotOptions(slot);const p=opts.find(o=>o.id===(l.picks||{})[slot])||opts[0];return p});
  return {name:kit.name,detail:parts.map(p=>p.word+(p.flavor&&H.slotOptions(p.group).length>1?' '+p.flavor:'')).join(' + '),img:parts[1]?.img||parts[0].img}}
 const p=byId[l.id];return {name:p.name,detail:p.variant||'',img:p.img};
}
function render(){
 const lines=H.readBag(),t=H.bagTotals(lines);
 const pct=Math.min(100,Math.round(t.subtotal/H.shipping.freeOver*100));
 bag.innerHTML=`<div class="bag-head"><h2>Your bag</h2><button class="bag-close" type="button" data-close>Close</button></div>
 ${lines.length?`<div class="bag-ship">${t.toFree>0?`You're ${money(t.toFree)} away from free shipping.`:'Your order ships free.'}<div class="bag-bar"><i style="width:${pct}%"></i></div></div>`:''}
 ${lines.length?`<ul class="bag-lines">${lines.map((l,i)=>{const info=lineInfo(l);return `<li class="bag-line"><img src="/${esc(info.img)}" alt=""><div><b>${esc(info.name)}</b><small>${esc(info.detail)}</small><small>${l.sub?'Subscribe & Save, ships monthly':'One-time purchase'}</small><span class="bag-qty"><button type="button" data-dec="${i}" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button type="button" data-inc="${i}" aria-label="Increase quantity">+</button><button type="button" class="bag-remove" data-rm="${i}">Remove</button></span></div><div class="bag-price">${money(H.unitPrice(l)*l.qty)}</div></li>`}).join('')}</ul>`:'<p class="bag-empty">Your bag is empty.</p>'}
 ${lines.length?`<div class="bag-foot"><div class="bag-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div><div class="bag-row"><span>Shipping</span><span>${t.shipping?money(t.shipping):'Free'}</span></div><div class="bag-row total"><span>Total</span><span>${money(t.total)}</span></div>
 ${t.recurring?`<p class="bag-fine">Your subscription renews monthly at ${money(t.recurring)}${t.recurringShipping?` plus ${money(t.recurringShipping)} shipping`:' with free shipping'}. Skip or cancel anytime.</p>`:''}
 <button class="btn sq" type="button" data-checkout>Checkout</button><p class="bag-err" id="bagErr" hidden></p><p class="bag-fine">Taxes calculated at checkout if applicable. US shipping only.</p></div>`:''}`;
 document.querySelectorAll('[data-bag-count]').forEach(el=>el.textContent=lines.reduce((n,l)=>n+l.qty,0));
}
function open(){render();bag.classList.add('open');scrim.classList.add('open');bag.inert=false;bag.setAttribute('aria-hidden','false');bag.querySelector('[data-close]')?.focus()}
function close(){bag.classList.remove('open');scrim.classList.remove('open');bag.inert=true;bag.setAttribute('aria-hidden','true')}
scrim.onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('hundred:openbag',open);addEventListener('hundred:bag',render);
bag.addEventListener('click',async e=>{
 const lines=H.readBag();const d=e.target.dataset;
 if('close' in d)return close();
 if(d.inc!=null){lines[d.inc].qty=Math.min(20,lines[d.inc].qty+1);return H.writeBag(lines)}
 if(d.dec!=null){lines[d.dec].qty--;if(lines[d.dec].qty<1)lines.splice(d.dec,1);return H.writeBag(lines)}
 if(d.rm!=null){lines.splice(d.rm,1);return H.writeBag(lines)}
 if('checkout' in d){
  const btn=e.target,err=bag.querySelector('#bagErr');btn.disabled=true;btn.textContent='Opening secure checkout…';err.hidden=true;
  try{const r=await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lines:lines.map(({id,kit,picks,sub,qty})=>({id,kit,picks,sub:!!sub,qty}))})});
   const data=await r.json();if(!r.ok||!data.url)throw Error(data.error||'Checkout is unavailable right now.');location.href=data.url}
  catch(x){err.textContent=x.message;err.hidden=false;btn.disabled=false;btn.textContent='Checkout'}
 }
});
function toast(msg){const t=document.createElement('div');t.className='toast-added';t.setAttribute('role','status');t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
function add(line,label){H.addToBag(line);toast(`${label} added to your bag`);open()}

/* ---------- product page purchase box ---------- */
window.HundredBuy={
 productBox(p){
  const one=p.price,sub=H.round(p.price*(1-H.subscribeDiscount));
  return `<div class="buy" data-buy="${esc(p.id)}">
  <label class="buy-opt on"><span><input type="radio" name="plan" value="sub" checked>Subscribe &amp; Save<span class="buy-tag">10% OFF</span><small>Ships monthly. Skip or cancel anytime.</small></span><b>${money(sub)}</b></label>
  <label class="buy-opt"><span><input type="radio" name="plan" value="one">One-time purchase</span><b>${money(one)}</b></label>
  <button class="btn sq" type="button" data-add>Add to bag</button></div>`;
 },
 kitCard(kit){
  const value=H.kitValue(kit);
  const selects=kit.items.map(slot=>{const opts=H.slotOptions(slot);return opts.length>1?`<label class="kit-pick">${esc(opts[0].word)} flavor<select data-slot="${esc(slot)}">${opts.map(o=>`<option value="${esc(o.id)}">${esc(o.flavor||o.variant)}</option>`).join('')}</select></label>`:''}).join('');
  return `<article class="kit" data-kit="${esc(kit.id)}"><h3>${esc(kit.name)}</h3><p>${esc(kit.note)}</p><p class="kit-price">${money(kit.price)}<s>${money(value)}</s></p>${selects}
  <div class="buy"><label class="buy-opt on"><span><input type="radio" name="plan-${esc(kit.id)}" value="sub" checked>Subscribe &amp; Save<span class="buy-tag">10% OFF</span><small>Ships monthly. Skip or cancel anytime.</small></span><b>${money(H.round(kit.price*(1-H.subscribeDiscount)))}</b></label>
  <label class="buy-opt"><span><input type="radio" name="plan-${esc(kit.id)}" value="one">One-time purchase</span><b>${money(kit.price)}</b></label>
  <button class="btn sq" type="button" data-add>Add to bag</button></div></article>`;
 },
 quickAdd(p){return `<button class="quick-add" type="button" data-quick="${esc(p.id)}" aria-label="Add ${esc(p.name)} ${esc(p.variant||'')} to bag">Add to bag</button>`}
};
document.addEventListener('change',e=>{const opt=e.target.closest('.buy-opt');if(opt){opt.parentElement.querySelectorAll('.buy-opt').forEach(o=>o.classList.toggle('on',o.contains(e.target)))}});
document.addEventListener('click',e=>{
 const quick=e.target.closest('[data-quick]');if(quick){e.preventDefault();const p=byId[quick.dataset.quick];return add({id:p.id,sub:false,qty:1},p.word||p.name)}
 const btn=e.target.closest('[data-add]');if(!btn)return;
 const box=btn.closest('[data-buy],[data-kit]');const sub=box.querySelector('input[type=radio]:checked')?.value==='sub';
 if(box.dataset.kit){const kit=H.kit(box.dataset.kit);const picks={};box.querySelectorAll('select[data-slot]').forEach(s=>picks[s.dataset.slot]=s.value);
  return add({kit:kit.id,picks,sub,qty:1},kit.short)}
 const p=byId[box.dataset.buy];add({id:p.id,sub,qty:1},p.word||p.name);
});
if(new URLSearchParams(location.search).get('bag')==='open')addEventListener('load',open);
render();
})();
