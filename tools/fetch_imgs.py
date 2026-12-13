import urllib.request, urllib.error, urllib.parse, json, time, os, re, sys
from PIL import Image
from io import BytesIO
sys.path.insert(0,'/home/user/altair/tools')
from images_cfg import CFG

UA='AltairRDCountryStudies/1.0 (educational; github.com/custerlox986-ship-it/altair-rd)'
OUT='/home/user/altair/img'
os.makedirs(OUT, exist_ok=True)

def api(params, tries=4):
    url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(params)
    wait=15
    for t in range(tries):
        try:
            req=urllib.request.Request(url, headers={'User-Agent':UA})
            return json.loads(urllib.request.urlopen(req, timeout=40).read())
        except urllib.error.HTTPError as e:
            if e.code in (429,503) and t<tries-1:
                print('  429 -> wait', wait); time.sleep(wait); wait*=2; continue
            raise
    return None

def find(query):
    try:
        r=api({'action':'query','generator':'search','gsrsearch':query,'gsrnamespace':'6',
               'gsrlimit':'10','prop':'imageinfo','iiprop':'url|size|mime','iiurlwidth':'900','format':'json'})
    except Exception as e:
        print('  api', e); return None
    pages=(r.get('query',{}) or {}).get('pages',{}) or {}
    best=None
    for p in pages.values():
        ii=(p.get('imageinfo') or [{}])[0]
        if ii.get('mime') not in ('image/jpeg','image/png'): continue
        w,h=ii.get('width',0),ii.get('height',0)
        if not w or not h: continue
        ar=w/h
        if ar<0.85 or ar>2.6: continue
        score=min(w,3000)/3000 + (1 if 1.15<=ar<=2.0 else 0)
        if best is None or score>best[0]: best=(score, ii.get('thumburl'), p.get('title'))
    return (best[1],best[2]) if best else None

def save(url, path):
    req=urllib.request.Request(url, headers={'User-Agent':UA})
    raw=urllib.request.urlopen(req, timeout=60).read()
    im=Image.open(BytesIO(raw)).convert('RGB')
    # centre-crop to 16:10 then resize to 720 wide
    tw,th=16,10
    w,h=im.size
    if w/h > tw/th:
        nw=int(h*tw/th); im=im.crop(((w-nw)//2,0,(w-nw)//2+nw,h))
    else:
        nh=int(w*th/tw); im=im.crop((0,(h-nh)//2,w,(h-nh)//2+nh))
    im=im.resize((720,450), Image.LANCZOS)
    im.save(path,'JPEG',quality=74,optimize=True)

def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')[:40]

manifest={}
failed=[]
for key, rows in CFG.items():
    entry=[]
    for i,row in enumerate(rows):
        kind=row[0]; q=row[1] if len(row)>1 else ''
        name=f'{key}-{i+1:02d}.jpg'
        path=os.path.join(OUT,name)
        if kind!='p':
            entry.append(None); continue
        if os.path.exists(path) and os.path.getsize(path)>8000:
            entry.append(name); continue
        hit=None
        for attempt in range(3):
            hit=find(q)
            if hit: break
            time.sleep(20*(attempt+1))
        ok=False
        if hit:
            try:
                save(hit[0], path); ok=True
            except Exception as e:
                print('  save', e)
        if ok:
            entry.append(name)
            print(f'{key} {i+1:02d} OK  {hit[1][:60]}  <- {q}')
        else:
            entry.append(None); failed.append((key,i,q))
            print(f'{key} {i+1:02d} --  {q}')
        time.sleep(3.2)
    manifest[key]=entry

json.dump(manifest, open('/home/user/altair/tools/img_manifest.json','w'), indent=0)
json.dump(failed, open('/home/user/altair/tools/img_failed.json','w'), indent=0)
print('\nFAILED', len(failed))
for f in failed: print('  ',f)
