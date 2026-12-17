// Gera o livreto impresso do Plano de Leitura: public/plano-livreto.pdf
// 8 páginas A5 montadas em 2 folhas A4 deitadas, frente e verso (virar na borda curta).
// Uma folha vai dentro da outra, dobra ao meio e vira um livreto de meia folha A4.
//
// Uso: node scripts/gerar-livreto.mjs
// Precisa do Google Chrome instalado (usa o modo sem janela para gerar o PDF).

import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const ANO = 2027
const raiz = new URL('..', import.meta.url)
const fonte = readFileSync(new URL('src/plano/plano.ts', raiz), 'utf8')
const PLANO = JSON.parse(fonte.slice(fonte.indexOf('= [') + 2))
const logo = 'data:image/png;base64,' + readFileSync(new URL('public/logo-sib.png', raiz)).toString('base64')

const VERMELHO = '#893637' // vermelho da logo da SIB

const ABREV = {
  'Gênesis': 'Gn', 'Êxodo': 'Êx', 'Levítico': 'Lv', 'Números': 'Nm', 'Deuteronômio': 'Dt', 'Josué': 'Js', 'Juízes': 'Jz',
  'Rute': 'Rt', '1 Samuel': '1Sm', '2 Samuel': '2Sm', '1 Reis': '1Rs', '2 Reis': '2Rs', '1 Crônicas': '1Cr', '2 Crônicas': '2Cr',
  'Esdras': 'Ed', 'Neemias': 'Ne', 'Ester': 'Et', 'Jó': 'Jó', 'Salmo': 'Sl', 'Salmos': 'Sl', 'Provérbios': 'Pv', 'Eclesiastes': 'Ec',
  'Cantares': 'Ct', 'Isaías': 'Is', 'Jeremias': 'Jr', 'Lamentações': 'Lm', 'Ezequiel': 'Ez', 'Daniel': 'Dn', 'Oseias': 'Os',
  'Joel': 'Jl', 'Amós': 'Am', 'Obadias': 'Ob', 'Jonas': 'Jn', 'Miqueias': 'Mq', 'Naum': 'Na', 'Habacuque': 'Hc', 'Sofonias': 'Sf',
  'Ageu': 'Ag', 'Zacarias': 'Zc', 'Malaquias': 'Ml', 'Mateus': 'Mt', 'Marcos': 'Mc', 'Lucas': 'Lc', 'João': 'Jo', 'Atos': 'At',
  'Romanos': 'Rm', '1 Coríntios': '1Co', '2 Coríntios': '2Co', 'Gálatas': 'Gl', 'Efésios': 'Ef', 'Filipenses': 'Fp',
  'Colossenses': 'Cl', '1 Tessalonicenses': '1Ts', '2 Tessalonicenses': '2Ts', '1 Timóteo': '1Tm', '2 Timóteo': '2Tm',
  'Tito': 'Tt', 'Filemom': 'Fm', 'Hebreus': 'Hb', 'Tiago': 'Tg', '1 Pedro': '1Pe', '2 Pedro': '2Pe', '1 João': '1Jo',
  '2 João': '2Jo', '3 João': '3Jo', 'Judas': 'Jd', 'Apocalipse': 'Ap',
}

function abreviar(ref) {
  return ref
    .split(' · ')
    .map((parte) => {
      const m = parte.match(/^(.+?)((?:\s+\d.*)?)$/)
      const nome = m[1].trim()
      if (!ABREV[nome]) throw new Error('Livro sem abreviatura: ' + nome)
      return ABREV[nome] + m[2]
    })
    .join(' · ')
}

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

function colunaDoMes(m) {
  const primeiro = Math.round((Date.UTC(ANO, m, 1) - Date.UTC(ANO, 0, 1)) / 86_400_000) + 1
  const total = new Date(ANO, m + 1, 0).getDate()
  let linhas = ''
  for (let i = 0; i < total; i++) {
    const d = PLANO[primeiro + i - 1]
    const texto = [d.at, d.nt, d.poesia].filter(Boolean).map(abreviar).join(' · ')
    linhas += `<li><span class="n">${i + 1}</span><span class="cx"></span><span class="t">${texto}</span></li>`
  }
  return `<section class="mes"><h2>${MESES[m]}</h2><ol>${linhas}</ol></section>`
}

const paginaMeses = (a, b) => `<div class="pag meses">${colunaDoMes(a)}${colunaDoMes(b)}</div>`

const capa = `<div class="pag capa">
  <div class="aro"><img src="${logo}" alt=""></div>
  <p class="sobre">Amanhecer com Deus</p>
  <h1>Plano de Leitura<br>Bíblica</h1>
  <p class="ano">${ANO}</p>
  <p class="frase">A Bíblia inteira em um ano</p>
  <p class="nome">Nome: ______________________________</p>
  <p class="igreja">SIB Jardim Tropical</p>
</div>`

const comoUsar = `<div class="pag texto">
  <h2>Como usar</h2>
  <ol class="passos">
    <li>Cada dia tem um trecho do <b>Antigo Testamento</b> e, junto, <b>Novo Testamento</b>, <b>Salmo</b> ou <b>Provérbio</b>.</li>
    <li>Leia com calma e marque o quadradinho <span class="cx"></span> do dia.</li>
    <li>Perdeu um dia? Tudo bem. Leia quando puder e siga em frente.</li>
    <li>O mesmo plano está no app <b>Amanhecer com Deus</b>, no botão <b>Plano de Leitura</b>.</li>
  </ol>
  <p class="ex">Exemplo (1º de janeiro):<br><b>Gn 1–2 · Mt 1 · Sl 1</b> = Gênesis 1 e 2, Mateus 1 e Salmo 1.</p>
  <h3>Abreviaturas</h3>
  <div class="abrev">${Object.entries(ABREV)
    .filter(([n]) => n !== 'Salmo')
    .map(([n, a]) => `<span><b>${a}</b> ${n}</span>`)
    .join('')}</div>
  <p class="verso">“Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.” <b>Salmo 119:105</b></p>
</div>`

// Páginas do livreto, em ordem de leitura (1 a 8).
const P = [null, capa, comoUsar, paginaMeses(0, 1), paginaMeses(2, 3), paginaMeses(4, 5), paginaMeses(6, 7), paginaMeses(8, 9), paginaMeses(10, 11)]
// Duas folhas, uma dentro da outra: [esquerda | direita] de cada face.
const FACES = [[8, 1], [2, 7], [6, 3], [4, 5]]

const css = `
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Arial, Helvetica, sans-serif; color: #1a1a1a; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.folha { width: 297mm; height: 210mm; display: flex; page-break-after: always; overflow: hidden; }
.folha:last-child { page-break-after: auto; }
.pag { width: 148.5mm; height: 210mm; padding: 10mm 9mm; position: relative; overflow: hidden; }
h1, h2, h3 { font-family: Georgia, 'Times New Roman', serif; }

.capa { background: #fff; color: ${VERMELHO}; text-align: center; padding-top: 22mm; }
.capa::before { content: ''; position: absolute; inset: 7mm; border: .6mm solid ${VERMELHO}; border-radius: 3mm; }
.capa .aro { width: 44mm; height: 44mm; margin: 0 auto; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 0 0 .6mm ${VERMELHO}; }
.capa .aro img { width: 40mm; height: 40mm; object-fit: cover; border-radius: 50%; }
.capa .sobre { margin-top: 12mm; font-size: 10pt; letter-spacing: .3em; text-transform: uppercase; }
.capa h1 { margin-top: 4mm; font-size: 30pt; line-height: 1.1; }
.capa .ano { font-family: Georgia, serif; font-size: 26pt; letter-spacing: .35em; margin-top: 4mm; color: #b26c47; }
.capa .frase { margin-top: 5mm; font-size: 13pt; font-style: italic; }
.capa .nome { position: absolute; left: 0; right: 0; bottom: 30mm; font-size: 11pt; }
.capa .igreja { position: absolute; left: 0; right: 0; bottom: 15mm; font-size: 10pt; letter-spacing: .2em; text-transform: uppercase; }

.texto h2 { font-size: 20pt; color: ${VERMELHO}; margin-bottom: 4mm; }
.texto h3 { font-size: 13pt; color: ${VERMELHO}; margin: 5mm 0 2mm; }
.passos { padding-left: 5mm; font-size: 10.5pt; line-height: 1.45; }
.passos li { margin-bottom: 2mm; }
.ex { margin-top: 3mm; font-size: 10pt; line-height: 1.45; background: #f4f0ef; padding: 3mm 4mm; border-radius: 2mm; }
.abrev { columns: 3; column-gap: 3mm; font-size: 7.6pt; line-height: 1.5; }
.abrev span { display: block; break-inside: avoid; }
.abrev b { display: inline-block; min-width: 7mm; }
.verso { position: absolute; left: 9mm; right: 9mm; bottom: 9mm; text-align: center; font-family: Georgia, serif; font-style: italic; font-size: 9.5pt; }
.verso b { font-style: normal; font-family: Arial, sans-serif; font-size: 8.5pt; color: ${VERMELHO}; }

.meses { display: flex; gap: 4mm; padding: 8mm 7mm; }
.mes { flex: 1; min-width: 0; }
.mes h2 { font-size: 13pt; color: ${VERMELHO}; border-bottom: .5mm solid ${VERMELHO}; padding-bottom: 1mm; margin-bottom: 1mm; }
.mes ol { list-style: none; }
.mes li { display: flex; align-items: center; gap: 1.4mm; height: 5.75mm; font-size: 9pt; border-bottom: .2mm solid #ddd; white-space: nowrap; }
.mes .n { width: 4.5mm; text-align: right; font-weight: bold; flex: none; }
.cx { display: inline-block; width: 3.2mm; height: 3.2mm; border: .3mm solid #333; border-radius: .6mm; flex: none; vertical-align: middle; }
.mes .t { overflow: hidden; text-overflow: ellipsis; }
`

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Plano de Leitura ${ANO}</title><style>${css}</style></head><body>
${FACES.map(([e, d]) => `<div class="folha">${P[e]}${P[d]}</div>`).join('\n')}
</body></html>`

const pasta = mkdtempSync(join(tmpdir(), 'livreto-'))
const arquivoHtml = join(pasta, 'livreto.html')
writeFileSync(arquivoHtml, html)

const chromes = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
]
const chrome = chromes.find(existsSync)
if (!chrome) throw new Error('Chrome não encontrado. O HTML ficou em ' + arquivoHtml)

const saida = new URL('public/plano-livreto.pdf', raiz)
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--user-data-dir=${join(pasta, 'perfil')}`,
  `--print-to-pdf=${decodeURIComponent(saida.pathname.replace(/^\/([A-Za-z]:)/, '$1'))}`,
  'file:///' + arquivoHtml.replace(/\\/g, '/'),
], { stdio: 'ignore' })
console.log('Livreto gerado: public/plano-livreto.pdf (HTML em ' + arquivoHtml + ')')
