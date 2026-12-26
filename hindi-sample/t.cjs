const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const O=__dirname+'/site';
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png'};
const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).replace('/x/v1','');if(u=='/')u='/index.html';fs.readFile(O+u,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(u)]||'application/octet-stream'});r.end(d)})}).listen(6640);
(async()=>{const b=await chromium.launch();await Promise.all([390,1200].map(async w=>{const c=await b.newContext({viewport:{width:w,height:860}});const p=await c.newPage();const er=new Set;p.on('pageerror',e=>er.add('E '+e.message.slice(0,200)));p.on('console',m=>m.type()=='error'&&er.add('C '+m.text().slice(0,150)));p.on('response',r=>r.status()>399&&!/index.txt|version/.test(r.url())&&er.add('404 '+r.url().replace(/\?.*/,'')));
for(const n of ['home','karpura','calves','shaiva','vishva']){await p.goto('http://localhost:6640/x/v1/#'+n);await p.waitForTimeout(2500);const f=p.frames()[1];const i=await f.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelector('[lang=hi]')?.getAttribute('aria-pressed'),document.body.innerText.slice(0,0),[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)]);console.log(w,n,JSON.stringify(i));await p.screenshot({path:`${__dirname}/s-${n}-${w}.png`});
if(w==1200&&n=='shaiva'){await f.evaluate(()=>scrollTo(0,900));await p.waitForTimeout(500);await p.screenshot({path:__dirname+'/s-shaiva2.png'})}
if(n=='karpura'){await f.evaluate(()=>[...document.querySelectorAll('canvas,.vcard img,[class*=card] img')][0]?.scrollIntoView({block:'center'}));await p.waitForTimeout(1200);await p.screenshot({path:`${__dirname}/s-card-${w}.png`})}}
await p.goto('http://localhost:6640/x/v1/#home');await p.waitForTimeout(1500);const f=()=>p.frames()[1];
if(w==390){await f().locator('header button').last().click();await p.waitForTimeout(600);await p.screenshot({path:__dirname+'/s-menu.png'})}
await f().locator('button[lang=mr]:visible').first().click();await p.waitForTimeout(300);console.log(w,await p.locator('#note').innerText());
await f().locator('button[lang=en]:visible').first().click();await p.waitForTimeout(800);console.log(w,'en:',await f().locator('h1').innerText());
await f().locator('button[lang=hi]:visible').first().click();await p.waitForTimeout(800);console.log(w,'hi:',await f().locator('h1').innerText());

console.log(w,[...er])}));await b.close();s.close()})()
