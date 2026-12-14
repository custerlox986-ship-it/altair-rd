import json, os, sys, time, re
sys.path.insert(0,'/home/user/altair/tools')
from fetch_imgs import find, save   # reuse API helpers

NEW = json.load(open('/home/user/altair/tools/v7/v7_topics.json'))
OUT='/home/user/altair/img'
man=json.load(open('/home/user/altair/tools/img_manifest.json'))
part = sys.argv[1] if len(sys.argv)>1 else 'a'
todo=[]
for k,t in NEW.items():
    entry=[]
    for i,b in enumerate(t['blocks']):
        q=b.get('imgq','')
        name=f'{k}-{i+1:02d}.jpg'
        entry.append((i,q,name))
    todo.append((k,entry))
# split into 3 parts by topic
keys=list(NEW.keys())
chunk = keys[:2] if part=='a' else keys[2:4] if part=='b' else keys[4:]
fails=[]
for k,entry in todo:
    if k not in chunk: continue
    row=[]
    for i,q,name in entry:
        path=os.path.join(OUT,name)
        if os.path.exists(path) and os.path.getsize(path)>8000:
            row.append(name); continue
        hit=None
        for attempt in range(3):
            hit=find(q)
            if hit: break
            time.sleep(8*(attempt+1))
        ok=False
        if hit:
            try: save(hit[0], path); ok=True
            except Exception as e: print('  save err', e)
        row.append(name if ok else None)
        print(f'{name} {"OK " if ok else "-- "} {q} <- {(hit[1][:70] if hit else "")}')
        if not ok: fails.append((k,i,q))
        time.sleep(2.2)
    man[k]=row
json.dump(man, open('/home/user/altair/tools/img_manifest.json','w'), indent=0)
print('FAILS', len(fails)); [print('  ',f) for f in fails]
