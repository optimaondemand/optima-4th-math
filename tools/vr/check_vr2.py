#!/usr/bin/env python3
"""Rules check for one G4 MATH VR v2 week (the Commission / Sketchbook Day, Parts 2 to 7). Must print 0 FAIL.
  python3 check_vr2.py weeks/17/week.json out/G4-Math-Week-17-VR.html
Optional: LESSON_TXT=<dir of lesson text files> also checks the standards against the lesson page.
"""
import csv, glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import calc_vr
from build_vr2 import UI, ui_post as UIPOST, COPY_LABEL

KIT = os.path.dirname(os.path.abspath(__file__))
fails, warns, info = [], [], []
F = fails.append
Wn = warns.append

wp, page_path = sys.argv[1], sys.argv[2]
W = json.load(open(wp, encoding='utf-8'))
P = W['sketchbook']
G = P['game']

# Porter, 2 Dec 2026: pacing-g4.json lists 5 lessons in Unit 6 and 3 in Unit 9; the repo has 6 in each.
# Follow the pacing TITLES: week 11's "4.06.05 Fractions and Division" is repo page 4.06.06,
# week 16's "4.09.02 Drawing Line Graphs" is repo page 4.09.06.
BY_TITLE = {'4.06.05': '4.06.06', '4.09.02': '4.09.06'}

# ---------------- the app's asset list: exact names only
rows = list(csv.reader(open(os.path.join(KIT, 'vr-assets.csv'), encoding='utf-8-sig')))[1:]
maps = {r[0] for r in rows if r[1] == 'Location'}
objs = {r[0] for r in rows if r[1] == 'IFX Object'}
if W['map'] not in maps: F('map not in vr-assets.csv (exact name): ' + W['map'])
if W['mapWord'].lower() not in W['map'].lower(): F('mapWord must be part of the map name')
others = [m for m in maps if W['mapWord'].lower() in m.lower()]
if len(others) > 1: Wn('mapWord "%s" matches %d maps (headset check): %s' % (W['mapWord'], len(others), ', '.join(sorted(others))))

# ---------------- week and lesson
pace = json.load(open(os.path.join(KIT, 'pacing-g4.json'), encoding='utf-8'))
wk = str(W['week'])
if wk == '20': F('week 20 is the v1 pilot; do not rebuild it with v2')
days = pace['weeks'].get(wk, [])
teach = [c for c in days if not re.search(r'\.(CC|SA)$', c)]
want = BY_TITLE.get(teach[-1], teach[-1]) if teach else '?'
if W['lesson'] != want: F('VR goes on the last teaching lesson of week %s (%s), not %s' % (wk, want, W['lesson']))
if not re.match(r'^%s VR · ' % re.escape(W['lesson']), W['canvasName']): F('canvasName must look like "<lesson> VR · <Title>"')
if W.get('scope') != 'lesson': F('scope must be lesson (each VR reviews just that day\'s lesson)')
if W['vr'].get('allowVideo') is not False: F('"allowVideo" must be in week.json and set to false')
for code in W.get('standards', []):
    if not re.match(r'^MA\.[345]\.[A-Z]+\.\d+\.\d+$', code): F('standard code looks wrong: ' + code)
if not W.get('standards'): F('no standards listed')
if not any(c in ' '.join(W['details']) for c in W.get('standards', [])): F('details must show the standards')
lt = os.environ.get('LESSON_TXT')
if lt:
    f = glob.glob(os.path.join(lt, 'math-lesson-4-%s-%s-*.txt' % tuple(W['lesson'].split('.')[1:])))
    if f:
        cited = set(re.findall(r"'(MA\.[^']+)'", open(f[0]).readline()))
        if set(W['standards']) != cited: F('standards %s are not the codes the lesson cites %s' % (W['standards'], sorted(cited)))
    else:
        Wn('lesson text not found for the standards check')

# ---------------- models
models = [m for g in W['vr']['groups'] for m in g['models']]
extra = W['vr'].get('extra')
allm = models + ([extra['model']] if extra else [])
# Porter, 3 Dec 2026: the build is a model, not a number sentence. More objects are fine; numerals and signs are a label at most.
NUMSIGN = ('Number ', 'Plus Sign', 'Minus Sign', 'Equal Sign', 'Multiplication Sign', 'Divide Sign', 'Divide Bar', 'Greater Than',
           'Less Than', 'Approximate', 'Degrees', 'Dollar Sign')
if not 2 <= len(W['vr']['groups']) <= 3: F('2 or 3 model groups (has %d)' % len(W['vr']['groups']))
if not 3 <= len(models) <= 8: F('3 to 8 different models (has %d)' % len(models))
label = sum(m['count'] for m in models if m['name'].startswith(NUMSIGN) and not m['name'].startswith('Number Line'))
if label > 3: F('numerals and signs are a label only: 3 pieces at most (has %d)' % label)
pieces = sum(m['count'] for m in models)
if pieces > 24: F('24 pieces or fewer (has %d)' % pieces)
elif pieces > 20: Wn('%d pieces: check the photo fits and the build stays near 15 minutes' % pieces)
for m in allm:
    if m['name'] not in objs: F('model not in vr-assets.csv (exact): ' + m['name'])
    if not m.get('word') or m['word'].lower() not in m['name'].lower(): F('search word "%s" is not part of "%s"' % (m.get('word'), m['name']))
    if re.search(r'[–—,]', m.get('word', '')): F('search word needs a dash or a comma to type: ' + m['word'])
    if not isinstance(m.get('count'), int) or m['count'] < 1: F('model without a whole-number count: ' + m['name'])
    hits = [o for o in objs if m['word'].lower() in o.lower()]
    if len(hits) > 4: Wn('search word "%s" finds %d models (headset check): %s' % (m['word'], len(hits), ', '.join(sorted(hits)[:10])))
if len({m['name'] for m in models}) != len(models): F('a model is listed twice')

# ---------------- VR path text
vr = W['vr']
if not vr['today'].startswith('Today you will'): F('VR path must open with "Today you will…"')
if len(re.findall(r'[.!?](\s|$)', re.sub(r'<[^>]+>', '', vr['today']))) != 1: F('"Today you will…" must be ONE sentence')
if 'photo' not in vr['today']: F('"Today you will…" must say what the photo shows')
if not isinstance(vr['doneWhen'], list) or not all(re.search(r'\d', x) for x in vr['doneWhen']): F('Done when: a list of short items, each with a number a child can count')
VERBS = ('Build', 'Make', 'Put', 'Show', 'Lay', 'Learn', 'Start', 'Take', 'Leave', 'Add', 'Set', 'Split', 'Line', 'Fill', 'Pay', 'Mark',
         'Count', 'Find', 'Place', 'Fold', 'Share', 'Write', 'Draw', 'Turn', 'Measure', 'Check', 'Cross', 'Plot', 'Break', 'Group', 'Round',
         'Join', 'Label', 'Match', 'Cover', 'Pack', 'Pay', 'Mirror',
         'Trade', 'Park', 'Load', 'Aim', 'Step', 'Pour', 'Cut', 'Bring', 'Lay')
for b in vr['build']:
    if not b['title'].startswith(VERBS): F('step title must say the goal with a verb: ' + b['title'])
    for l in b['lines']:
        t = re.sub(r'<[^>]+>', '', l)
        if len(re.findall(r'[.!?](\s|$)', t)) > 1: F('one action per line: ' + t)
if extra:
    for l in extra['lines']:
        if len(re.findall(r'[.!?](\s|$)', re.sub(r'<[^>]+>', '', l))) > 1: F('one action per line (extra): ' + l)

# ---------------- game: keys computed by code, 4 choices, reasons
try:
    cards = calc_vr.build_cards(G)
except Exception as e:
    F('game keys: %s' % e); cards = []
for c in cards:
    if 'choices' in c and len(c['choices']) != 4: F('card "%s" needs 4 choices (has %d)' % (c['q'], len(c['choices'])))
    if 'reasons' in c and len(c['reasons']) != 3: F('sort card "%s" needs 3 reasons' % c['q'])
    if 'items' in c and not 3 <= len(c['items']) <= 5: F('order card needs 3 to 5 items')
if G['type'] not in ('sort', 'order', 'flip', 'odd'): F('game type must be sort, order, flip or odd (Deck is in every week\'s lessons)')
if G['type'] in W.get('lessonMechanics', []): F('game type %s is already in this week\'s lessons' % G['type'])
if any(k in json.dumps(G) for k in ('"answer"', '"key"', '"correct"')): F('week.json must not hold a typed answer key')
if len(cards) < 5: F('the game needs 5 cards or more (has %d)' % len(cards))

# ---------------- built page
s = open(page_path, encoding='utf-8').read()
m = re.search(r'<script>window\.VR=(.*?);</script>', s, re.S)
cfg = json.loads(m.group(1).replace('<\\/', '</'))
if cfg['game']['cards'] != cards: F('answer keys in the page do not match the keys recomputed now')
if cfg['models'] != [x['name'] for x in allm]: F('Sketchbook notes must cover every model, the extra one too')
for k, need in (('vr-today', 'Today you will'), ('vr-turnin', 'Turn in:'), ('vr-donewhen', 'Done when:')):
    if not re.search(r'id="%s"[^>]*>.*?%s' % (k, re.escape(need)), s, re.S): F('missing %s line' % need)
a = s.find('<section class="vr-pane on"'); b = s.find('<section class="vr-pane" id="vr-post"'); e = s.find('</main>')
if not (0 < a < b < e): F('page structure')
if not (s.find('id="vr-today"') < s.find('id="vr-turnin"') < s.find('id="vr-donewhen"') < s.find('class="vr-step"')): F('Today you will, then Turn in and Done when, must come before step 1')
if '<details class="vr-help" id="vr-help">' not in s or '<details class="vr-help" id="vr-help" open' in s: F('help drawer must be closed by default')
for bad in ('vr-canvas-help-04-upload', 'vr-canvas-help-09-placed', 'Library</b>, then <b>Files'):
    if bad in s: F('help step that places a file or picture in the scene: ' + bad)
if 'id="pc-copy"' not in s or COPY_LABEL not in s: F('Copy button "%s" missing' % COPY_LABEL)
if 'ONE photo' not in s[a:b]: F('Turn in must say ONE photo')
if 'video' in re.sub(r'(?s)<details class="vr-help".*?</details>', '', s[a:b]).lower(): F('video is off: no video line on the VR path')
for w in ('Start Assignment', 'Text Entry', 'Submit Assignment'):
    if w not in s[b:e]: F('Sketchbook steps must name ' + w)

# ---------------- text
def strip_html(x):
    x = re.sub(r'(?s)<style.*?</style>|<script.*?</script>|<svg.*?</svg>', ' ', x)
    x = re.sub(r'<(br|/p|/li|/div|/h\d|/tr|/td|/label|/summary|/button|/option|/small|/span|/b)[^>]*>', '\n', x)
    return html.unescape(re.sub(r'<[^>]+>', ' ', x))
WORD = r"\$?\d+(?:[.,:/]\d+)*¢?|[A-Za-z]\.[A-Za-z]\.|[A-Za-z’']+"
def wc(x): return len(re.findall(WORD, x))
def uniq_wc(texts):
    seen, n = set(), 0
    for t in texts:
        for line in re.split(r'\n+', t):
            line = re.sub(r'\s+', ' ', line).strip()
            if line and line not in seen:
                seen.add(line); n += wc(line)
    return n
game_strings = []
for c in cards:
    for k in ('q', 'hint', 'sum'):
        if c[k] not in game_strings: game_strings.append(c[k])
    for k in ('choices', 'bins', 'reasons', 'items'):
        game_strings += [x for x in c.get(k, []) if x not in game_strings]
if G['type'] == 'flip': game_strings += [G['flipQ']] + [p['a'] for p in G['pairs']] + [p['b'] for p in G['pairs']]
ui_post = UIPOST(G['type'])
top_html = s[s.find('<div class="page-wrap">'):a]
top_html = re.sub(r'(?s)<div class="wl-details".*?</div></div>', '', top_html)
vr_html = re.sub(r'(?s)<details class="vr-help".*?</details>', '', s[a:b])
post_html = s[b:e]
# text behind a closed button (starters) counts like the closed help drawer: not in the reading load
post_load_html = re.sub(r'(?s)<div class="pc-starters"[^>]*hidden>.*?</div>', '', post_html)
top_t, vr_t, post_t = strip_html(top_html), strip_html(vr_html), strip_html(post_html)
load_vr = uniq_wc([top_t, vr_t, UI['of'] + ' ' + UI['stepsDone']])
load_post = uniq_wc([top_t, strip_html(post_load_html)] + game_strings + ui_post)
info.append('reading load: Commission %d words, Sketchbook Day %d words (top %d)' % (load_vr, load_post, uniq_wc([top_t])))
for name, n in (('Commission in VR', load_vr), ('Sketchbook Day', load_post)):
    if n > 650: F('%s reading load %d words (fail above 650)' % (name, n))
    elif n > 500: Wn('%s reading load %d words (aim 500 or less)' % (name, n))

help_t = strip_html(re.search(r'(?s)<details class="vr-help".*?</details>', s).group(0))
all_text = '\n'.join([top_t, vr_t, post_t, help_t] + game_strings + list(UI.values()))
no_models = all_text
for mm in sorted((objs & {x['name'] for x in allm}) | {x['word'] for x in allm}, key=len, reverse=True): no_models = no_models.replace(mm, '')
if re.search(r'[—–]|\s-\s|\w-\s', no_models): F('dash in student text: ' + re.search(r'.{0,30}([—–]|\s-\s|\w-\s).{0,30}', no_models).group(0))
BANNED = [r'\bbet\b', r'\bwager', r'\bbadge', r'\bkeeper', r'go back to', r'\bpatch', r'piece of cake', r'hang in there', r'break a leg',
          r'on the ball', r'hit the books', r'in a nutshell', r'easy as pie', r'a breeze', r'ballpark', r'on the same page', r'in the bag',
          r'the hang of', r'right off the bat', r'a piece of', r'nail it', r'nailed it', r'\bspot on\b', r'give it a shot']
for bpat in BANNED:
    if re.search(bpat, no_models, re.I): F('banned word in student text: ' + bpat)
for brit in ('colour', 'centre', 'metre', 'litre', 'practise', 'favourite', 'grey', 'organise', 'neighbour', 'realise', 'recognise', 'behaviour', 'cheque', 'storey'):
    if re.search(r'\b%s' % brit, no_models, re.I): F('British spelling: ' + brit)
post_all = post_t + '\n' + '\n'.join(game_strings) + '\n' + '\n'.join(ui_post)
for bad in ('video', 'pdf', 'download', 'record', 'timer'):
    if re.search(r'\b%s' % bad, post_all, re.I): F('Sketchbook Day mentions "%s"' % bad)

# IP / CC / SA problems never appear (bannedNumbers is written by tools from the unit's IP, CC and SA)
page_and_game = '\n'.join([top_t, vr_t, post_t] + game_strings)
for bn in W.get('bannedNumbers', []):
    if re.search(r'(?<![\d.,/])%s(?![\d,/]|\.\d)' % re.escape(bn), page_and_game): F('IP/CC/SA number on the page: ' + bn)

# sentences: none over 20 words; average 14 or fewer; paragraphs of 3 sentences at most
sents = []
paras = []
for blk in re.split(r'\n+', '\n'.join([top_t, vr_t, post_t, help_t] + game_strings)):
    blk = blk.strip()
    if not blk: continue
    blk2 = re.sub(r'\b([ap])\.m\.', r'\1m', blk)
    ss = [x for x in re.split(r'(?<=[.!?])\s+', blk2) if wc(x)]
    paras.append((len([x for x in ss if re.search(r'[.!?]$', x.strip())]), blk))
    for x in ss:
        sents.append((wc(x), x.strip()))
for x in [x for n, x in sents if n > 20]: F('sentence over 20 words: ' + x[:90])
for n, p in paras:
    if n > 3: F('paragraph over 3 sentences: ' + p[:80])
prose = [n for n, x in sents if re.search(r'[.!?]$', x) and n >= 3]
avg = sum(prose) / max(1, len(prose))
info.append('sentences: %d, average %.1f words, longest %d' % (len(prose), avg, max([n for n, _ in sents] or [0])))
if avg > 14: F('average sentence %.1f words (14 or fewer)' % avg)

print('week %s · %s · %s · %d kinds, %d pieces · game %s (%d cards)' % (W['week'], W['lesson'], W['map'], len(models), pieces, G['type'], len(cards)))
for x in info: print('info:', x)
for x in warns: print('warn:', x)
for x in fails: print('FAIL:', x)
print('%d FAIL, %d warn' % (len(fails), len(warns)))
sys.exit(1 if fails else 0)
