import { useSyncExternalStore } from 'react'
import { TOTAL_DIAS } from './datas'

// Dias do plano já lidos. Ficam no aparelho e, se a pessoa entrou com nome e senha,
// também na conta dela (o App.tsx cuida da nuvem por meio de juntarLidos/assinarLidos).
const CHAVE = 'amanhecer-plano-lidos'

const valido = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= TOTAL_DIAS

function lerLista(): number[] {
  try {
    const bruto = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    if (Array.isArray(bruto)) return bruto.filter(valido)
  } catch {}
  return []
}

let lidos: ReadonlySet<number> = new Set(lerLista())
const ouvintes = new Set<() => void>()

function gravar(novo: Set<number>) {
  lidos = novo
  try {
    localStorage.setItem(CHAVE, JSON.stringify(listaDeLidos()))
  } catch {}
  ouvintes.forEach((o) => o())
}

export const listaDeLidos = () => [...lidos].sort((a, b) => a - b)

export function alternarDia(dia: number) {
  const novo = new Set(lidos)
  if (!novo.delete(dia)) novo.add(dia)
  gravar(novo)
}

/** Junta o que veio da nuvem com o que já está no aparelho. */
export function juntarLidos(daNuvem: unknown) {
  if (!Array.isArray(daNuvem)) return
  const novo = new Set(lidos)
  daNuvem.filter(valido).forEach((d) => novo.add(d))
  if (novo.size !== lidos.size) gravar(novo)
}

/** Avisa a cada mudança (para salvar na nuvem). Devolve a função de cancelar. */
export function assinarLidos(f: () => void) {
  ouvintes.add(f)
  return () => {
    ouvintes.delete(f)
  }
}

export function useLidos(): ReadonlySet<number> {
  return useSyncExternalStore(assinarLidos, () => lidos)
}

export type Sequencia = { dias: number; perdaoUsado: boolean }

/**
 * Sequência com "dia de perdão": esquecer UM dia numa janela de 7 dias não zera a conta.
 * Dois dias esquecidos a menos de 7 dias um do outro quebram a sequência.
 * O dia de hoje ainda não lido não conta como falta (a pessoa ainda pode ler).
 */
export function calcularSequencia(lidos: ReadonlySet<number>, hoje: number): Sequencia {
  const ultimo = Math.min(hoje, TOTAL_DIAS)
  let dias = 0
  let ultimaFalta = Infinity
  let maisRecente = Infinity
  for (let d = ultimo; d >= 1; d--) {
    if (lidos.has(d)) {
      dias++
    } else if (d === ultimo && hoje <= TOTAL_DIAS) {
      continue
    } else if (ultimaFalta - d >= 7) {
      ultimaFalta = d
      if (maisRecente === Infinity) maisRecente = d
    } else {
      break
    }
  }
  return { dias, perdaoUsado: maisRecente !== Infinity && ultimo - maisRecente < 7 }
}
