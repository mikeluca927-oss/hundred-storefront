/* Creates a Stripe Checkout Session from the visitor's bag.
   Prices come only from products.js on the server; the browser sends ids and quantities. */
const fs=require('fs'),path=require('path'),vm=require('vm');

let catalog;
function load(){
 if(catalog)return catalog;
 const ctx={window:{},localStorage:{getItem:()=>null,setItem(){}},location:{search:''},URLSearchParams,Intl,dispatchEvent(){},Event:class{}};
 vm.runInNewContext(fs.readFileSync(path.join(process.cwd(),'products.js'),'utf8'),ctx);
 return catalog=ctx.window;
}
const SITE='https://www.hundrednutrition.com';
const cents=v=>Math.round(v*100);

async function stripe(pathname,params,idem){
 const body=new URLSearchParams();
 const walk=(prefix,value)=>{
  if(value===undefined||value===null)return;
  if(Array.isArray(value))value.forEach((v,i)=>walk(`${prefix}[${i}]`,v));
  else if(typeof value==='object')Object.entries(value).forEach(([k,v])=>walk(prefix?`${prefix}[${k}]`:k,v));
  else body.append(prefix,String(value));
 };
 walk('',params);
 const r=await fetch('https://api.stripe.com/v1/'+pathname,{method:'POST',headers:{Authorization:'Bearer '+process.env.STRIPE_SECRET_KEY,'Content-Type':'application/x-www-form-urlencoded',...(idem?{'Idempotency-Key':idem}:{})},body});
 const data=await r.json();if(!r.ok)throw Object.assign(Error(data.error?.message||'Stripe error'),{stripe:true});
 return data;
}

module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 if(req.method!=='POST')return res.status(405).end();
 if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return res.status(403).end();
 const key=process.env.STRIPE_SECRET_KEY||'';
 if(!key)return res.status(503).json({error:'Checkout is not set up yet.'});
 const {window:W}={window:load()};const H=W.HUNDRED;
 // Live keys only work after launch, so a live key can't take payments while the site still shows the waitlist.
 if(key.startsWith('sk_live_')&&!H.live&&process.env.CHECKOUT_LIVE!=='true')return res.status(403).json({error:'Checkout opens at launch. Join the waitlist for first access.'});

 const raw=Array.isArray(req.body?.lines)?req.body.lines.slice(0,20):[];
 const lines=raw.map(l=>({id:typeof l.id==='string'?l.id:undefined,kit:typeof l.kit==='string'?l.kit:undefined,picks:l.picks&&typeof l.picks==='object'?Object.fromEntries(Object.entries(l.picks).filter(([k,v])=>typeof k==='string'&&typeof v==='string').slice(0,6)):undefined,sub:l.sub===true,qty:Number(l.qty)}));
 if(!lines.length||!lines.every(l=>H.validLine(l)))return res.status(400).json({error:'Something in your bag is no longer available. Please refresh and try again.'});

 const totals=H.bagTotals(lines);
 const anySub=lines.some(l=>l.sub);
 const describe=l=>{
  if(l.kit){const kit=H.kit(l.kit);const parts=kit.items.map(slot=>{const opts=H.slotOptions(slot);return opts.find(o=>o.id===(l.picks||{})[slot])||opts[0]});
   return {name:kit.name,description:parts.map(p=>`${p.name}${p.variant?' '+p.variant:''}`).join(' + '),image:parts[1]?.img||parts[0].img,sku:kit.id+':'+parts.map(p=>p.id).join('+')}}
  const p=W.PRODUCTS_BY_ID[l.id];return {name:`${p.name}${p.variant?' '+p.variant:''}`,description:p.size,image:p.img,sku:p.id};
 };
 const line_items=lines.map(l=>{const d=describe(l);return {quantity:l.qty,price_data:{currency:'usd',unit_amount:cents(H.unitPrice(l)),
  product_data:{name:d.name+(l.sub?' (Subscribe & Save)':''),description:d.description,images:[SITE+'/'+d.image],metadata:{sku:d.sku}},
  ...(l.sub?{recurring:{interval:'month'}}:{})}}});

 const params={
  line_items,
  success_url:SITE+'/order?session_id={CHECKOUT_SESSION_ID}',
  cancel_url:SITE+'/shop?bag=open',
  shipping_address_collection:{allowed_countries:['US']},
  phone_number_collection:{enabled:true},
  allow_promotion_codes:true,
  metadata:{bag:JSON.stringify(lines.map(l=>describe(l).sku+'x'+l.qty+(l.sub?'s':''))).slice(0,490)}
 };
 if(anySub){
  params.mode='subscription';
  // Subscription Checkout has no shipping options, so shipping is its own line.
  if(totals.shipping)line_items.push({quantity:1,price_data:{currency:'usd',unit_amount:cents(totals.shipping),product_data:{name:'Shipping (first order)'}}});
  // Monthly shipping on small subscriptions is added by the webhook after checkout, so it starts with the first renewal.
  params.subscription_data={metadata:{bag:params.metadata.bag,renewal_shipping_cents:String(cents(totals.recurringShipping))}};
 }else{
  params.mode='payment';
  params.shipping_options=[{shipping_rate_data:{type:'fixed_amount',display_name:totals.shipping?'Standard shipping (2 to 4 business days)':'Free shipping (2 to 4 business days)',
   fixed_amount:{amount:cents(totals.shipping),currency:'usd'}}}];
  params.customer_creation='always';
 }
 try{
  const reqId=typeof req.body?.requestId==='string'&&/^[a-zA-Z0-9-]{16,64}$/.test(req.body.requestId)?req.body.requestId:null;
  const session=await stripe('checkout/sessions',params,reqId?'checkout-'+reqId:undefined);
  return res.json({url:session.url});
 }catch(e){
  console.error('checkout',e.message);
  return res.status(502).json({error:'Checkout is unavailable right now. Please try again in a minute.'});
 }
};
module.exports.load=load;
