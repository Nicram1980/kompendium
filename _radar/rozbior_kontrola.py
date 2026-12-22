# Kontrola przycisku „🔍 Rozbierz” (3W2 czat 9 cz. 2, Marcin 14.11): przycisk ma się pokazywać TYLKO tam,
# gdzie jest co rozebrać. Dla każdego kodu w treści (pole `przyklad` haseł, `code` komórek) porównuje:
#   strona (js/rozbior.js → rozbiorKrokow, przez node)  vs  Python (ta sama zasada co _rozbior: ostatnia instrukcja
#   na najwyższym poziomie to wyrażenie albo `x = …`, kod się parsuje).
# Błąd = strona pokazuje przycisk, a Python odpowie „ostatnia linijka nie jest wyrażeniem” / błąd składni.
# Użycie: python _radar/rozbior_kontrola.py [--lista]   → jedna linijka: „Rozbierz: N przycisków, M złych”.
import ast, glob, json, os, subprocess, sys

R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def kody():
    for f in sorted(glob.glob(os.path.join(R, 'data/kompendium/**/*.js'), recursive=True)):
        t = open(f, encoding='utf-8').read()
        try:
            i = t.index('push('); cells = json.loads(t[t.index('[', i):t.rindex(']') + 1])
        except Exception:
            continue
        for c in cells:
            for pole in ('przyklad', 'code'):
                if isinstance(c.get(pole), str) and c[pole].strip():
                    yield c.get('id'), pole, c[pole]


def python_ok(kod):
    try:
        drzewo = ast.parse(kod)
    except SyntaxError:
        return False
    return bool(drzewo.body) and isinstance(drzewo.body[-1], (ast.Expr, ast.Assign))


JS = r"""
const fs = require('fs'); global.window = {}; global.document = { addEventListener() {} };
eval(fs.readFileSync(process.argv[1], 'utf8'));
const kody = JSON.parse(fs.readFileSync(0, 'utf8'));
process.stdout.write(JSON.stringify(kody.map(k => window.rozbiorKrokow(k))));
"""


def main():
    lista = list(kody())
    r = subprocess.run(['node', '-e', JS, os.path.join(R, 'js/rozbior.js')], input=json.dumps([k for _, _, k in lista]),
                       capture_output=True, text=True)
    kroki = json.loads(r.stdout)
    zle, przyciski = [], 0
    for (id_, pole, kod), n in zip(lista, kroki):
        if n >= 2:
            przyciski += 1
            if not python_ok(kod):
                zle.append(f'{id_} ({pole})')
    print(f'Rozbierz: {przyciski} przycisków, {len(zle)} złych')
    if '--lista' in sys.argv:
        for z in zle:
            print('  ✗', z)
    return len(zle)


if __name__ == '__main__':
    sys.exit(1 if main() else 0)
