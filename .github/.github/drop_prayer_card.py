"""One-off: remove the Prayer Times web card from the portfolio home page.

The prayer times now live inside the Wird Android app, so the separate web app
no longer belongs on the portfolio. Run from the repository root. The strings
it needs (the screenshot's alt text and the description) are read from the card
itself, so nothing is retyped by hand.
"""
import re
import sys


def main(path='index.html'):
    s = open(path, encoding='utf-8', newline='').read()
    marker = 'abdalhady-prayer.vercel.app/logo.svg'
    if marker not in s:
        print('card not present; nothing to do')
        return 0
    i = s.index(marker)
    start = s.rindex('<details', 0, i)
    end = s.index('</details>', i) + len('</details>')
    card = s[start:end]
    if 'Prayer Times' not in card:
        print('refusing: the block found does not look like the Prayer Times card')
        return 1

    alt = re.search(r'alt="([^"]+)"', card)
    body = re.search(r'</figure>(.*?)<p class="links">', card, re.S)
    keys = [alt.group(1)] if alt else []
    if body:
        for p in re.findall(r'<p>([^<]+)</p>', body.group(1)):
            keys.append(p.strip())

    s = s[:start] + s[end:]
    s = s.replace('<h3 class="more-title">مشاريع أخرى <span>(12)</span>',
                  '<h3 class="more-title">مشاريع أخرى <span>(11)</span>', 1)

    removed = 0
    for k in keys:
        pat = re.compile(r',?\s*"' + re.escape(k) + r'":\s*"(?:[^"\\]|\\.)*"')
        s, n = pat.subn('', s, count=1)
        removed += n
        print('translation key %s: %s' % ('removed' if n else 'not found', k[:50]))
    open(path, 'w', encoding='utf-8', newline='').write(s)
    print('card removed: %d chars, %d translation entries' % (len(card), removed))
    print('mini cards left: %d' % s.count('<details class="mini'))
    return 0


if __name__ == '__main__':
    sys.exit(main(*sys.argv[1:]))
