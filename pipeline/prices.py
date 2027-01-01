"""אוסף את קובצי שקיפות המחירים של הרשתות ובונה prices.json לאפליקציה.
רשת שנכשלה לא מפילה את השאר: נשמרים המחירים האחרונים שלה עם השעה שלהם."""
import argparse, concurrent.futures as cf, datetime as dt, glob, gzip, json, os, re, shutil, statistics, sys, tempfile, zipfile, io
import xml.etree.ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
UNITS = [(r'ק.?ג|קילו|kg', 'g', 1000), (r'מיליליטר|מ.?ל\b|מל\b|ml', 'ml', 1), (r'ליטר|^ל.?$', 'ml', 1000), (r'גר|^ג.?$|gr', 'g', 1), (r"יח|מארז|unit", 'u', 1)]
NAME_SIZE = re.compile(r"(\d+(?:[.,]\d+)?)\s*(ק\"?''?ג|קילו|מ\"?''?ל|מל|ליטר|ל'|גרם|גר'?|ג'|יח'?|יחידות)")

NOT_FOOD = re.compile(r'חתול|לכלב|כלבים|שמפו|סבון|מרכך|לתינוק|גרבר|מטרנה')


def num(x):
    try:
        return float(str(x).replace(',', '.').strip())
    except (TypeError, ValueError):
        return 0.0


def unit_of(text):
    t = (text or '').strip().lower()
    for pat, kind, k in UNITS:
        if re.search(pat, t):
            return kind, k
    return None, 1


def decode(raw):
    if raw[:2] == b'\x1f\x8b':
        raw = gzip.decompress(raw)
    if raw[:2] == b'PK':
        z = zipfile.ZipFile(io.BytesIO(raw)); raw = z.read(z.namelist()[0])
    return raw


def read_items(raw):
    """מחזיר מוצרים מקובץ מחירים. הרשתות כותבות שמות שדות מעט שונים."""
    root = ET.fromstring(decode(raw))
    for node in root.iter():
        kids = {c.tag.lower(): (c.text or '').strip() for c in node}
        code = kids.get('itemcode')
        if not code:
            continue
        name = kids.get('itemname') or kids.get('itemnm') or ''
        price = num(kids.get('itemprice'))
        if not name or price <= 0:
            continue
        yield {'code': code, 'name': re.sub(r'\s+', ' ', name), 'price': price,
               'weighted': kids.get('bisweighted', kids.get('blsweighted', '0')) in ('1', 'true', 'True'),
               'qty': num(kids.get('quantity')), 'unit': kids.get('unitqty') or kids.get('unitofmeasure') or ''}


def pack(it, want):
    """גודל אריזה ביחידת הבסיס של המצרך, או 0 אם אי אפשר לדעת בוודאות."""
    if want == 'u':
        m = re.search(r"(\d+)\s*(?:יח|ביצים|בתבנית)", it['name'])
        if m:
            return int(m.group(1))
        kind, _ = unit_of(it['unit'])
        return it['qty'] if kind == 'u' and it['qty'] >= 1 else 0
    m = NAME_SIZE.search(it['name'])
    if m:
        kind, k = unit_of(m.group(2))
        if kind == want:
            return num(m.group(1)) * k
    kind, k = unit_of(it['unit'])
    return it['qty'] * k if kind == want and it['qty'] > 0 else 0


def match(catalog, items):
    """לכל מצרך: המוצר הזול ביותר ליחידת משקל, אחרי סינון שם, גודל וטווח מחיר הגיוני."""
    rules = {k: (g, re.compile(g['m']), re.compile(g['x'])) for k, g in catalog.items()}
    out = {}
    for it in items:
        if NOT_FOOD.search(it['name']):
            continue
        for k, (g, yes, no) in rules.items():
            if not yes.search(it['name']) or no.search(it['name']):
                continue
            weighted = it['weighted'] and g['unit'] == 'g'
            if g['w'] and weighted:
                size = 1000
            else:
                size = pack(it, g['unit'])
                if g['unit'] == 'u' and g['size'] == 1 and not size:
                    size = 1
                if not size:
                    continue
                lo, hi = (.25, 2.1) if g['w'] else (.45, 2.6)
                if not g['size'] * lo <= size <= g['size'] * hi:
                    continue
            per, est = it['price'] / size, g['price'] / g['size']
            if not .3 * est <= per <= 2.6 * est:
                continue
            if k not in out or per < out[k][0]:
                e = {'p': round(it['price'], 2), 's': round(size, 2), 'n': it['name'][:60], 'c': it['code']}
                if g['w'] and weighted:
                    e['w'] = 1
                out[k] = (per, e)
    return {k: v[1] for k, v in out.items()}


def merge_branches(files):
    """מחיר אמצעי לכל ברקוד בין הסניפים שנדגמו."""
    by = {}
    for raw in files:
        try:
            for it in read_items(raw):
                by.setdefault(it['code'], (it, []))[1].append(it['price'])
        except Exception as e:  # קובץ פגום לא מפיל רשת שלמה
            print('  skipped file:', type(e).__name__, e, file=sys.stderr)
    return [dict(it, price=statistics.median_low(p)) for it, p in by.values()]


def scrape(src, kind, limit):
    from il_supermarket_scarper import ScarpingTask
    d = tempfile.mkdtemp()
    try:
        t = ScarpingTask(enabled_scrapers=[src], files_types=[kind], multiprocessing=1, timeout_in_seconds=420,
                         output_configuration={'output_mode': 'disk', 'base_storage_path': d + '/f'},
                         status_configuration={'database_type': 'json', 'base_path': d + '/s'})
        t.start(limit=limit); t.join()
        fs = [f for f in glob.glob(d + '/f/**/*', recursive=True) if os.path.isfile(f)]  # חלק מהרשתות שומרות בלי סיומת
        return [open(f, 'rb').read() for f in fs]
    finally:
        shutil.rmtree(d, ignore_errors=True)


# סמלי היישובים של הלמ״ס, כפי שהרשתות מפרסמות בקובצי הסניפים
CITY = {x.rsplit(' ', 1)[1]: x.rsplit(' ', 1)[0] for x in '''ירושלים 3000,תל אביב-יפו 5000,חיפה 4000,ראשון לציון 8300,פתח תקווה 7900,אשדוד 70,נתניה 7400,באר שבע 9000,בני ברק 6100,חולון 6600,רמת גן 8600,אשקלון 7100,רחובות 8400,בת ים 6200,בית שמש 2610,כפר סבא 6900,הרצליה 6400,חדרה 6500,מודיעין-מכבים-רעות 1200,לוד 7000,רמלה 8500,רעננה 8700,הוד השרון 9700,נצרת 7300,גבעתיים 6300,קריית אתא 6800,נהרייה 9100,קריית גת 2630,ביתר עילית 3780,אום אל-פחם 2710,אילת 2600,ראש העין 2640,עפולה 7700,נס ציונה 7200,עכו 7600,אלעד 1309,רמת השרון 2650,כרמיאל 1139,טבריה 6700,קריית מוצקין 8200,טייבה 2730,שפרעם 8800,נוף הגליל 1061,קריית ביאליק 9500,קריית ים 9600,קריית אונו 2620,צפת 8000,נתיבות 246,אור יהודה 2400,דימונה 2200,סחנין 7500,יבנה 2660,באקה אל-גרבייה 6000,אופקים 31,מודיעין עילית 3797,מעלה אדומים 3616,אריאל 3570,טירת כרמל 2100,מגדל העמק 874,שדרות 1031,קריית מלאכי 1034,ערד 2560,נשר 2500,גבעת שמואל 681,יקנעם עילית 240,קריית שמונה 2800,מעלות-תרשיחא 1063,בית שאן 9200,יהוד-מונוסון 9400,באר יעקב 2530,גדרה 2550,גן יבנה 166,זכרון יעקב 9300,פרדס חנה-כרכור 7800,שוהם 1304,מבשרת ציון 1015,כפר יונה 168,חריש 1247'''.split(',')}


def city_key(t):
    return re.sub(r'[^א-ת]', '', t).replace('קריית', 'קרית').replace('נהרייה', 'נהריה').replace('תקווה', 'תקוה')


NAMES = {city_key(v): v for v in CITY.values()}
NAMES.update({'תלאביב': 'תל אביב-יפו', 'מודיעין': 'מודיעין-מכבים-רעות', 'יהוד': 'יהוד-מונוסון', 'יקנעם': 'יקנעם עילית', 'פרדסחנה': 'פרדס חנה-כרכור', 'מעלות': 'מעלות-תרשיחא', 'זיכרוןיעקב': 'זכרון יעקב'})


BY_LEN = sorted(set(NAMES.values()), key=len, reverse=True)
CITY_RE = {v: '(' + '|'.join(re.escape(x).replace('קריית', 'קרי?ית').replace('נהרייה', 'נהריי?ה').replace('תקווה', 'תקוו?ה').replace(r'\ ', '[ -]') for x in {v, v.split('-')[0].split(' עילית')[0] if v != 'אום אל-פחם' else 'אום אל[ -]?פחם'}) + ')' for v in BY_LEN}


def cities(files):
    n = {}
    for raw in files:
        try:
            for node in ET.fromstring(decode(raw)).iter():
                k = {c.tag.lower(): (c.text or '').strip() for c in node}
                if not k.get('storeid') or re.search('אינטרנט|אונליין|אתר', k.get('storename', '')) or 'online' in k.get('storename', '').lower():
                    continue
                v = k.get('city', '').strip()
                c = CITY.get(v.lstrip('0')) if v.isdigit() else NAMES.get(city_key(v), v)
                if not c:
                    nm = k.get('storename', '')
                    c = next((v2 for v2 in BY_LEN if re.search(r'(?<![א-ת])' + CITY_RE[v2] + r'(?![א-ת])', nm)), None)
                if c:
                    n[c] = n.get(c, 0) + 1
        except Exception:
            pass
    return n


def one_chain(c, items, limit, stores, raw=''):
    rows = merge_branches(scrape(c['src'], 'PRICE_FULL_FILE', limit * 3 if c['id'] == 'shufersal' else limit))
    if raw:  # רשימת המוצרים המלאה, לכיול כללי הזיהוי
        os.makedirs(raw, exist_ok=True)
        with gzip.open(f"{raw}/{c['id']}.json.gz", 'wt', encoding='utf-8') as f:
            json.dump([[r['code'], r['name'], r['price'], int(r['weighted']), r['qty'], r['unit']] for r in rows], f, ensure_ascii=False)
    print(c['id'], len(rows), 'raw products', flush=True)
    got = match(items, rows)
    if len(got) < 15:
        raise RuntimeError(f'only {len(got)} products matched')
    sf = scrape(c['src'], 'STORE_FILE', 1) if stores else []
    if raw and sf:
        open(f"{raw}/{c['id']}.stores", 'wb').write(decode(sf[0]))
    return got, cities(sf)


def main():
    a = argparse.ArgumentParser(); a.add_argument('--out', default='www/prices.json'); a.add_argument('--prev'); a.add_argument('--limit', type=int, default=6)
    a.add_argument('--raw', default=''); a.add_argument('--jobs', type=int, default=6); a.add_argument('--only', default=''); a.add_argument('--stores', action='store_true'); o = a.parse_args()
    cat = json.load(open(HERE + '/catalog.json', encoding='utf-8'))
    try:
        res = json.load(open(o.prev or o.out, encoding='utf-8'))
    except Exception:
        res = {}
    res.setdefault('chains', {}); res.setdefault('branches', {})
    ok = 0
    now = dt.datetime.now(dt.timezone.utc); weekly = now.weekday() == 5 and now.hour == 2  # רשימת הסניפים מתרעננת פעם בשבוע
    todo = [c for c in cat['chains'] if not o.only or c['id'] in o.only.split(',')]
    with cf.ProcessPoolExecutor(o.jobs) as ex:
        jobs = {ex.submit(one_chain, c, cat['items'], o.limit, o.stores or weekly or not res['branches'].get(c['id']), o.raw): c for c in todo}
        for j in cf.as_completed(jobs):
            cid = jobs[j]['id']
            try:
                got, br = j.result()
                res['chains'][cid] = {'updated': dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'), 'items': got}
                if br:
                    res['branches'][cid] = br; print(cid, sum(br.values()), 'stores in', len(br), 'cities')
                ok += 1; print(cid, len(got), 'products')
            except Exception as e:
                print(cid, 'FAILED, keeping last prices:', e, file=sys.stderr)
    # מחיר ישן משבוע לא מוצג כמחיר חי
    lim = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=7)
    res['chains'] = {k: v for k, v in res['chains'].items() if dt.datetime.fromisoformat(v['updated']) > lim}
    res['updated'] = dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')
    os.makedirs(os.path.dirname(o.out) or '.', exist_ok=True)
    tmp = o.out + '.tmp'; json.dump(res, open(tmp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); os.replace(tmp, o.out)
    print('updated', ok, 'of', len(cat['chains'])); return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
