const fs=require('fs'),L=require('./lits.cjs').lits;const W=process.argv[2]+'/';
const SP=s=>[s.match(/^\s*/)[0],s.match(/\s*$/)[0]];
const by={},glob={};
for(const g of ['ui','intro','home','kp','calf','pic','shaiva','vishva']){const J=JSON.parse(fs.readFileSync(g+'.json'));
 for(const l of fs.readFileSync(g+'.hi','utf8').split('\n')){if(!l)continue;const i=l.indexOf('|');const e=J[+l.slice(0,i)];const h=l.slice(i+1).replace(/⏎/g,'\n');
  (by[e.f]??={})[e.t]=h; glob[e.t.trim()]??=h}}
if(fs.existsSync('extra.json'))Object.assign(glob,JSON.parse(fs.readFileSync('extra.json')));
const extraF=fs.existsSync('files.txt')?fs.readFileSync('files.txt','utf8').split('\n').filter(Boolean):[];
const deva='०१२३४५६७८९';let n=0,left={};
for(const f of new Set([...Object.keys(by),...extraF])){const src=fs.readFileSync('/home/user/bharatiy-gyan-bhandar/'+f,'utf8');let out=src;
 const T=L(f).sort((a,b)=>b.s-a.s);
 for(const x of T){let h=by[f]?.[x.text]??glob[x.text.trim()];const raw=src.slice(x.s,x.e);
  if(h==null){ // digits only in dates & numbers
   continue}
  const [a,b]=SP(x.text);let r;
  const esc=(s,q)=>s.replace(/\\/g,'\\\\').replace(new RegExp(q,'g'),'\\'+q).replace(/\n/g,q=='`'?'\n':'\\n');
  if(x.kind==='JsxText')r=a+h.trim()+b;
  else if(/String/.test(x.kind)){const q=raw[0]; if(src[x.s-1]=='='&&q=='"')r='"'+h.replace(/"/g,'&quot;')+'"'; else r=q+esc(a+h.trim()+b,q)+q}
  else {const o=raw[0],end=raw.endsWith('${')?'${':raw.endsWith('`')?'`':'';r=o+esc(a+h.trim()+b,'`')+end}
  out=out.slice(0,x.s)+r+out.slice(x.e);n++}
 fs.writeFileSync(W+f,out)}
console.log('replaced',n);
