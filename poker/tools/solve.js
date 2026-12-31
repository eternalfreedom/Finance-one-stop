// Drives solver.cpp over the flop set. node tools/solve.js <solverBinary> <outDir> [iters]
const P=require('../js/cards.js'),R=require('../data/ranges.json'),{execFileSync}=require('child_process'),fs=require('fs');
const [bin,out,it='300',only]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const s=(...r)=>r.map(x=>Object.entries(P.parseRange(x)).map(([h,w])=>h+':'+w).join(',')).filter(Boolean).join(',');
const srp={pot:5.5,stack:97.5,oop:s(R.vsopen['BB vs BTN'].call),ip:s(R.rfi.BTN.raise)};
const tbp={pot:22.5,stack:89,oop:s(R.vsopen['BB vs BTN'].raise),ip:s(R.vs3bet['BTN vs BB 3-bet'].call)};
const S=['AsKd7h','Ah7c2d','Kh8d3s','KsQs6d','Qh7h4c','QdJc8d','Js9s6h','Jh7d3c','Td9d5s','Th6c2d','9h8h6c','8s5d3h','7c6d4c','5h4s2h','As5s4d','KcKh5d','8d8c3h','Ac9c3c','Tc7c5c','QsTd4h'];
const T=['AhQd5c','Kd9h4d','Qs8c3h','Jd8d6s','Tc5h2s','7s6s3d'];
for(const [k,c,fl] of [['s',srp,S],['t',tbp,T]])for(const f of fl){const o=`${out}/${k}_${f}.json`;if(fs.existsSync(o)||(only&&only!==f))continue;execFileSync(bin,[o,k==='s'?'24':'16',it,c.pot,c.stack,f,c.oop,c.ip].map(String),{stdio:'inherit'})}
