"""Attach images, list-mode, and mini-quizzes to every chapter. Idempotent."""
import json, re, random, sys
random.seed(20261213)

DATA_PATH = '/home/user/altair/data/_all.json'
MANIFEST  = '/home/user/altair/tools/img_manifest.json'

def load():
    import subprocess
    js = ('const fs=require("fs"),vm=require("vm");const ctx=vm.createContext({window:{}});'
          'fs.readdirSync("data").forEach(f=>vm.runInContext(fs.readFileSync("data/"+f,"utf8"),ctx));'
          'process.stdout.write(JSON.stringify(ctx.window.DATA));')
    out = subprocess.run(['node','-e',js], cwd='/home/user/altair', capture_output=True, text=True).stdout
    return json.loads(out)

def save(D):
    js = ('const fs=require("fs");const D=JSON.parse(fs.readFileSync("data/_all.json","utf8"));'
          'for(const k of Object.keys(D)){'
          ' const fn = k.startsWith("id-") ? ("data/idioms-"+FILEMAP[k]+".js") : ("data/"+k+".js");'
          ' fs.writeFileSync(fn, "window.DATA = window.DATA || {};\\nwindow.DATA[" + JSON.stringify(k) + "] = " + JSON.stringify(D[k],null,2) + ";\\n");'
          '}')
    json.dump(D, open(DATA_PATH,'w'), ensure_ascii=False)

FILEMAP = {'id-body':'1','id-animal':'2','id-food':'3','id-weather':'4','id-colour':'5',
           'id-money':'6','id-shakespeare':'7','id-proverbs':'8','id-slang':'9','id-more':'10','id-people':'11'}

def pairs(facts):
    out=[]
    for t in facts:
        t=t.strip()
        for sep in (' — ',' ≈ ',' – ',' = '):
            i=t.find(sep)
            if i>=0:
                out.append((t[:i].strip(), t[i+len(sep):].strip())); break
    return out

def known_globs(D):
    g=set()
    for d in D.values():
        for b in d['blocks']:
            for L,R in pairs(b.get('f',[])):
                L=re.sub(r'\s*\([^)]*\)$','',L).strip()
                if L and len(L)<=52 and L.count(' ')<=7: g.add(L.lower())
    return g

def make_mq(D):
    globs=known_globs(D)
    n=0
    for key,d in D.items():
        others={kk:vv for kk,vv in D.items() if kk!=key}
        for b in d['blocks']:
            if b.get('mq'):  # idempotent
                continue
            cands=[]
            for L,R in pairs(b.get('f',[])):
                L2=re.sub(r'\s*\([^)]*\)$','',L).strip()
                if not L2 or len(L2)>46 or len(R)<5 or len(R)>90: continue
                if L2.count(' ')>6: continue
                # distractor globs from other topics
                pool=sorted(o for o in globs if o!=L2.lower() and abs(len(o)-len(L2))<12)
                if len(pool)<3: continue
                wrong=random.sample(pool,3)
                opts=[L2]+wrong
                random.shuffle(opts)
                cands.append({'q':'Which one means: '+R+'?','o':opts,'a':opts.index(L2)})
            if len(cands)<1: continue
            b['mq']=cands[:2]
            n+=1
    return n

def main():
    D=load()
    man=json.load(open(MANIFEST))
    added=0
    for key,v in man.items():
        for i,f in enumerate(v):
            b=D[key]['blocks'][i]
            if f: b['img']=f; added+=1
    # idiom chapters -> list mode
    for key,d in D.items():
        if not key.startswith('id-'): continue
        for b in d['blocks']:
            b['list']=True
    nm=make_mq(D)
    print('images',added,'mini-quiz chapters',nm)
    json.dump(D, open(DATA_PATH,'w'), ensure_ascii=False)
    # write back
    for k,d in D.items():
        fn = '/home/user/altair/data/idioms-%s.js'%FILEMAP[k] if k.startswith('id-') else '/home/user/altair/data/%s.js'%k
        with open(fn,'w') as fh:
            fh.write('window.DATA = window.DATA || {};\n')
            fh.write('window.DATA[%s] = %s;\n' % (json.dumps(k), json.dumps(d, ensure_ascii=False, indent=2)))
    print('written', len(D))
main()
