# Life's patterns for the app's square rules, from outside: Catagolue's census (apgsearch's objects found in random soups,
# https://catagolue.hatsya.com) for the ships, oscillators and still lifes, and Golly's pattern folders for the guns,
# methuselahs and replicators; the small ones only (40 cells, a 20 × 20 box at most; Golly's 60 and 40). Each a candidate, checked in the app before it joins
# LIFE_PATTERNS (see checkPatterns in tools/check.js).
#   python3 tools/catagolue.py [rule …]   (the app's square rules by default; out: _To delete/catagolue-candidates.json)
import json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GOLLY = '/Applications/golly-5.0-mac/Patterns'
RULES = ['B3/S23', 'B2/S345/C4', 'B2/S/C3', 'B2/S2/C25', 'B36/S23', 'B1357/S1357', 'B3/S12345', 'B3/S1234', 'B3678/S34678',
         'B2/S', 'B3/S2-i34q', 'B2i34c/S2-i3', 'B2-a/S12', 'B346/S01458', 'B347/S2/C3', 'B3478/S2/C3']  # (Life's rules on squares)
SHIP_CELLS, SHIP_BOX, SHIPS_A_RULE = 40, 20, 6
GOLLY_CELLS, GOLLY_BOX = 60, 40

# a rule as Catagolue names it: b3s23, g4b2s345 (Generations: its states first)
def census_name(rule):
    b, s, *c = rule.split('/')
    return (f'g{c[0][1:]}' if c else '') + (b + s).lower()

# an apgcode's cells (x, y, state): its layers in extended Wechsler, strips of 5 rows, a character a column of 5 bits (0-9a-v),
# w x y? runs of zero columns, z the next strip; a Generations' (states: its C) the live cells', then its dying states' from the
# oldest (C − 1) to the youngest (2: found by Star Wars' ships, flying from gen 0 only so)
def decode(code, states=2):
    cells = []
    for k, layer in enumerate(code.split('_')[1:]):
        state = 1 if k == 0 else states - k
        x = y = 0
        i = 0
        while i < len(layer):
            ch = layer[i]
            if ch == 'z':
                x, y = 0, y + 5
            elif ch == 'w':
                x += 2
            elif ch == 'x':
                x += 3
            elif ch == 'y':
                i += 1
                x += 4 + int(layer[i], 36)
            else:
                v = int(ch, 32)
                cells += [(x, y + b, state) for b in range(5) if v >> b & 1]
                x += 1
            i += 1
    return cells

# cells as the app's RLE: A alive, B C… its dying states, rows from the box's top left
def rle(cells):
    x0, y0 = min(c[0] for c in cells), min(c[1] for c in cells)
    at = {(x - x0, y - y0): s for x, y, s in cells}
    w, h = max(x for x, _ in at) + 1, max(y for _, y in at) + 1
    rows = []
    for y in range(h):
        row = ''.join(chr(64 + at[(x, y)]) if (x, y) in at else '.' for x in range(w)).rstrip('.')
        rows.append(re.sub(r'(.)\1+', lambda m: f'{len(m[0])}{m[1]}', row))
    return re.sub(r'(\$+)$', '', re.sub(r'(\$\$+)', lambda m: f'{len(m[0])}$', '$'.join(rows))) + '!'

def box(cells):
    return max(max(c[0] for c in cells) - min(c[0] for c in cells), max(c[1] for c in cells) - min(c[1] for c in cells)) + 1

# a rule's census objects of a class (xq: its spaceships; xp: its oscillators; xs: its still lifes), the most found first, the
# small ones only
KIND_OF_CLASS = {'xq': 'Spaceship', 'xp': 'Oscillator', 'xs': 'Still_life'}
def census_objects(rule, cls):
    try:
        text = urllib.request.urlopen(f'https://catagolue.hatsya.com/textcensus/{census_name(rule)}/C1', timeout=60).read().decode()
    except OSError:
        return []
    found = []
    for line in text.splitlines()[1:]:
        code, count = [p.strip('"') for p in line.split(',')]
        cells = decode(code, int(rule.split('/C')[1]) if '/C' in rule else 2) if code.startswith(cls) else None
        if cells and len(cells) <= SHIP_CELLS and box(cells) <= SHIP_BOX:
            found.append((int(count), code, cells))
    found.sort(key=lambda f: -f[0])
    return [{'rule': rule, 'kind': KIND_OF_CLASS[cls], 'period': 1 if cls == 'xs' else int(code[2:code.index('_')]), 'name': object_name(rule, code),
             'source': f'Catagolue {code} (found {count:,} times)', 'cells': len(cells), 'rle': rle(cells)}
            for count, code, cells in found[:SHIPS_A_RULE]]

# an object's name on its Catagolue page (its title: "[HighLife] bomber (xq48_…)", a LifeWiki link round it), else ''
def object_name(rule, code):
    try:
        page = urllib.request.urlopen(f'https://catagolue.hatsya.com/object/{code}/{census_name(rule)}', timeout=60).read().decode()
    except OSError:
        return ''
    title = re.search(r'<h2 style="overflow-wrap:break-word">(.*?)</h2>', page, re.S)
    name = re.sub(r'<[^>]+>', '', title[1]).strip() if title else ''
    name = re.sub(r'^\[[^\]]*\]\s*', '', re.sub(r'\s*\([^()]*\)$', '', name))
    return '' if name == code else name[:1].upper() + name[1:]

# a Golly file's rule, as the app writes it (B3/S23; Generations 345/2/4 as B2/S345/C4), and its cells
def golly_file(path):
    text = open(path, encoding='utf-8', errors='replace').read()
    head = re.search(r'^x\s*=\s*\d+\s*,\s*y\s*=\s*\d+\s*(?:,\s*rule\s*=\s*([^\s]+))?', text, re.M)
    if not head:
        return None
    rule = (head[1] or 'B3/S23').split(':')[0]
    m = re.fullmatch(r'(\d*)/(\d*)/(\d+)', rule)
    if m:
        rule = f'B{m[2]}/S{m[1]}/C{m[3]}'
    elif re.fullmatch(r'\d*/\d*', rule):
        s, b = rule.split('/')
        rule = f'B{b}/S{s}'
    rule = rule.replace('b', 'B').replace('s', 'S') if re.fullmatch(r'[bB][^/]*/[sS][^/]*(/[cC]?\d+)?', rule) else rule
    body = text[head.end():]
    cells, x, y, n = [], 0, 0, ''
    for ch in re.sub(r'#.*', '', body):
        if ch.isdigit():
            n += ch
            continue
        k = int(n or 1)
        n = ''
        if ch in 'b.':
            x += k
        elif ch == '$':
            x, y = 0, y + k
        elif ch == '!':
            break
        elif ch == 'o' or ch.isalpha():
            state = 1 if ch == 'o' else ord(ch) - 64
            cells += [(x + i, y, state) for i in range(k)]
            x += k
    return rule, cells

KINDS = [('Gun', r'gun'), ('Replicator', r'replicat'), ('Methuselah', r'methuselah|/Methuselahs/'),
         ('Spaceship', r'ship|glider|/Spaceships/'), ('Puffer', r'puffer|/Puffers/'), ('Infinite_growth', r'seed|grow|/Breeders/')]  # (LifeWiki's titles, as LIFE_PATTERNS' types)

def golly(rules):
    out = []
    for folder, _, files in os.walk(GOLLY):
        for f in files:
            if not f.endswith('.rle'):
                continue
            path = os.path.join(folder, f)
            got = golly_file(path)
            if not got:
                continue
            rule, cells = got
            if rule not in rules or not cells or len(cells) > GOLLY_CELLS or box(cells) > GOLLY_BOX:
                continue
            where = path[len(GOLLY):] + ' ' + f.lower()
            kind = next((k for k, pat in KINDS if re.search(pat, where, re.I)), None)
            if kind:
                out.append({'rule': rule, 'kind': kind, 'source': f'Golly {path[len(GOLLY) + 1:]}', 'cells': len(cells),
                            'rle': rle(cells)})
    return out

rules = sys.argv[1:] or RULES
candidates = [c for r in rules for cls in KIND_OF_CLASS for c in census_objects(r, cls)] + golly(set(rules))
out = os.path.join(ROOT, '_To delete', 'catagolue-candidates.json')
json.dump(candidates, open(out, 'w'), indent=1)
for r in rules:
    mine = [c for c in candidates if c['rule'] == r]
    print(f'{r:16} ' + (', '.join(f"{c['kind']}{c.get('period', '')} ({c['cells']})" for c in mine) or 'none'))
print(len(candidates), 'candidates:', out)
