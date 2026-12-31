// Plays bot-only tables: checks chip conservation, legal flow, and prints each type's stats.
const E=require('../js/engine.js');const N=+process.argv[2]||4000,agg={};let z=0,streets=[0,0,0,0];
const t0=Date.now();for(let t=0;t<Math.ceil(N/200);t++){const tb=E.newTable('mystery');tb.seats=tb.seats.concat();const ks=['nit','station','rec','tag','lag','maniac'];tb.seats=ks.map((k,i)=>({name:k,type:k,T:E.TYPES[k],st:{n:0,v:0,p:0,bets:0,calls:0,won:0,sd:0}})).sort(()=>Math.random()-.5);
for(let h=0;h<200;h++){const H=E.deal(tb);let g=0;while(!H.done){if(++g>200)throw Error('loop');E.botAct(H,false)}const s=H.net.reduce((a,b)=>a+b,0);if(Math.abs(s)>1e-3)throw Error('chips '+s+JSON.stringify(H.net));if(H.s.some(x=>x.stack<-1e-6))throw Error('neg');streets[H.street]++;}
for(const s of tb.seats){const a=agg[s.type]=agg[s.type]||{n:0,v:0,p:0,won:0,sd:0,bets:0,calls:0};for(const k in a)a[k]+=s.st[k]}}
for(const k in agg){const a=agg[k];console.log(k.padEnd(8),'vpip',(a.v/a.n*100).toFixed(1),'pfr',(a.p/a.n*100).toFixed(1),'af',(a.bets/a.calls).toFixed(2),'wtsd',(a.sd/a.v*100).toFixed(0),'bb/100',(a.won/a.n*100).toFixed(1))}
console.log('ended on street',streets,'ms/hand',((Date.now()-t0)/N).toFixed(2));
