import { ANO, TOTAL_DIAS, dataDoDia, nomeDoMes } from './datas'
import { PLANO, type Dia } from './plano'

export type Mes = { m: number; nome: string; primeiro: number; total: number; vazios: number; livros: string[] }

/** Nomes de livros de uma referência: "Amós 9 · Obadias" → Amós, Obadias. "Salmo 3" → Salmos. */
export function livrosDaReferencia(ref: string | undefined): string[] {
  if (!ref) return []
  return ref.split(' · ').map((p) => {
    const nome = p.replace(/\s+\d+(?:[–-]\d+)?$/, '').trim()
    return nome === 'Salmo' ? 'Salmos' : nome
  })
}

export function livrosDoDia(d: Dia): string[] {
  return [...livrosDaReferencia(d.at), ...livrosDaReferencia(d.nt), ...livrosDaReferencia(d.poesia)]
}

export const MESES: Mes[] = Array.from({ length: 12 }, (_, m) => {
  const primeiro = Math.round((Date.UTC(ANO, m, 1) - Date.UTC(ANO, 0, 1)) / 86_400_000) + 1
  const total = new Date(ANO, m + 1, 0).getDate()
  const vistos = new Set<string>()
  for (let d = primeiro; d < primeiro + total && d <= TOTAL_DIAS; d++) livrosDoDia(PLANO[d - 1]).forEach((l) => vistos.add(l))
  // Salmos e Provérbios aparecem o ano todo: ficam fora do resumo do mês.
  const livros = [...vistos].filter((l) => l !== 'Salmos' && l !== 'Provérbios')
  return { m, nome: nomeDoMes(m), primeiro, total, vazios: dataDoDia(primeiro).getDay(), livros }
})

export const mesDoDia = (dia: number) => MESES.find((x) => dia >= x.primeiro && dia < x.primeiro + x.total)!
