// Measures how single changes move a solid player's win rate. node tools/needle.js <condition> <hands>
const E=require('../js/engine.js'),T=E.TYPES;const [cond,N]=[process.argv[2],+process.argv[3]];
const base=T.tag,mid=['tag','lag','nit','rec','station'];
const C={base:[base,mid],soft:[base,['station','rec','rec','nit','station']],tough:[base,['tag','lag','tag','lag','nit']],loose:[{...base,vpip:.55,pfr:.24,limp:.7},mid],payoff:[{...base,ca:.46,el:.35},mid],passive:[{...base,vb:.89,vp:.5},mid],nobluff:[{...base,bl:0,sd:.1,rb:0},mid],tilt:[base,mid]}[cond];
let sum=0,sq=0,b=0,bn=0;const rake={pct:.05,cap:3};
const tb=()=>({mix:'x',btn:Math.floor(Math.random()*6),hands:0,seats:[{T:C[0]},...C[1].map(k=>({T:T[k]})).sort(()=>Math.random()-.5)].map(s=>({...s,st:{n:0,v:0,p:0,bets:0,calls:0,won:0,sd:0}}))});
let t=tb();for(let h=0;h<N;h++){if(h%600===0)t=tb();if(cond==='tilt')t.seats[0].T=h%9===0?T.maniac:base;const H=E.deal(t,Math.random,{rake});while(!H.done)E.botAct(H,false);b+=H.net[0];if(++bn===100){sum+=b;sq+=b*b;b=0;bn=0}}
const n=N/100,m=sum/n;console.log(JSON.stringify({cond,wr:+m.toFixed(1),se:+Math.sqrt((sq/n-m*m)/n).toFixed(1),sd:+Math.sqrt(sq/n-m*m).toFixed(0)}));
