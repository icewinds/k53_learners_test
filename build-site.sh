#!/usr/bin/env bash
# Puts the browser version (and the APK, if it has been built) in build/site, ready for GitHub Pages.
set -euo pipefail
cd "$(dirname "$0")"
S=build/site; rm -rf $S; mkdir -p $S; cp -r app/assets/. $S; cp web/* $S; touch $S/.nojekyll
python3 - "$S" <<'P'
import sys,os,json,hashlib
s=sys.argv[1];f=sorted(os.path.relpath(os.path.join(d,x),s) for d,_,n in os.walk(s) for x in n if x not in('sw.js','.nojekyll','OFL.txt'))
h=hashlib.sha256()
for x in f:h.update(x.encode()+open(os.path.join(s,x),'rb').read())
p=s+'/sw.js';t=open(p).read().replace('__VERSION__',h.hexdigest()[:12]).replace('__FILES__',json.dumps(['./']+f));open(p,'w').write(t)
P
# Installed apps read version.json to find updates, so it must always describe the APK next to it.
if [ -f build/k53-ready.apk ]; then
  cp build/k53-ready.apk $S/
  python3 - "$S" <<'P'
import sys,json,hashlib
s=sys.argv[1];v=json.load(open('version.json'));v['sha256']=hashlib.sha256(open(s+'/k53-ready.apk','rb').read()).hexdigest();json.dump(v,open(s+'/version.json','w'))
P
else echo "No APK in build/: run build-apk.sh first" >&2; exit 1; fi
du -sh $S
