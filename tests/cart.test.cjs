const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function setup(saved){
 const context={window:{},localStorage:{getItem:()=>saved}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','products.js'),'utf8'),context);
 return context.window;
}

test('invalid and obsolete saved cart items do not break the shop',()=>{
 const {HUNDRED}=setup(JSON.stringify({hydrate:2,removed:4,glow:-1,am:'2','form-vanilla':0}));
 assert.equal(JSON.stringify(HUNDRED.readCart()),JSON.stringify({hydrate:2}));
});

test('invalid local storage starts with an empty bag',()=>{
 for(const saved of ['broken','null','[]','42']){
  assert.equal(JSON.stringify(setup(saved).HUNDRED.readCart()),'{}');
 }
});

test('the Studio Stack costs the same on both pages',()=>{
 const {HUNDRED}=setup('{}');
 const totals=HUNDRED.totals({am:1,'form-vanilla':1,unwind:1});
 assert.equal(totals.subtotal,129);
 assert.equal(totals.saving,19);
 assert.equal(totals.total,110);
});

test('bundle discounts apply only to complete sets',()=>{
 const {HUNDRED}=setup('{}');
 assert.equal(HUNDRED.totals({am:2,'form-vanilla':2,unwind:1}).saving,19);
 assert.equal(HUNDRED.totals({am:2,'form-vanilla':2,unwind:2}).total,220);
 assert.equal(HUNDRED.totals({am:1,'form-vanilla':1}).saving,0);
 assert.equal(HUNDRED.totals({am:1,'form-chocolate':1,unwind:1}).saving,0);
});

test('ordinary products retain their price alongside a bundle',()=>{
 const {HUNDRED}=setup('{}');
 assert.equal(HUNDRED.totals({am:1,'form-vanilla':1,unwind:1,'spark-strawberry':1}).total,144.99);
 assert.equal(HUNDRED.money(34.99),'$34.99');
 assert.equal(HUNDRED.money(55),'$55.00');
});
