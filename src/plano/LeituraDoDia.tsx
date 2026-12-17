import { ANO, diaDeHoje } from './datas'
import { alternarDia, useLidos } from './progresso'
import { Leituras, podeMarcar } from './PlanoLeitura'

/** Quadrinho "Leitura bíblica do dia" que aparece embaixo do devocional. */
export function LeituraDoDia({ dia: diaDoDevocional, aoAbrirPlano }: { dia: number; aoAbrirPlano: () => void }) {
  const lidos = useLidos()
  const hoje = diaDeHoje()
  // Antes do plano começar, mostra o primeiro dia (e não o dia do ano do devocional).
  const antesDoInicio = hoje < 1
  const dia = antesDoInicio ? 1 : diaDoDevocional
  const lido = lidos.has(dia)
  const liberado = podeMarcar(dia, hoje)

  return (
    <section className="plano mb-8 rounded-3xl border border-agua/25 p-5 sm:p-6 shadow-sm" aria-label="Leitura bíblica do dia">
      <p className="text-center text-sm font-black uppercase tracking-widest text-agua-escura">📖 Leitura bíblica do dia</p>
      <p className="mb-4 text-center text-sm text-plano-suave">
        {antesDoInicio ? `Começa em 1º de janeiro de ${ANO} · dia 1` : `Plano de Leitura · dia ${dia}`}
      </p>
      <Leituras dia={dia} />
      <button
        onClick={() => alternarDia(dia)}
        disabled={!liberado}
        className={
          'mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-lg font-black transition disabled:opacity-50 ' +
          (lido ? 'border-2 border-agua bg-agua/15 text-agua-escura' : 'bg-agua text-white shadow-md hover:bg-agua-escura')
        }
      >
        {lido ? '✓ Leitura feita' : 'Marcar leitura como feita'}
      </button>
      {!liberado && <p className="mt-2 text-center text-sm text-plano-suave">Este dia ainda não chegou.</p>}
      <button onClick={aoAbrirPlano} className="mt-3 w-full py-2 text-center font-bold text-agua-escura underline underline-offset-4">
        Ver o plano completo
      </button>
    </section>
  )
}
