"""Inline src/physics.js into src/game.html and write the playable index.html."""
import os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(os.path.join(root, 'src', 'game.html')).read()
phys = open(os.path.join(root, 'src', 'physics.js')).read()
phys = re.sub(r"if \(typeof module.*\n?", "", phys)
out = src.replace('/*PHYSICS*/', phys)
i = out.index('<div class="wrap">')
head, body = out[:i], out[i:]
html = ('<!DOCTYPE html>\n<html lang="en"><head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        + head + '</head>\n<body>\n' + body + '\n</body></html>\n')
open(os.path.join(root, 'index.html'), 'w').write(html)
print(len(html), 'bytes')
