// Edição 2027: o dia 1 é 01/01/2027. Na Edição 2028, só estas duas linhas mudam.
export const ANO = 2027
export const TOTAL_DIAS = 365

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]
export const nomeDoMes = (m: number) => MESES[m]

/** Data (hora local, meio-dia) do dia n do plano. */
export function dataDoDia(dia: number): Date {
  return new Date(ANO, 0, dia, 12)
}

/** "12 de janeiro" */
export function dataPorExtenso(dia: number): string {
  const d = dataDoDia(dia)
  return `${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()}`
}

function hojeLocal(): Date {
  const n = new Date()
  return new Date(n.getFullYear(), n.getMonth(), n.getDate(), 12)
}

/**
 * Qual dia do plano é hoje. 0 = a edição ainda não começou; maior que 365 = já acabou.
 * Conta por data do calendário (não por 24 h), então não erra na mudança do horário de verão.
 */
export function diaDeHoje(): number {
  const h = hojeLocal()
  return Math.round((Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()) - Date.UTC(ANO, 0, 1)) / 86_400_000) + 1
}
