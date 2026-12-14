import sys, json, os, time
sys.path.insert(0, '/home/user/altair/tools/v7')
from v7fetch import cands, save

V8 = '/home/user/altair/tools/v8'
NEW = json.load(open(os.path.join(V8, 'v8_topics.json')))
man = json.load(open('/home/user/altair/tools/img_manifest.json'))
keys = sys.argv[1].split(',')
only = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 else None

for k in keys:
    t = NEW[k]
    row = man.get(k) or [None] * len(t['blocks'])
    if len(row) < len(t['blocks']):
        row = row + [None] * (len(t['blocks']) - len(row))
    for i, b in enumerate(t['blocks']):
        if only and (i + 1) not in only:
            continue
        name = f'{k}-{i+1:02d}.jpg'
        path = os.path.join('/home/user/altair/img', name)
        if os.path.exists(path) and os.path.getsize(path) > 8000 and not only:
            row[i] = name
            continue
        q = b.get('imgq', '')
        hit = None
        for attempt in range(4):
            try:
                c = cands(q)
                if c:
                    hit = c[0]
                    break
            except Exception as e:
                print('  e', e)
            time.sleep(20 * (attempt + 1))
        ok = False
        if hit:
            try:
                save(hit[4], path)
                ok = True
            except Exception as e:
                print('  save err', e)
        row[i] = name if ok else row[i]
        print(f'{name} {"OK " if ok else "-- "} {q} <- {(hit[3][:78] if hit else "")}')
        time.sleep(5)
    man[k] = row
    json.dump(man, open('/home/user/altair/tools/img_manifest.json', 'w'), indent=0)
print('done')
