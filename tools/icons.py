import re,json
n="home book-open-variant target chart-line cog fire bell check-bold close chevron-right arrow-left flag flag-outline timer-outline share-variant account-circle traffic-light steering magnify refresh clipboard-check-outline calendar delete plus road-variant trophy octagon card-account-details".split()
o={x:re.search(r' d="([^"]+)"',open(f'/home/user/dl/mdi/package/svg/{x}.svg').read()).group(1) for x in n}
open('/home/user/k53/app/assets/js/icons.js','w').write('/* Material Design Icons, Apache 2.0 */\nconst ICON='+json.dumps(o)+';\n')
