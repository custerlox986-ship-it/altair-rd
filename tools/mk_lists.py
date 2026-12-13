"""Turn idiom 'Key facts' into key — value list items, mark those chapters as list-mode."""
import json, re, sys

def split_item(t):
    t = t.strip()
    i = t.find(' — ')
    if i < 0: return None
    L, R = t[:i].strip(), t[i+3:].strip()
    if not L or not R: return None
    for ch in ['(', '/', ':']:
        if ch in L: return None
    if len(L) > 46 or len(R) < 6 or len(R) > 95: return None
    if L.endswith('.') or L[0].islower() and ' ' not in L: return None
    return [L, R]

def apply(data):
    n_list = 0
    for key, d in data.items():
        if not key.startswith('id-'): continue
        for b in d['blocks']:
            items = [split_item(f) for f in b['f']]
            good = [x for x in items if x]
            # list mode when most facts parse as key — value
            if len(good) >= max(4, int(len(items) * 0.6)):
                b['list'] = True
                out = []
                for it in items:
                    out.append((it[0] + ' — ' + it[1]) if it else None)
                # keep unparsable ones too (as plain lines)
                b['f'] = [it[0] + ' — ' + it[1] if it else b['f'][i] for i, it in enumerate(items)]
                n_list += 1
            else:
                b.pop('list', None)
    return n_list

if __name__ == '__main__':
    print('module ok')
