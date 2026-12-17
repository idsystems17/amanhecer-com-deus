import { Fragment, useState } from 'react'
import { PLANO } from './plano'
import { dataPorExtenso } from './datas'
import { MESES, type Mes } from './dadosMeses'
import { alternarDia, useLidos } from './progresso'
import { CartaoLivro } from './Cartao'
import { Caixinha, Etiqueta, Icone, Vidro } from './ui'
import { linkLeitura, versaoSalva } from './lerOnline'

function lidosDoMes(lidos: ReadonlySet<number>, mes: Mes) {
  let n = 0
  for (let d = mes.primeiro; d < mes.primeiro + mes.total; d++) if (lidos.has(d)) n++
  return n
}

/** Os 12 quadros: um por mês, com os livros e o quanto já foi lido. */
export function Meses({ hoje, aoAbrir }: { hoje: number; aoAbrir: (m: number) => void }) {
  const lidos = useLidos()
  const mesAtual = MESES.find((x) => hoje >= x.primeiro && hoje < x.primeiro + x.total)?.m
  return (
    <div className="space-y-4">
      <h2 className="titulo text-4xl">Meses</h2>
      <div className="grid grid-cols-2 gap-3">
        {MESES.map((mes) => {
          const n = lidosDoMes(lidos, mes)
          const livros = mes.livros.slice(0, 3).join(' · ') + (mes.livros.length > 3 ? ` +${mes.livros.length - 3}` : '')
          return (
            <button
              key={mes.m}
              onClick={() => aoAbrir(mes.m)}
              className={'vidro p-4 text-left transition active:scale-[.98] ' + (mes.m === mesAtual ? '!border-pessego ring-2 ring-pessego/40' : '')}
            >
              <div className="flex items-start justify-between">
                <p className="titulo text-2xl">{mes.nome}</p>
              </div>
              <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-[13px] leading-snug text-plano-suave">{livros}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-agua/15">
                <div className="h-full rounded-full bg-agua" style={{ width: `${(n / mes.total) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-xs font-bold text-agua-escura">
                {n}/{mes.total} dias
              </p>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/** Um mês: lista de dias, cada um com caixinha de marcar e as três leituras. */
export function MesPagina({
  mes,
  hoje,
  aoVoltar,
}: {
  mes: Mes
  hoje: number
  aoVoltar: () => void
}) {
  const lidos = useLidos()
  const [aberto, setAberto] = useState<string | null>(null)
  const n = lidosDoMes(lidos, mes)

  return (
    <div className="space-y-4">
      <button onClick={aoVoltar} className="flex items-center gap-1 text-sm font-bold text-agua-escura">
        <Icone nome="voltar" className="h-4 w-4" /> Meses
      </button>

      <Vidro className="p-5">
        <h2 className="titulo text-4xl">{mes.nome}</h2>
        <p className="mt-1 text-sm text-plano-suave">
          {n} de {mes.total} dias lidos
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-agua/15">
          <div className="h-full rounded-full bg-agua" style={{ width: `${(n / mes.total) * 100}%` }} />
        </div>
      </Vidro>

      <div className="space-y-2.5">
        {Array.from({ length: mes.total }, (_, i) => mes.primeiro + i).map((dia) => {
          const d = PLANO[dia - 1]
          const lido = lidos.has(dia)
          const futuro = hoje >= 1 && dia > hoje
          return (
            <Fragment key={dia}>
            <Vidro className="p-3.5">
              <div className="flex items-center gap-3">
                <Caixinha
                  marcado={lido}
                  desativado={futuro}
                  aoAlternar={() => alternarDia(dia)}
                  rotulo={`Dia ${dia}, ${dataPorExtenso(dia)}${lido ? ', lido' : ''}`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm">
                    <b className="titulo text-lg">Dia {dia}</b>
                    <span className="text-plano-suave"> · {dataPorExtenso(dia)}</span>
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <Etiqueta tipo="at" href={linkLeitura(d.at, versaoSalva())}>{d.at}</Etiqueta>
                    {d.nt && <Etiqueta tipo="nt" href={linkLeitura(d.nt, versaoSalva())}>{d.nt}</Etiqueta>}
                    {d.poesia && <Etiqueta tipo="poesia" href={linkLeitura(d.poesia, versaoSalva())}>{d.poesia}</Etiqueta>}
                  </div>
                </div>
              </div>
              {d.comeca && d.comeca.length > 0 && (
                <div className="mt-2 border-t border-white/70 pt-2">
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {d.comeca.map((livro) => {
                      const chave = dia + livro
                      return (
                        <button
                          key={livro}
                          onClick={() => setAberto(aberto === chave ? null : chave)}
                          aria-expanded={aberto === chave}
                          className="flex items-center gap-1 text-sm font-bold text-agua-escura"
                        >
                          Novo livro: {livro}
                          <Icone nome="chevron" className={'h-3.5 w-3.5 transition ' + (aberto === chave ? 'rotate-90' : '')} />
                        </button>
                      )
                    })}
                  </div>
                  {d.comeca.map((livro) => aberto === dia + livro && <div key={livro} className="mt-3"><CartaoLivro nome={livro} /></div>)}
                </div>
              )}
            </Vidro>
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
