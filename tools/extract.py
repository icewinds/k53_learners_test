import re,json,sys,os
t=open(sys.argv[1],encoding='utf-8').read()
out=[]
for b in re.split(r'\n    \{\n',t)[1:]:
    def f(k):
        m=re.search(r'\n        '+k+r': ("(?:[^"\\]|\\.)*")',"\n"+b); return json.loads(m.group(1)) if m else None
    a=re.search(r'svg: "assets/[^"]*/([^"/]+)\.svg"',b)
    out.append(dict(id=f('id'),name=f('name'),cat=f('category'),file=a and a.group(1),svg=f('svg')))
json.dump(out,open(sys.argv[2],'w'))
for s in out: print(s['file'],'|',s['name'],'|',len(s['svg'] or ''))
