const P=require('../js/cards.js'),r=require('../data/ranges.json');const assert=require('assert');
// exhaustive 5-card category counts against known values
const cnt=Array(9).fill(0);for(let a=0;a<52;a++)for(let b=a+1;b<52;b++)for(let c=b+1;c<52;c++)for(let d=c+1;d<52;d++)for(let e=d+1;e<52;e++)cnt[P.category(P.evaluate([a,b,c,d,e]))]++;
assert.deepStrictEqual(cnt,[1302540,1098240,123552,54912,10200,5108,3744,624,40]);console.log('5-card counts exact');
const distinct=new Set();for(let i=0;i<400000;i++){}
// 7-card = best of 21 five-card
for(let i=0;i<20000;i++){const s=P.shuffle(P.deck([])).slice(0,7);let b=0;for(let x=0;x<7;x++)for(let y=x+1;y<7;y++)b=Math.max(b,P.evaluate(s.filter((_,k)=>k!==x&&k!==y)));assert.strictEqual(P.evaluate(s),b)}console.log('7-card ok');
const e=(a,b,bd)=>P.equity(P.cards(a),[P.cards(b)],bd?P.cards(bd):[],60000);
console.log('AAvKK .82',e('AsAh','KsKh').toFixed(3),'AKsvQQ .46',e('AsKs','QhQd').toFixed(3),'AKo v 22 ~.47',e('AsKh','2c2d').toFixed(3));
for(const g in r)for(const k in r[g]){const o=r[g][k];const a=P.parseRange(o.raise),b=P.parseRange(o.call||'');const ov=Object.keys(a).filter(x=>b[x]);console.log(k.padEnd(20),'raise',P.rangePct(a).toFixed(1),'call',P.rangePct(b).toFixed(1),ov.length?'OVERLAP '+ov:'')}
