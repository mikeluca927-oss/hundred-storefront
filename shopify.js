const Shop = (() => {
 const escape = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const price = m => new Intl.NumberFormat('en-US',{style:'currency',currency:m.currencyCode}).format(Number(m.amount));
 async function request(action,fields={}){
  const response=await fetch('/api/shopify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields})});
  const data=await response.json();if(!response.ok)throw Error(data.error||'Shopping is temporarily unavailable.');return data;
 }
 async function catalog(){
  const templates=window.PRODUCTS;
  try{
   const {products}=await request('catalog');
   const list=products.flatMap(product=>product.variants.map((v,index)=>{
    const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    const key=product.handle+'-'+slug(v.title);
    const template=templates.find(t=>t.id===key)||templates.find(t=>t.id===product.handle)||templates.find(t=>t.group===product.handle&&t.variant.toLowerCase()===v.title.toLowerCase());
    const images=product.images.nodes.map(i=>i.url).filter(url=>url.startsWith('https://')).map(escape);
    const title=escape(product.title),variant=escape(v.title==='Default Title'?'':v.title);
    return {...template,id:index===0?slug(product.handle):slug(product.handle)+'--'+v.id.split('/').pop(),group:product.id,variantId:v.id,available:v.availableForSale,name:title,word:template?.word||title,variant,flavor:variant,price:Number(v.price.amount),currency:v.price.currencyCode,bg:template?.bg||'#F2C4CB',fn:template?.fn||'',tagline:template?.tagline||'',base:'',size:template?.size||'',bullets:template?.bullets||[],copy:escape(product.description),ingredients:template?.ingredients||'See product packaging.',suggestedUse:template?.suggestedUse||'See product packaging.',warning:template?.warning||'See product packaging.',img:v.image?.url?.startsWith('https://')?escape(v.image.url):images[0]||template?.img||'',gallery:images};
   }));
   if(!list.length)throw Error('No products available');
   window.PRODUCTS=list;
   window.HUNDRED.money=value=>price({amount:value,currencyCode:list[0].currency});
  }catch{
   window.PRODUCTS=templates.map(p=>({...p,available:false,price:null}));
   window.HUNDRED.money=()=> 'Currently unavailable';
  }
  window.PRODUCTS_BY_ID=Object.fromEntries(window.PRODUCTS.map(p=>[p.id,p]));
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