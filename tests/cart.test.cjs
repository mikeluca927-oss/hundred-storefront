const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function setup(saved){
 const context={window:{},localStorage:{getItem:()=>saved,setItem(){}},location:{search:''},URLSearchParams,Intl,dispatchEvent(){},Event:class{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','products.js'),'utf8'),context);
 return context.window;
}

test('invalid and obsolete saved bag lines are dropped',()=>{
 const {HUNDRED}=setup(JSON.stringify([{id:'hydrate',qty:2},{id:'removed',qty:1},{id:'glow',qty:-1},{id:'am',qty:'2'},{kit:'kit-before',qty:1,picks:{}},{kit:'kit-before',qty:1,picks:{spark:'spark-yuzu'}}]));
 assert.deepEqual(JSON.parse(JSON.stringify(HUNDRED.readBag())),[{id:'hydrate',qty:2},{kit:'kit-before',qty:1,picks:{spark:'spark-yuzu'}}]);
});

test('invalid local storage starts with an empty bag',()=>{
 for(const saved of ['broken','null','{}','42'])assert.equal(setup(saved).HUNDRED.readBag().length,0);
});

test('prices, subscriptions and kits',()=>{
 const {HUNDRED:H}=setup('[]');
 assert.equal(H.unitPrice({id:'spark-yuzu'}),34.99);
 assert.equal(H.unitPrice({id:'spark-yuzu',sub:true}),31.49);
 assert.equal(H.unitPrice({kit:'kit-studio'}),119);
 assert.equal(H.unitPrice({kit:'kit-before',sub:true}),89.1);
 assert.equal(H.kitValue(H.kit('kit-studio')),133.97);
});

test('shipping is flat under $75 and free at $75 or more',()=>{
 const {HUNDRED:H}=setup('[]');
 const two=H.bagTotals([{id:'spark-yuzu',qty:2}]);
 assert.equal(two.shipping,5.95);assert.equal(two.total,75.93);assert.equal(two.toFree,5.02);
 assert.equal(H.bagTotals([{id:'spark-yuzu',qty:3}]).shipping,0);
 assert.equal(H.bagTotals([{kit:'kit-before',qty:1,picks:{spark:'spark-yuzu'}}]).shipping,0);
 const sub=H.bagTotals([{id:'hydrate',qty:1,sub:true}]);
 assert.equal(sub.recurring,34.19);assert.equal(sub.recurringShipping,5.95);
});

test('money formats as US dollars',()=>{
 const {HUNDRED}=setup('[]');
 assert.equal(HUNDRED.money(34.99),'$34.99');
 assert.equal(HUNDRED.money(55),'$55.00');
});
