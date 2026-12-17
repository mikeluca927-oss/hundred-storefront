const variant = 'id title availableForSale price { amount currencyCode } image { url }';
const cartFields = 'id checkoutUrl totalQuantity cost { subtotalAmount { amount currencyCode } } lines(first:250){nodes{id quantity cost{totalAmount{amount currencyCode}} merchandise{... on ProductVariant{title product{title}}}}}';
module.exports = async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const domain=process.env.SHOPIFY_STORE_DOMAIN, token=process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
 if(!/^[a-z0-9-]+\.myshopify\.com$/i.test(domain||'')||!token)return res.status(503).json({error:'Shopping is temporarily unavailable.'});
 if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json')||(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host))return res.status(403).end();
 async function query(document,variables={}){
  const ip=req.headers['x-vercel-forwarded-for']?.split(',')[0];
  const response=await fetch('https://'+domain+'/api/2026-07/graphql.json',{method:'POST',headers:{'Content-Type':'application/json','Shopify-Storefront-Private-Token':token,...(ip?{'Shopify-Storefront-Buyer-IP':ip}:{})},body:JSON.stringify({query:document,variables})});
  const payload=await response.json();
  if(!response.ok||payload.errors)throw Error('Shopify unavailable');
  return payload.data;
 }
 try{
 const {action,lines,line,quantity}=req.body||{};
 if(action==='catalog'){
  const products=[];let after=null;
  do{
   const {products:page}=await query('query($after:String){products(first:12,after:$after){pageInfo{endCursor hasNextPage} nodes{id handle title description images(first:8){nodes{url}} variants(first:25){pageInfo{endCursor hasNextPage} nodes{'+variant+'}}}}}',{after});
   for(const product of page.nodes){
    let variants=product.variants;product.variants=[...variants.nodes];
    while(variants.pageInfo.hasNextPage){const more=await query('query($id:ID!,$after:String!){product(id:$id){variants(first:100,after:$after){nodes{'+variant+'} pageInfo{hasNextPage endCursor}}}}',{id:product.id,after:variants.pageInfo.endCursor});variants=more.product.variants;product.variants.push(...variants.nodes)}
    products.push(product);
   }
   after=page.pageInfo.hasNextPage?page.pageInfo.endCursor:null;
  }while(after);
  return res.json({products});
 }
 let id=req.cookies?.hundred_shop_cart;
 const cookie=value=>res.setHeader('Set-Cookie','hundred_shop_cart='+encodeURIComponent(value)+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+(value?864000:0));
 let cart=id?(await query('query($id:ID!){cart(id:$id){'+cartFields+'}}',{id})).cart:null;
 if(id&&!cart){id=null;cookie('')}
 // Shopify can return a stale cart containing zero-quantity lines. Start a fresh cart
 // for the next add instead of trying to append to that empty cart.
 if(action==='add'&&cart&&cart.totalQuantity===0)id=null;
 if(action==='add'||action==='quantity'){
  let op,args,defs,vars;
  if(action==='add'){
   if(!Array.isArray(lines)||!lines.length||lines.length>20||lines.some(x=>!/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(x.merchandiseId)||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>999))return res.status(400).json({error:'Invalid item.'});
   op=id?'cartLinesAdd':'cartCreate';args=id?'cartId:$id,lines:$lines':'input:{lines:$lines}';defs=(id?'$id:ID!,':'')+'$lines:[CartLineInput!]!';vars={...(id?{id}:{}),lines};
  }else{
   if(!cart?.lines.nodes.some(x=>x.id===line)||!Number.isInteger(quantity)||quantity<0||quantity>999)return res.status(400).json({error:'Refresh your bag and try again.'});
   op=quantity?'cartLinesUpdate':'cartLinesRemove';args=quantity?'cartId:$id,lines:[{id:$line,quantity:$quantity}]':'cartId:$id,lineIds:[$line]';defs='$id:ID!,$line:ID!'+(quantity?',$quantity:Int!':'');vars={id,line,...(quantity?{quantity}:{})};
  }
  const result=(await query('mutation('+defs+'){'+op+'('+args+'){cart{'+cartFields+'} userErrors{field message} warnings{code message target}}}',vars))[op];
  if(result.userErrors.length)return res.status(409).json({error:result.userErrors[0].message,shopifyErrors:result.userErrors});
  cart=result.cart;cookie(cart.id);
  // Temporary safe diagnostics: Shopify may report cart warnings even when userErrors is empty.
  if(action==='add')res.setHeader('X-Hundred-Cart-Debug',JSON.stringify({operation:op,inputLines:lines,returnedTotalQuantity:cart?.totalQuantity,returnedLines:cart?.lines?.nodes?.map(x=>({quantity:x.quantity,title:x.merchandise?.product?.title})),warnings:result.warnings||[]}));
 }else if(!['cart','checkout'].includes(action))return res.status(400).end();
 if(action==='checkout')return cart?.totalQuantity?res.json({url:cart.checkoutUrl}):res.status(409).json({error:'Your bag is empty.'});
 if(cart){delete cart.id;delete cart.checkoutUrl}
 return res.json({cart});
 }catch{return res.status(502).json({error:'Could not reach Shopify. Please refresh and try again.'})}
};