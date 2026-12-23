/* Stripe webhook: emails the owner every paid order (and every subscription renewal) so it can be
   placed in Supliful, and sends the customer a short confirmation. */
const crypto=require('crypto');

const OWNER=process.env.ORDER_EMAIL||'mikeluca927@gmail.com';
const FROM=process.env.ORDER_FROM||'Hundred <orders@hundrednutrition.com>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=c=>'$'+(Number(c||0)/100).toFixed(2);

function portalLink(customer){
 if(!customer)return '';
 const t=crypto.createHmac('sha256',process.env.PORTAL_SECRET||process.env.STRIPE_WEBHOOK_SECRET).update(customer).digest('hex').slice(0,32);
 return `https://www.hundrednutrition.com/api/portal?c=${encodeURIComponent(customer)}&t=${t}`;
}
function rawBody(req){return new Promise((ok,fail)=>{const chunks=[];req.on('data',c=>chunks.push(c));req.on('end',()=>ok(Buffer.concat(chunks)));req.on('error',fail)})}
function verify(payload,header,secret){
 const parts=Object.fromEntries(String(header||'').split(',').map(p=>p.split('=')).filter(p=>p.length===2).map(([k,v])=>[k,v]));
 const sigs=String(header||'').split(',').filter(p=>p.startsWith('v1=')).map(p=>p.slice(3));
 if(!parts.t||!sigs.length)return false;
 if(Math.abs(Date.now()/1000-Number(parts.t))>600)return false;
 const expected=crypto.createHmac('sha256',secret).update(parts.t+'.'+payload).digest('hex');
 return sigs.some(s=>s.length===expected.length&&crypto.timingSafeEqual(Buffer.from(s),Buffer.from(expected)));
}
async function api(method,pathname,params){
 const body=params?new URLSearchParams(params):undefined;
 const r=await fetch('https://api.stripe.com/v1/'+pathname,{method,headers:{Authorization:'Bearer '+process.env.STRIPE_SECRET_KEY,...(body?{'Content-Type':'application/x-www-form-urlencoded'}:{})},body});
 const data=await r.json();if(!r.ok)throw Error(data.error?.message||'Stripe error');return data;
}
async function email(to,subject,html){
 if(!process.env.RESEND_API_KEY){console.error('RESEND_API_KEY missing; order email not sent:',subject);return}
 const send=from=>fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject,html})});
 let r=await send(FROM);
 if(!r.ok&&to===OWNER){console.error('resend',r.status,await r.text());r=await send('Hundred Orders <onboarding@resend.dev>')}
 if(!r.ok)console.error('resend',r.status,await r.text());
}
function addressHtml(name,a){if(!a)return '<p><b>No shipping address on file.</b></p>';return `<p>${esc(name)}<br>${esc(a.line1)}${a.line2?'<br>'+esc(a.line2):''}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.postal_code)}<br>${esc(a.country)}</p>`}
function itemsHtml(items){return `<table cellpadding="6" style="border-collapse:collapse">${items.map(i=>`<tr><td>${esc(i.quantity)} x</td><td><b>${esc(i.name)}</b>${i.detail?`<br><small>${esc(i.detail)}</small>`:''}</td><td>${usd(i.amount)}</td></tr>`).join('')}</table>`}

async function handleCheckout(s){
 const session=await api('GET',`checkout/sessions/${s.id}?expand[]=line_items.data.price.product`);
 if(session.status!=='complete'||session.payment_status==='unpaid')return;
 // Duplicate-event guard: the order is marked on its PaymentIntent or Subscription once emailed.
 const owner=session.subscription?`subscriptions/${session.subscription}`:session.payment_intent?`payment_intents/${session.payment_intent}`:null;
 if(owner){const o=await api('GET',owner);if(o.metadata?.hundred_order_emailed===session.id)return}
 const ship=session.collected_information?.shipping_details||session.shipping_details;
 const cust=session.customer_details||{};
 const items=(session.line_items?.data||[]).map(li=>({quantity:li.quantity,name:li.price?.product?.name||li.description,detail:li.price?.product?.description||'',amount:li.amount_total}));
 const fulfil=items.filter(i=>!/shipping/i.test(i.name));
 if(session.subscription&&ship?.address){
  const a=ship.address;
  await api('POST',`subscriptions/${session.subscription}`,{'metadata[ship_name]':ship.name||'','metadata[ship_line1]':a.line1||'','metadata[ship_line2]':a.line2||'','metadata[ship_city]':a.city||'','metadata[ship_state]':a.state||'','metadata[ship_zip]':a.postal_code||'','metadata[ship_country]':a.country||'','metadata[email]':cust.email||'','metadata[phone]':cust.phone||''}).catch(e=>console.error('sub meta',e.message));
 }
 if(session.subscription){
  const sub=await api('GET',`subscriptions/${session.subscription}`);const ship=Number(sub.metadata?.renewal_shipping_cents||0);
  if(ship>0&&!(sub.items?.data||[]).some(i=>i.price?.product==='hundred-subscription-shipping')){
   await api('GET','products/hundred-subscription-shipping').catch(()=>api('POST','products',{id:'hundred-subscription-shipping',name:'Subscription shipping'}));
   await api('POST','subscription_items',{subscription:session.subscription,'price_data[currency]':'usd','price_data[product]':'hundred-subscription-shipping','price_data[unit_amount]':String(ship),'price_data[recurring][interval]':'month',quantity:'1',proration_behavior:'none'}).catch(e=>console.error('sub shipping',e.message));
  }
 }
 await email(OWNER,`New Hundred order ${usd(session.amount_total)}: place it in Supliful`,
  `<h2>New order to fulfill</h2><p>Place this order in Supliful and ship to the address below.</p>${itemsHtml(fulfil)}<h3>Ship to</h3>${addressHtml(ship?.name||cust.name,ship?.address)}<p>${esc(cust.email)}${cust.phone?'<br>'+esc(cust.phone):''}</p><p>Total paid: <b>${usd(session.amount_total)}</b>${session.subscription?'<br>Includes a monthly subscription. You will get a renewal email each month.':''}</p><p>Stripe session: ${esc(session.id)}</p>`);
 const manage=session.subscription?portalLink(session.customer):'';
 if(cust.email)await email(cust.email,'Your Hundred order is in',
  `<div style="font-family:Helvetica,Arial,sans-serif;color:#3A221D;max-width:520px"><h1 style="font-family:Georgia,serif;font-weight:400">Thank you${cust.name?', '+esc(cust.name.split(' ')[0]):''}.</h1><p>Your order is confirmed and will ship within a few business days. We'll email tracking as soon as it's on the way.</p>${itemsHtml(items)}<p>Total: <b>${usd(session.amount_total)}</b></p>${session.subscription?`<p>Your Subscribe &amp; Save order renews monthly. <a href="${manage}">Manage or cancel your subscription</a> anytime.</p>`:''}<p>Do your hundred.<br>Hundred</p></div>`);
 if(owner)await api('POST',owner,{'metadata[hundred_order_emailed]':session.id});
}
async function handleRenewal(evInv){
 const inv=await api('GET',`invoices/${evInv.id}`);
 const subId=inv.subscription||inv.parent?.subscription_details?.subscription;
 if(inv.billing_reason!=='subscription_cycle'||!subId||inv.status!=='paid')return;
 if(inv.metadata?.hundred_order_emailed)return;
 inv.subscription=subId;
 const sub=await api('GET',`subscriptions/${inv.subscription}`);const m=sub.metadata||{};
 const items=(inv.lines?.data||[]).filter(l=>!/shipping/i.test(l.description||'')).map(l=>({quantity:l.quantity,name:l.description,amount:l.amount}));
 await email(OWNER,`Subscription renewal ${usd(inv.amount_paid)}: place it in Supliful`,
  `<h2>Subscription renewal to fulfill</h2>${itemsHtml(items)}<h3>Ship to</h3>${addressHtml(m.ship_name,m.ship_line1?{line1:m.ship_line1,line2:m.ship_line2,city:m.ship_city,state:m.ship_state,postal_code:m.ship_zip,country:m.ship_country}:null)}<p>${esc(m.email||inv.customer_email)}${m.phone?'<br>'+esc(m.phone):''}</p><p>Paid: <b>${usd(inv.amount_paid)}</b><br>Invoice: ${esc(inv.id)}</p>`);
 await api('POST',`invoices/${inv.id}`,{'metadata[hundred_order_emailed]':'1'});
}
async function handleCanceled(sub){
 const m=sub.metadata||{};
 await email(OWNER,'Subscription canceled: stop future shipments',`<p>${esc(m.ship_name||m.email||sub.customer)} canceled their Subscribe &amp; Save. No more renewal orders will come in for it.</p><p>Subscription: ${esc(sub.id)}</p>`);
}

module.exports=async function handler(req,res){
 if(req.method!=='POST')return res.status(405).end();
 const secret=process.env.STRIPE_WEBHOOK_SECRET;if(!secret||!process.env.STRIPE_SECRET_KEY)return res.status(503).end();
 const payload=(await rawBody(req)).toString('utf8');
 if(!verify(payload,req.headers['stripe-signature'],secret))return res.status(400).send('Bad signature');
 const event=JSON.parse(payload);
 try{
  if(event.type==='checkout.session.completed'&&event.data.object.payment_status!=='unpaid')await handleCheckout(event.data.object);
  else if(event.type==='checkout.session.async_payment_succeeded')await handleCheckout(event.data.object);
  else if(event.type==='invoice.paid')await handleRenewal(event.data.object);
  else if(event.type==='customer.subscription.deleted')await handleCanceled(event.data.object);
 }catch(e){console.error('webhook',event.type,e.message);return res.status(500).send('retry')}
 res.json({received:true});
};
module.exports.config={api:{bodyParser:false}};
