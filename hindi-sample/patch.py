import re,glob
def sub(f,*prs):
    s=open(f).read()
    for a,b in prs:
        assert a in s,(f,a); s=s.replace(a,b)
    open(f,'w').write(s)
sub('lib/numbers.ts',("'०१२३४५६७८९'","'0123456789'"),('तास','घंटे'),('मिनिटे','मिनट'))
for f in glob.glob('components/*.tsx')+['lib/verse-message.ts']:
    s=open(f).read(); t=s.replace('mr-IN-u-nu-deva','hi-IN').replace("'mr-IN'","'hi-IN'")
    if t!=s: open(f,'w').write(t)
sub('lib/panchanga.ts',("  const base = amantaMasa(date);","  const amanta = amantaMasa(date);\n  const shift = pakshaRaw !== 'Shukla' && !amanta.isAdhik;\n  const base = shift ? { ...LUNAR_MONTHS[(LUNAR_MONTHS.findIndex((m) => m.en === amanta.en) + 1) % 12], isAdhik: false } : amanta;"))
s=open('app/page.tsx').read()
s=re.sub(r'      <div id="library".*?</div>\n','',s,flags=re.S)
open('app/page.tsx','w').write(s)
s=open('components/HomeGate.tsx').read()
s=s.replace("  const open = () => {\n    enterLibrary();","  const open = () => {\n    window.parent.postMessage({ bgb: 'missing' }, '*');\n    if (window.parent !== window) return;\n    enterLibrary();")
open('components/HomeGate.tsx','w').write(s)
s=open('components/LangControl.tsx').read()
s=s.replace("""lang="mr"
          aria-pressed={lang === 'mr'}
          onClick={() => setLang('mr')}""","""lang="mr"
          aria-pressed={false}
          onClick={() => window.parent.postMessage({ bgb: 'marathi' }, '*')}""")
s=s.replace("""          मराठी
        </button>
""","""          मराठी
        </button>
        <button
          type="button"
          className="pref-btn pref-deva" lang="hi"
          aria-pressed={lang === 'mr'}
          onClick={() => setLang('mr')}
          style={{ fontSize: '13px' }}
        >
          हिंदी
        </button>
""")
open('components/LangControl.tsx','w').write(s)
s=open('lib/mahavakya-data.ts').read()
i=s.index('MAHAVAKYAS: Mahavakya[] = [')+len('MAHAVAKYAS: Mahavakya[] = [')
objs=re.split(r'\n  \},',s[i:s.rindex('];')])
keep=[o+'\n  },' for o in objs if 'page: "do-the-work"' in o or 'page: "whole-and-still-whole"' in o]
assert len(keep)==2
v=[l.split('|')[1] for l in open('/tmp/claude-0/s/794285228738/scratchpad/hi/verses.hi').read().strip().split('\n')]
c={l.split('|',1)[0]:l.split('|',1)[1].strip() for l in open('/tmp/claude-0/s/794285228738/scratchpad/hi/calf.hi')}
def st(o,m,e,src,so):
    o=re.sub(r'meaningMr: ".*"',lambda _:'meaningMr: "%s"'%m,o);o=re.sub(r'explanationMr: ".*"',lambda _:'explanationMr: "%s"'%e,o)
    return o.replace(so,src)
keep=[st(o,v[0],v[1],'2.47','२.४७') if 'do-the-work' in o else st(o,c['6'],c['7'],'','\0') for o in keep]
s=s[:i]+''.join(keep)+'\n];'+s[s.rindex('];')+2:]
open('lib/mahavakya-data.ts','w').write(s)
