#!/usr/bin/env python3
"""Assemble v8 topics from the pack JSON files into data/*.js and tools/v8/v8_topics.json."""
import json, glob, os, sys

V8 = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(V8, '..', '..', 'data')

# ---- collect blocks by topic key, in file order (a, b, c...), keeping block order inside each file
blockpacks = {}
quizzes = {}
for f in sorted(glob.glob(os.path.join(V8, '*_*.json'))):
    name = os.path.basename(f)
    if name.startswith('quizzes') or name in ('v8_topics.json', 'imgq_overrides.json'):
        continue
    d = json.load(open(f, encoding='utf-8'))
    key = d['key']
    ent = blockpacks.setdefault(key, {'meta': None, 'blocks': []})
    if 'blocks' in d:
        ent['blocks'].extend(d['blocks'])
    for m in ('group', 'order', 'title', 'icon', 'desc', 'intro'):
        if m in d:
            if ent['meta'] is None:
                ent['meta'] = {}
            ent['meta'][m] = d[m]

for f in sorted(glob.glob(os.path.join(V8, 'quizzes*.json'))):
    q = json.load(open(f, encoding='utf-8'))
    for k, v in q.items():
        quizzes.setdefault(k, []).extend(v)

topics = {}
for key, ent in blockpacks.items():
    m = ent['meta']
    topics[key] = {
        'group': m['group'], 'order': m['order'], 'title': m['title'], 'icon': m['icon'],
        'desc': m['desc'], 'intro': m['intro'], 'blocks': ent['blocks'],
        'quiz': quizzes.get(key, []),
    }

# sanity
for k, t in topics.items():
    n = len(t['blocks'])
    assert n >= 4, (k, n)
    for i, b in enumerate(t['blocks']):
        assert b.get('h') and b.get('p') and b.get('d') and b.get('ex') and b.get('f'), (k, i)
        assert b.get('imgq'), (k, i)
        assert len(b.get('mq', [])) >= 2, (k, i)
        # answers must be 0..3 and options 4 distinct in mq
        for m in b['mq']:
            assert len(m['o']) == 4 and len(set(m['o'])) == 4, (k, i, m['q'])
            assert m['a'] in (0, 1, 2, 3)
    assert len(t['quiz']) >= 30, (k, len(t['quiz']))
    for x in t['quiz']:
        assert len(x['o']) == 4 and len(set(x['o'])) == 4, (k, x['q'])
        assert x['a'] in (0, 1, 2, 3)
        assert x.get('why')
    print(k, t['group'], t['order'], n, 'blocks,', sum(len(b['mq']) for b in t['blocks']), 'mq,', len(t['quiz']), 'quiz')

# merge with the img manifest to add img fields
man = json.load(open(os.path.join(V8, '..', 'img_manifest.json'), encoding='utf-8'))
for k, t in topics.items():
    row = man.get(k)
    if row is None:
        row = [f'{k}-{i+1:02d}.jpg' for i in range(len(t['blocks']))]
        man[k] = row
    for i, b in enumerate(t['blocks']):
        b['img'] = row[i] if i < len(row) else f'{k}-{i+1:02d}.jpg'

# apply imgq overrides (refined search queries after probing Wikimedia)
ovp = os.path.join(V8, 'imgq_overrides.json')
if os.path.exists(ovp):
    ov = json.load(open(ovp, encoding='utf-8'))
    for k, t in topics.items():
        for i, b in enumerate(t['blocks']):
            key = f'{k}-{i+1:02d}'
            if key in ov:
                b['imgq'] = ov[key]

json.dump(topics, open(os.path.join(V8, 'v8_topics.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(man, open(os.path.join(V8, '..', 'img_manifest.json'), 'w', encoding='utf-8'), indent=0)

# write data files in the v7 format: window.DATA = window.DATA || {}; window.DATA["key"] = {...};
for k, t in topics.items():
    out = 'window.DATA = window.DATA || {};\nwindow.DATA[' + json.dumps(k) + '] = ' + json.dumps(t, ensure_ascii=False, indent=1) + ';\n'
    open(os.path.join(DATA, k + '.js'), 'w', encoding='utf-8').write(out)
    print('wrote data/' + k + '.js')
print('TOTAL topics', len(topics), 'blocks', sum(len(t['blocks']) for t in topics.values()),
      'mq', sum(len(b.get('mq', [])) for t in topics.values() for b in t['blocks']),
      'quiz', sum(len(t['quiz']) for t in topics.values()))
