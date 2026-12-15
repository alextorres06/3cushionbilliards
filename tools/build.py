"""Inline src/physics.js into src/game.html and write the playable play.html."""
import os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(root, 'src', 'game.html')).read()
phys = open(os.path.join(root, 'src', 'physics.js')).read()
phys = re.sub(r"if \(typeof module.*\n?", "", phys)
i18n = open(os.path.join(root, 'src', 'i18n.js')).read()
out = src.replace('/*I18N*/', i18n).replace('/*PHYSICS*/', phys)
i = out.index('<div class="app"')
head, body = out[:i], out[i:]
html = ('<!DOCTYPE html>\n<html lang="en"><head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<title>Garage Billiards</title>\n<meta name="theme-color" content="#0a1118">\n'
        '<link rel="manifest" href="manifest.webmanifest">\n'
        '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
        '<meta name="apple-mobile-web-app-capable" content="yes">\n'
        '<meta name="mobile-web-app-capable" content="yes">\n'
        '<meta name="apple-mobile-web-app-title" content="Garage Billiards">\n'
        '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n'
        + head + '</head>\n<body>\n' + body + '\n</body></html>\n')
open(os.path.join(root, 'play.html'), 'w').write(html)
print(len(html), 'bytes')
