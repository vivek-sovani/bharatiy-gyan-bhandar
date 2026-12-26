import re
seen={}
W=set("आहे आहेत आणि म्हणजे होते होती त्या त्यात नाही यांत हा कसे साठी मधील तुमचा पाहा वाचा सगळे कोणते".split())
for p in ['home','karpura','calves','shaiva','vishva']:
  mr=open(f'{p}.mr.txt').read()
  for l in open(f'{p}.mr.hi.txt'):
    c,_,t=l.rstrip('\n').partition('\t')
    if not re.search('[\u0900-\u097f]',t):continue
    if re.search('[०-९ळ]',t) or set(re.findall('[\u0900-\u097f]+',t))&W or ('\t'+t+'\n') in mr:
      seen.setdefault(t,(p,c))
for t,(p,c) in seen.items(): print(p,c[:18],'|',t[:400])
