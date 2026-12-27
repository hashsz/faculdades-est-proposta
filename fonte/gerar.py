#!/usr/bin/env python3
"""Gera as páginas do site a partir de fonte/. Uso: python fonte/gerar.py
Edite os textos em fonte/paginas/*.html e os cursos em fonte/cursos.json."""
import json, re, html
from pathlib import Path

F = Path(__file__).resolve().parent
RAIZ = F.parent
IMG = json.loads((F / 'imagens.json').read_text('utf-8'))
CURSOS = json.loads((F / 'cursos.json').read_text('utf-8'))
BASE = (F / 'base.html').read_text('utf-8')
INSCREVA = 'https://erp.isaec.com.br/FrameHTML/Web/App/Edu/PortalProcessoSeletivo/?c=1&amp;f=22&amp;ps=675#/es/informacoes'
BARRAS = '<svg viewBox="0 0 88 100" aria-hidden="true"><path d="M0 72L24 60V100H0z"/><path d="M32 42L56 30V100H32z"/><path d="M64 12L88 0V100H64z"/></svg>'


def img(m):
    """{{img:nome|texto alternativo|sizes|atributos}}"""
    nome, alt, sizes, attrs = (m.group(1).split('|') + ['', '', ''])[:4]
    w, h, wm = IMG[nome]
    lazy = '' if 'fetchpriority' in attrs or 'loading' in attrs else ' loading="lazy"'
    return (f'<img src="assets/img/{nome}.webp" srcset="assets/img/{nome}-m.webp {wm}w, assets/img/{nome}.webp {w}w" '
            f'sizes="{sizes or "100vw"}" width="{w}" height="{h}" alt="{html.escape(alt)}"{lazy} decoding="async" {attrs}>').replace(' >', '>')


def lista_cursos():
    grupos, out = [], []
    for c in CURSOS:
        if c['grupo'] not in grupos:
            grupos.append(c['grupo'])
    for g in grupos:
        out.append(f'<section class="grupo-c"><h2 class="t-m">{g}</h2><ul class="lista-c">')
        for i, c in enumerate(CURSOS):
            if c['grupo'] == g:
                fora = ' <span class="so-leitor">(abre no site atual)</span>' if c['url'].startswith('http') else ''
                out.append(f'<li data-curso="{i}" style="view-transition-name:c{i}"><a class="linha-c" href="{c["url"]}"><b>{c["nome"]}{fora}</b><span>{c["formato"]}</span><span>{c["tempo"]}</span></a></li>')
        out.append('</ul></section>')
    return '\n'.join(out)


def monta(arq):
    txt = arq.read_text('utf-8')
    meta, corpo = txt.split('\n', 1)
    meta = json.loads(meta)
    nome = arq.stem + '.html'
    corpo = corpo.replace('{{lista_cursos}}', lista_cursos()).replace('{{frase}}', (F / 'frase.html').read_text('utf-8'))
    s = BASE.replace('{{corpo}}', corpo)
    for k in ('titulo', 'descricao'):
        s = s.replace('{{' + k + '}}', html.escape(meta[k]))
    s = s.replace('{{topo}}', meta.get('topo', '')).replace('{{scripts}}', ''.join(f'<script src="assets/js/{x}" defer></script>\n' for x in meta.get('scripts', [])))
    s = s.replace('{{arquivo}}', '' if nome == 'index.html' else nome)
    s = re.sub(r'\{\{img:(.*?)\}\}', img, s)
    s = s.replace('{{inscreva}}', INSCREVA).replace('{{barras}}', BARRAS)
    atual = meta.get('menu', nome)
    s = s.replace(f'<a href="{atual}">', f'<a href="{atual}" aria-current="page">', 1) if atual != 'index.html' else s
    assert '{{' not in s, (nome, s[s.index('{{'):][:60])
    (RAIZ / nome).write_text(s, 'utf-8', newline='\n')
    return nome


if __name__ == '__main__':
    css = (RAIZ / 'assets/css/site.css').read_text('utf-8')
    if '/*FONTES*/' in css:
        css = css.replace('/*FONTES*/', (F / 'fontes.css').read_text('utf-8'))
        (RAIZ / 'assets/css/site.css').write_text(css, 'utf-8', newline='\n')
    dados = [{k: c[k] for k in ('nome', 'resumo', 'para', 'tema', 'modo', 'url')} for c in CURSOS]
    (RAIZ / 'assets/js/dados.js').write_text('/* gerado por fonte/gerar.py a partir de fonte/cursos.json */\nwindow.EST_CURSOS=' + json.dumps(dados, ensure_ascii=False) + ';\n', 'utf-8', newline='\n')
    print('\n'.join(monta(p) for p in sorted((F / 'paginas').glob('*.html'))))
