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
 </style><nav aria-label="Main navigation"><a class="brand" href="/" aria-label="Hundred home">hundred✳</a><div class="links"><a href="/#shop">Shop</a><a href="/quiz.html">Quiz</a><a href="/waitlist.html">Waitlist</a></div></nav>`;
 }
}
customElements.define('hundred-header',HundredHeader);
