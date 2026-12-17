const Shop = (() => {
 const escape = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const price = m => new Intl.NumberFormat('en-US',{style:'currency',currency:m.currencyCode}).format(Number(m.amount));
 async function request(action,fields={}){
  const response=await fetch('/api/shopify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields})});
  const data=await response.json();if(!response.ok)throw Error(data.error||'Shopping is temporarily unavailable.');return data;
 }
 async function catalog(){
  // Hundred's local catalog is the source of truth for every customer-facing field.
  // Shopify only supplies the variant ID and live purchase availability.
  const templates=window.PRODUCTS;
  window.PRODUCTS=templates.map(product=>({...product,variantId:null,available:false}));
  try{
   const {products}=await request('catalog');
   if(!Array.isArray(products))throw Error('Invalid Shopify catalog response');
   const slug=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
   const norm=s=>String(s??'').trim().toLowerCase().replace(/\s+/g,' ');
   const claimed=new Set();
   for(const product of products){
    for(const variant of product.variants||[]){
     const variantTitle=variant.title==='Default Title'?'':variant.title;
     const exactId=product.handle+'-'+slug(variant.title);
     const handle=slug(product.handle);
     // Shopify handles may include a product-family prefix that is not in Hundred's local IDs
     // (for example spark-energy-guava-berry vs spark-guava-berry).
     let template=templates.find(t=>!claimed.has(t.id)&&t.id===exactId);
     if(!template)template=templates.find(t=>{
      if(claimed.has(t.id))return false;
      const group=slug(t.group);
      const localId=slug(t.id);
      const suffix=group&&localId.startsWith(group+'-')?localId.slice(group.length+1):localId;
      return t.group&&handle.startsWith(group+'-')&&handle.endsWith('-'+suffix);
     });
     if(!template)template=templates.find(t=>!claimed.has(t.id)&&t.id===product.handle);
     if(!template)template=templates.find(t=>!claimed.has(t.id)&&t.group===product.handle&&norm(t.variant)===norm(variantTitle));
     // Exact product/variant text is a safe fallback when Shopify handles differ.
     if(!template)template=templates.find(t=>!claimed.has(t.id)&&norm(t.name)===norm(product.title)&&norm(t.variant)===norm(variantTitle));
     if(!template)continue;
     claimed.add(template.id);
     const local=window.PRODUCTS.find(t=>t.id===template.id);
     local.variantId=variant.id||null;
     local.available=Boolean(variant.availableForSale&&variant.id);
    }
   }
  }catch(error){
   // Keep all Hundred product content and artwork intact if Shopify is unavailable.
   window.PRODUCTS=templates.map(product=>({...product,variantId:null,available:false}));
  }
  window.PRODUCTS_BY_ID=Object.fromEntries(window.PRODUCTS.map(product=>[product.id,product]));
 }
 function bag(open){
  const el=id=>document.getElementById(id);
  let cart=null,busy=false;
  const status=el('cmsg')||document.createElement('p');
  if(!status.isConnected)el('items').after(status);status.setAttribute('role','status');
  if(el('shipTxt'))el('shipTxt').hidden=true;if(el('shipBar'))el('shipBar').parentElement.hidden=true;
  function render(){
   for(const key of ['cc','bagCount'])if(el(key))el(key).textContent=cart?.totalQuantity||0;
   el('sub').textContent=cart?price(cart.cost.subtotalAmount):'';
   el('items').innerHTML=cart?.totalQuantity?cart.lines.nodes.map(l=>'<div class="it"><span></span><div><b>'+escape(l.merchandise.product.title)+'</b><small>'+escape(l.merchandise.title)+'</small><div class="qty">'+[-1,1].map(d=>'<button aria-label="'+(d<0?'Decrease':'Increase')+' quantity" data-line="'+escape(l.id)+'" data-quantity="'+(l.quantity+d)+'">'+(d<0?'−':'+')+'</button>').join('<span>'+l.quantity+'</span>')+'</div></div><strong>'+price(l.cost.totalAmount)+'</strong></div>').join(''):'<p class="empty">Your bag is empty.</p>';
   el('checkout').disabled=busy||!cart?.totalQuantity;
  }
  let initial=request('cart').then(data=>{cart=data.cart;render()}).catch(()=>render());
  async function run(action,fields){
   if(busy)return;busy=true;open(true);status.textContent='Updating your bag…';
   try{await initial;const data=await request(action,fields);if(action==='checkout'){location.assign(data.url);return}cart=data.cart;status.textContent='';}
   catch(error){status.textContent=error.message}
   finally{busy=false;render()}
  }
  document.addEventListener('click',event=>{const b=event.target.closest('[data-line]');if(b)run('quantity',{line:b.dataset.line,quantity:Number(b.dataset.quantity)})});
  el('checkout').onclick=()=>run('checkout',{});
  return (products,quantity=1)=>run('add',{lines:products.map(p=>({merchandiseId:p.variantId,quantity}))});
 }
 return {catalog,bag};
})();