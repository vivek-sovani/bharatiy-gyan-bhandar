import os,re,shutil,glob
S='/tmp/claude-0/s/794285228738/scratchpad/';O=S+'hw/out/';D=S+'hi/site/'
shutil.rmtree(D,ignore_errors=True);os.makedirs(D)
P={'home':'','karpura':'vedas/suktas/karpura-gauram/','calves':'verses/whole-and-still-whole/','shaiva':'puranas/shaiva/','vishva':'gita/vishvarupa/'}
inj=open(S+'hi/inject.js').read()
used=set();txt=''
def fix(s): return s.replace('/BGBX','.')
for n,p in P.items():
    s=open(O+p+'index.html').read();txt+=s
    used|=set(re.findall(r'static/[\w./()\[\]%-]+?\.(?:js|css|woff2?|png|webp)',s))
    s=fix(s).replace('<head>','<head><script>window.PAGE="%s";%s</script>'%(n,inj),1)
    open(D+n+'.html','w').write(s)
for f in glob.glob(O+'_next/static/chunks/*.js')+glob.glob(O+'_next/static/css/*')+glob.glob(O+'_next/static/media/*'): used.add(f.split('_next/')[1])
from urllib.parse import unquote
js=''
for u in used:
    a=O+'_next/'+unquote(u)
    if not os.path.exists(a): print('missing',u);continue
    b=D+'_next/'+unquote(u);os.makedirs(os.path.dirname(b),exist_ok=True)
    if a.endswith(('.js','.css')):
        s=open(a).read()
        s=s.replace('/BGBX/_next/static/media/','../media/').replace('/BGBX/','../../../') if a.endswith('.css') else fix(s)
        open(b,'w').write(s);txt+=s
    else: shutil.copy(a,b)
for m in glob.glob(O+'*.webp')+glob.glob(O+'*.png')+glob.glob(O+'*.svg')+glob.glob(O+'*.jpg'):
    b=os.path.basename(m)
    if b in txt and not re.match('concept-|corpus-|lk-|contrib|og',b): shutil.copy(m,D+b)
for x in ['corpus-puranas.webp','corpus-gita.webp','verse-text/karpura-gauram.json','verse-text/whole-and-still-whole.json']:
    os.makedirs(os.path.dirname(D+x),exist_ok=True);shutil.copy(O+x,D+x)
shutil.copy(S+'hi/shell.html',D+'index.html')
fs=[os.path.join(a,f) for a,_,c in os.walk(D) for f in c]
print(len(fs),sum(map(os.path.getsize,fs))/1e6); print([f for f in os.listdir(D)])
def cl(m): return re.sub(r'%5B|%5D|\[|\]','',m.group(0))
os.rename(D+'_next',D+'nx')
for a,ds,_ in os.walk(D,topdown=False):
    for d in ds:
        if '[' in d: os.rename(os.path.join(a,d),os.path.join(a,re.sub(r'[\[\]]','',d)))
for a,_,c in os.walk(D):
    for f in c:
        if f.endswith(('.html','.js','.css')):
            q=os.path.join(a,f);s=open(q).read()
            s=re.sub(r'static/chunks/app/[\w%\[\]/.-]+\.js',cl,s).replace('/_next/','/nx/').replace('"_next/','"nx/')
            open(q,'w').write(s)
