import json, re, random, subprocess

random.seed(20261213)
ROOT = '/home/user/altair'

def js_eval(code):
    return subprocess.run(['node', '-e', code], cwd=ROOT, capture_output=True, text=True)

def load():
    js = ('const fs=require("fs"),vm=require("vm");const ctx=vm.createContext({window:{}});'
          'fs.readdirSync("data").forEach(f=>{if(f.endsWith(".js"))vm.runInContext(fs.readFileSync("data/"+f,"utf8"),ctx);});'
          'process.stdout.write(JSON.stringify(ctx.window.DATA));')
    r = js_eval(js)
    if r.returncode != 0:
        raise SystemExit('node failed: ' + r.stderr[-500:])
    return json.loads(r.stdout)

FILEMAP = {'id-body':'1','id-animal':'2','id-food':'3','id-weather':'4','id-colour':'5',
           'id-money':'6','id-shakespeare':'7','id-proverbs':'8','id-slang':'9','id-more':'10','id-people':'11'}

def save(D):
    for k, d in D.items():
        fn = ('/home/user/altair/data/idioms-%s.js' % FILEMAP[k]) if k.startswith('id-') else ('/home/user/altair/data/%s.js' % k)
        with open(fn, 'w') as fh:
            fh.write('window.DATA = window.DATA || {};\n')
            fh.write('window.DATA[%s] = %s;\n' % (json.dumps(k), json.dumps(d, ensure_ascii=False, indent=2)))

def pairs(facts):
    out = []
    for t in facts:
        t = t.strip()
        for sep in (' — ', ' ≈ ', ' – ', ' = '):
            i = t.find(sep)
            if i >= 0:
                out.append((t[:i].strip(), t[i + len(sep):].strip()))
                break
    return out

def clean(s):
    s = re.sub(r'\s*\([^)]*\)\s*$', '', s).strip()
    return s.strip('"').strip("'").strip()

def pools(D):
    g = {'usa': set(), 'uk': set(), 'idioms': set()}
    for k, d in D.items():
        for b in d['blocks']:
            for L, R in pairs(b.get('f', [])):
                L = clean(L)
                if L and 3 <= len(L) <= 52 and L.count(' ') <= 7:
                    g[d['group']].add(L)
    return g

def make_mq(D):
    gp = pools(D)
    chapters = 0
    total_q = 0
    for key, d in D.items():
        grp = d['group']
        for b in d['blocks']:
            b.pop('mq', None)
            cands = []
            for L, R in pairs(b.get('f', [])):
                L2 = clean(L)
                R2 = R.strip().rstrip('?')
                if not L2 or len(L2) > 48 or len(R2) < 5 or len(R2) > 95:
                    continue
                if L2.count(' ') > 6:
                    continue
                pool = [o for o in gp[grp]
                        if o.lower() != L2.lower()
                        and abs(len(o) - len(L2)) <= 14
                        and abs(o.count(' ') - L2.count(' ')) <= 2]
                if len(pool) < 3:
                    continue
                wrong = random.sample(pool, 3)
                opts = [L2] + wrong
                random.shuffle(opts)
                cands.append({'q': 'Which one means: ' + R2 + '?', 'o': opts, 'a': opts.index(L2)})
            if cands:
                b['mq'] = cands[:2]
                chapters += 1
                total_q += len(b['mq'])
    return chapters, total_q

if __name__ == '__main__':
    D = load()
    ch, tq = make_mq(D)
    save(D)
    print('chapters with mini-quiz:', ch, 'questions:', tq)
    nomq = [k + ':' + str(i + 1) for k in D for i, b in enumerate(D[k]['blocks']) if not b.get('mq')]
    print('without mini-quiz:', len(nomq), nomq)
