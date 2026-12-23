/* Sends a subscriber to Stripe's Customer Portal. The link comes from their order email and carries
   a signed token, so only the person who received the email can open their portal. */
const crypto=require('crypto');
module.exports=async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const {c,t}=req.query||{};
 const secret=process.env.PORTAL_SECRET||process.env.STRIPE_WEBHOOK_SECRET;
 if(!secret||!process.env.STRIPE_SECRET_KEY||typeof c!=='string'||typeof t!=='string'||!/^cus_[A-Za-z0-9]+$/.test(c))return res.status(400).send('This link is not valid.');
 const expected=crypto.createHmac('sha256',secret).update(c).digest('hex').slice(0,32);
 if(t.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(t),Buffer.from(expected)))return res.status(403).send('This link is not valid.');
 const body=new URLSearchParams({customer:c,return_url:'https://www.hundrednutrition.com/shop'});
 if(process.env.STRIPE_PORTAL_CONFIG)body.append('configuration',process.env.STRIPE_PORTAL_CONFIG);
 const r=await fetch('https://api.stripe.com/v1/billing_portal/sessions',{method:'POST',headers:{Authorization:'Bearer '+process.env.STRIPE_SECRET_KEY,'Content-Type':'application/x-www-form-urlencoded'},body});
 const data=await r.json();
 if(!r.ok){console.error('portal',data.error?.message);return res.status(502).send('Subscription management is unavailable right now. Reply to your order email and we will help.')}
 res.statusCode=303;res.setHeader('Location',data.url);res.end();
};
