class HundredHeader extends HTMLElement {
 connectedCallback() {
  if(this.shadowRoot)return;
  this.attachShadow({mode:'open'}).innerHTML = `<style>
 :host{display:block;position:sticky;top:0;z-index:35;background:#fff9f6;color:#3a221d;border-bottom:1px solid #e6cfcb}
 nav{box-sizing:border-box;min-height:56px;max-width:1680px;margin:auto;padding:0 clamp(14px,3vw,48px);display:flex;align-items:center;justify-content:space-between;gap:12px}
 a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
 .brand{color:#a92535;font:32px/1 'Instrument Serif',Georgia,serif;letter-spacing:-.04em}
 .links{display:flex;align-items:center;gap:clamp(12px,2vw,32px);font:700 11px/1.3 Manrope,system-ui,sans-serif}
 a:hover,a:focus-visible{color:#a92535;text-decoration:underline;text-underline-offset:4px}
 a:active{opacity:.72}
 .bag-btn{background:none;border:0;color:inherit;font:inherit;cursor:pointer;min-height:44px;padding:0}
 .bag-btn:hover{color:#a92535}
 </style><nav aria-label="Main navigation"><a class="brand" href="/" aria-label="Hundred home">hundred<svg viewBox="0 0 24 24" width="0.8em" height="0.8em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true" style="vertical-align:-0.05em;display:inline-block"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4"/></svg></a><div class="links"><a href="/shop">Shop</a><a href="/quiz">Quiz</a><a href="/join">Waitlist</a>${window.HUNDRED?.checkoutOn?.()?'<button class="bag-btn" type="button" id="bagBtn">Bag (<span id="bagCount">0</span>)</button>':''}</div></nav>`;
 const b=this.shadowRoot.getElementById('bagBtn');
  if(b){const n=this.shadowRoot.getElementById('bagCount');const upd=()=>{n.textContent=(window.HUNDRED.readBag()).reduce((t,l)=>t+l.qty,0)};upd();addEventListener('hundred:bag',upd);b.onclick=()=>dispatchEvent(new Event('hundred:openbag'))}
 }
}
customElements.define('hundred-header',HundredHeader);
