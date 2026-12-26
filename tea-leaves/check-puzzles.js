const {POOL,DATED}=require('./puzzles.js');let bad=0;const say=(p,m)=>{bad++;console.log(p[0],'::',m)};
const all=[...POOL,...Object.values(DATED)],cl={};
const syms={};
for(const p of all){const [s,r,sy,w]=p;syms[sy]=(syms[sy]||0)+1;
 if(w.length!=5)say(p,'words '+w.length);
 const items=[s,...w.map(x=>x[0])],ch=items.map(x=>x.split('|').map(c=>c.replace(/ /g,''))),pool=ch.flat();
 if(pool.length>18)say(p,'leaves '+pool.length);
 pool.forEach(c=>{if(c.length<2||c.length>5)say(p,'chunk '+c);if(c.length==5)console.log('  5-letter',c);if(/^(ASS|TIT|CUM|SEX|ARSE|COC)$/.test(c))say(p,'rude '+c)});
 // every way to spell each answer from the pool
 items.forEach((it,k)=>{const t=ch[k].join(''),set=new Set();const go=(rest,used,seq)=>{if(!rest){set.add(seq.join('|'));return}pool.forEach((c,i)=>{if(!used.includes(i)&&rest.startsWith(c))go(rest.slice(c.length),[...used,i],[...seq,c])})};go(t,[],[]);if(set.size!=1)say(p,t+' spellings '+[...set])});
 w.forEach(([a,c])=>{a.replace(/\|/g,'').split(' ').forEach(x=>{if(x.length>2&&c.toUpperCase().match(new RegExp('\\b'+x+'\\b')))say(p,'clue leaks '+a)});(cl[a]=cl[a]||[]).push(s);if(c.length>50)console.log('  long',c)});
}
console.log('pool',POOL.length,'dated',Object.keys(DATED).length,'problems',bad,syms);
console.log('repeated:',Object.entries(cl).filter(e=>e[1].length>1).map(e=>e[0]+' x'+e[1].length).join(', '));
