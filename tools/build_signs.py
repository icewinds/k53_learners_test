import json,re,sys,os
root=sys.argv[1]; s=json.load(open(sys.argv[2])); js=open(root+'/js/data-signs.js').read()
codes=re.findall(r"^'([^']+)':\[",js,re.M); by={}
for x in s:
    if x['file']: by.setdefault(x['file'].replace('SADC_road_sign_',''),x['svg'])
os.makedirs(root+'/signs',exist_ok=True); bad=[]
for c in codes:
    v=by.get(c)
    if not v or re.search(r'<script|\bon\w+=|<foreignObject|href="(?!#)',v): bad.append(c); continue
    open(f'{root}/signs/{c}.svg','w').write(v)
print(len(codes),'signs; problems:',bad)
