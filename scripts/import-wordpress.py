"""One-off import of the WordPress blog into Astro content.

Usage: python3 -I scripts/import-wordpress.py /path/to/backup-cutmyutilitybills
Reads db/wp_*.sql (mysqldump) and files/wp-content/uploads from the backup repo,
writes src/content/blog/*.md and copies every image the posts use into public/.
"""
import html, json, os, re, shutil, sys

BACKUP = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://cutmyutilitybills.com'


def parse_values(s, i):
    vals = []; i += 1
    while True:
        if s[i] == "'":
            i += 1; buf = []
            while True:
                c = s[i]
                if c == '\\':
                    n = s[i + 1]; buf.append({'n': '\n', 'r': '\r', 't': '\t', '0': '\0'}.get(n, n)); i += 2
                elif c == "'":
                    i += 1; break
                else:
                    buf.append(c); i += 1
            vals.append(''.join(buf))
        else:
            j = i
            while s[i] not in ',)': i += 1
            v = s[j:i].strip(); vals.append(None if v == 'NULL' else v)
        if s[i] == ',': i += 1; continue
        if s[i] == ')': return vals, i + 1


def rows(table):
    s = open(os.path.join(BACKUP, 'db', table + '.sql'), encoding='utf8').read()
    out = []
    for m in re.finditer(r"INSERT INTO `%s` VALUES " % table, s):
        i = m.end()
        while True:
            v, i = parse_values(s, i); out.append(v)
            if s[i] == ',': i += 1
            else: break
    return out


posts = rows('wp_posts')
meta = {}
for m in rows('wp_postmeta'):
    if m[2] in ('rank_math_title', 'rank_math_description', '_thumbnail_id', '_wp_attached_file', 'rank_math_focus_keyword'):
        meta.setdefault(m[1], {})[m[2]] = m[3]
terms = {t[0]: t for t in rows('wp_terms')}
tax = {t[0]: t for t in rows('wp_term_taxonomy')}
post_cats = {}
for r in rows('wp_term_relationships'):
    t = tax.get(r[1])
    if t and t[2] == 'category':
        post_cats.setdefault(r[0], []).append(terms[t[1]])

images = set()


def local(url):
    """Absolute site links become root-relative; uploads are remembered for copying."""
    url = html.unescape(url)
    if url.startswith(SITE) or url.startswith('http://cutmyutilitybills.com'):
        url = re.sub(r'^https?://cutmyutilitybills\.com', '', url)
    if url.startswith('/wp-content/uploads/'):
        images.add(url.split('?')[0])
    return url


def clean(body):
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    body = re.sub(r'\[/?[a-z_]+[^\]]*\]', '', body)
    body = re.sub(r'(?i)<(script|style|iframe)[^>]*>.*?</\1>', '', body, flags=re.S)
    body = re.sub(r'(src|href)="([^"]+)"', lambda m: f'{m.group(1)}="{local(m.group(2))}"', body)
    body = re.sub(r'\s(srcset|sizes)="[^"]*"', '', body)
    # The original posts carry placeholder "read more here" links to a WordPress sample post: drop those sentences.
    body = re.sub(r'[^.<>]*<a href="/blog/hello-world/?">[^<]*</a>[^.<]*\.?', '', body)
    body = re.sub(r'(<br\s*/?>\s*){2,}', '<br>', body)
    body = re.sub(r'^\s*<br\s*/?>', '', body)
    return paragraphs(body.strip())


BLOCK = re.compile(r'^\s*<(h[1-6]|p|ul|ol|table|blockquote|figure|div|img|hr)\b', re.I)


def paragraphs(body):
    """The posts separate paragraphs with <br>; turn each loose run of text into a <p>."""
    parts = re.split(r'<br\s*/?>|\n{2,}', body)
    out = []
    for part in parts:
        part = part.strip()
        if not part:
            continue
        # split off block elements that sit in the same run as text
        for piece in re.split(r'(<(?:h[1-6]|ul|ol|table|blockquote)\b.*?</(?:h[1-6]|ul|ol|table|blockquote)>)', part, flags=re.S | re.I):
            piece = piece.strip()
            if not piece:
                continue
            out.append(piece if BLOCK.match(piece) else f'<p>{piece}</p>')
    return '\n\n'.join(out)


def unquote(t):
    t = html.unescape(t).strip()
    return t[1:-1].strip() if len(t) > 2 and t[0] == '"' and t[-1] == '"' else t


def rank_math(v, title):
    if not v: return None
    v = v.replace('%title%', title).replace('%sitename%', 'Cut My Utility Bills').replace('%sep%', '|').replace('%page%', '')
    return None if '%' in v else re.sub(r'\s+', ' ', v).strip()


attachments = {p[0]: p for p in posts if p[20] == 'attachment'}
out_dir = os.path.join(ROOT, 'src', 'content', 'blog')
os.makedirs(out_dir, exist_ok=True)
count = 0
for p in posts:
    if p[20] != 'post' or p[7] != 'publish':
        continue
    pid, title, slug = p[0], unquote(p[5]), p[11]
    cats = [c for c in post_cats.get(pid, []) if c[2] not in ('uncategorized', 'general')] or post_cats.get(pid, [])
    cat = cats[0][2] if cats else 'uncategorized'
    m = meta.get(pid, {})
    image = None
    if m.get('_thumbnail_id') and meta.get(m['_thumbnail_id'], {}).get('_wp_attached_file'):
        image = local('/wp-content/uploads/' + meta[m['_thumbnail_id']]['_wp_attached_file'])
    body = clean(p[4])
    if not image:
        first = re.search(r'<img[^>]+src="(/wp-content/uploads/[^"]+)"', body)
        image = first.group(1) if first else None
    text = re.sub(r'<[^>]+>', ' ', body); text = re.sub(r'\s+', ' ', html.unescape(text)).strip()
    desc = rank_math(m.get('rank_math_description'), title) or (text[:155].rsplit(' ', 1)[0] + '…')
    fm = {
        'title': title,
        'description': desc,
        'seoTitle': rank_math(m.get('rank_math_title'), title),
        'category': cat,
        'categoryName': html.unescape(cats[0][1]) if cats else 'Uncategorised',
        'date': p[2][:10],
        'updated': p[14][:10] if p[14] and not p[14].startswith('0000') else None,
        'image': image,
        'wpId': int(pid),
    }
    fm = {k: v for k, v in fm.items() if v is not None}
    with open(os.path.join(out_dir, slug + '.md'), 'w', encoding='utf8') as f:
        f.write('---\n')
        for k, v in fm.items():
            f.write(f'{k}: {json.dumps(v, ensure_ascii=False)}\n')
        f.write('---\n\n' + body + '\n')
    count += 1

copied = missing = 0
for url in sorted(images):
    src = os.path.join(BACKUP, 'files', url.lstrip('/'))
    dst = os.path.join(ROOT, 'public', url.lstrip('/'))
    if os.path.exists(src):
        os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(src, dst); copied += 1
    else:
        missing += 1
print(f'{count} posts, {copied} images copied, {missing} images missing')
