import sys, json, time
sys.path.insert(0,'/home/user/altair/tools/v7')
from v7fetch import cands

t=json.load(open('/home/user/altair/tools/v8/v8_topics.json'))
keys=sys.argv[1].split(',') if len(sys.argv)>1 else list(t.keys())
for k in keys:
    for i,b in enumerate(t[k]['blocks']):
        q=b['imgq']
        try:
            c=cands(q, limit=8)
        except Exception as e:
            print('ERR', q, e); time.sleep(10); continue
        top=[f"{x[0]}|{x[3][5:60]}" for x in c[:3]]
        print(f"{k}-{i+1:02d} :: {q} :: {top}")
        time.sleep(2.6)
