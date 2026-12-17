// Link para ler o capítulo no YouVersion (bible.com): abre o app deles se estiver instalado.
// Só um link: o texto fica lá, com a licença deles. Formato: bible.com/bible/<versão>/<LIVRO>.<capítulo>
import { useSyncExternalStore } from 'react'

const CODIGOS: Record<string, string> = {
  Gênesis: 'GEN', Êxodo: 'EXO', Levítico: 'LEV', Números: 'NUM', Deuteronômio: 'DEU', Josué: 'JOS', Juízes: 'JDG',
  Rute: 'RUT', '1 Samuel': '1SA', '2 Samuel': '2SA', '1 Reis': '1KI', '2 Reis': '2KI', '1 Crônicas': '1CH',
  '2 Crônicas': '2CH', Esdras: 'EZR', Neemias: 'NEH', Ester: 'EST', Jó: 'JOB', Salmo: 'PSA', Salmos: 'PSA',
  Provérbios: 'PRO', Eclesiastes: 'ECC', Cantares: 'SNG', Isaías: 'ISA', Jeremias: 'JER', Lamentações: 'LAM',
  Ezequiel: 'EZK', Daniel: 'DAN', Oseias: 'HOS', Joel: 'JOL', Amós: 'AMO', Obadias: 'OBA', Jonas: 'JON',
  Miqueias: 'MIC', Naum: 'NAM', Habacuque: 'HAB', Sofonias: 'ZEP', Ageu: 'HAG', Zacarias: 'ZEC', Malaquias: 'MAL',
  Mateus: 'MAT', Marcos: 'MRK', Lucas: 'LUK', João: 'JHN', Atos: 'ACT', Romanos: 'ROM', '1 Coríntios': '1CO',
  '2 Coríntios': '2CO', Gálatas: 'GAL', Efésios: 'EPH', Filipenses: 'PHP', Colossenses: 'COL',
  '1 Tessalonicenses': '1TH', '2 Tessalonicenses': '2TH', '1 Timóteo': '1TI', '2 Timóteo': '2TI', Tito: 'TIT',
  Filemom: 'PHM', Hebreus: 'HEB', Tiago: 'JAS', '1 Pedro': '1PE', '2 Pedro': '2PE', '1 João': '1JN', '2 João': '2JN',
  '3 João': '3JN', Judas: 'JUD', Apocalipse: 'REV',
}

// Números das versões no YouVersion (conferidos em 16/12/2026).
export const VERSOES = [
  { sigla: 'NVI', id: 129 },
  { sigla: 'ARA', id: 1608 },
  { sigla: 'ARC', id: 212 },
  { sigla: 'NAA', id: 1840 },
  { sigla: 'NTLH', id: 211 },
] as const
export type Sigla = (typeof VERSOES)[number]['sigla']

const CHAVE = 'amanhecer-plano-versao'
const ouvintes = new Set<() => void>()

export function versaoSalva(): Sigla {
  try {
    const v = localStorage.getItem(CHAVE)
    if (VERSOES.some((x) => x.sigla === v)) return v as Sigla
  } catch {}
  return 'NVI'
}

export function escolherVersao(sigla: Sigla) {
  try {
    localStorage.setItem(CHAVE, sigla)
  } catch {}
  ouvintes.forEach((f) => f())
}

export function useVersao() {
  return useSyncExternalStore((f) => {
    ouvintes.add(f)
    return () => ouvintes.delete(f)
  }, versaoSalva)
}

/** "Gênesis 1–2", "Êxodo 40 · Levítico 1" ou "Filemom" → link para o primeiro capítulo da leitura. */
export function linkLeitura(referencia: string, sigla: Sigla): string | null {
  const m = referencia.split(' · ')[0].match(/^(.+?)(?: (\d+))?(?:–\d+)?$/)
  const codigo = m && CODIGOS[m[1]]
  if (!codigo) return null
  const id = VERSOES.find((v) => v.sigla === sigla)!.id
  return `https://www.bible.com/bible/${id}/${codigo}.${m[2] ?? 1}`
}
