import { Fragment, useState } from 'react'
import { PLANO } from './plano'
import { ANO, TOTAL_DIAS, dataPorExtenso, diaDeHoje } from './datas'
import { MESES } from './dadosMeses'
import { alternarDia, calcularSequencia, useLidos } from './progresso'
import { CartaoLivro } from './Cartao'
import { MesPagina, Meses } from './Meses'
import { ComoLer } from './ComoLer'
import { linkLeitura, useVersao } from './lerOnline'
import { Botao, Etiqueta, Icone, Vidro } from './ui'

type Aba = 'hoje' | 'meses' | 'como' | 'imprimir'
const ABAS = [
  ['hoje', 'Hoje', 'inicio'],
  ['meses', 'Meses', 'meses'],
  ['como', 'Como ler', 'livro'],
  ['imprimir', 'Imprimir', 'impressora'],
] as const

/** Tamanho da letra do Amanhecer aplicado ao plano inteiro. */
const ZOOM = { normal: 1, large: 1.15, 'extra-large': 1.3 } as const

export function PlanoLeitura({ tamanho }: { tamanho: keyof typeof ZOOM }) {
  const hoje = diaDeHoje()
  const [aba, setAba] = useState<Aba>('hoje')
  const [mes, setMes] = useState<number | null>(null)

  const ir = (a: Aba) => {
    setAba(a)
    setMes(null)
  }

  return (
    <div className="plano -mx-4 sm:mx-0 px-4 py-5 sm:rounded-3xl" style={{ zoom: ZOOM[tamanho] }}>
      <div className="mb-4 text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-pessego-escuro">Amanhecer com Deus</p>
        <h2 className="titulo text-4xl text-agua-escura">Plano de Leitura {ANO}</h2>
        <p className="text-plano-suave">A Bíblia inteira em um ano</p>
      </div>

      <nav className="mb-5 grid grid-cols-4 gap-1.5" aria-label="Partes do plano">
        {ABAS.map(([id, rotulo, icone]) => (
          <button
            key={id}
            onClick={() => ir(id)}
            aria-current={aba === id ? 'page' : undefined}
            className={
              'flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl border-2 text-sm font-bold transition ' +
              (aba === id ? 'border-agua bg-agua text-white shadow-md' : 'border-agua/30 bg-white/70 text-agua-escura')
            }
          >
            <Icone nome={icone} className="h-6 w-6" />
            {rotulo}
          </button>
        ))}
      </nav>

      {aba === 'hoje' && <Hoje hoje={hoje} />}
      {aba === 'meses' && mes === null && <Meses hoje={hoje} aoAbrir={setMes} />}
      {aba === 'meses' && mes !== null && <MesPagina mes={MESES[mes]} hoje={hoje} aoVoltar={() => setMes(null)} />}
      {aba === 'como' && <ComoLer />}
      {aba === 'imprimir' && <Imprimir />}
    </div>
  )
}

/** Pode marcar: antes de 1º de janeiro, qualquer dia (para quem quer adiantar); depois, só até hoje. */
export const podeMarcar = (dia: number, hoje: number) => hoje < 1 || dia <= hoje

export function Leituras({ dia }: { dia: number }) {
  const d = PLANO[dia - 1]
  const versao = useVersao()
  return (
    <div className="space-y-2.5">
      <Linha rotulo="Antigo Testamento" tipo="at" texto={d.at} versao={versao} />
      {d.nt && <Linha rotulo="Novo Testamento" tipo="nt" texto={d.nt} versao={versao} />}
      {d.poesia && (
        <Linha rotulo={d.poesia.startsWith('Prov') ? 'Provérbios' : 'Salmos'} tipo="poesia" texto={d.poesia} versao={versao} />
      )}
    </div>
  )
}

function Linha({ rotulo, tipo, texto, versao }: { rotulo: string; tipo: 'at' | 'nt' | 'poesia'; texto: string; versao: Parameters<typeof linkLeitura>[1] }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white/70 px-4 py-3">
      <span className="text-xs font-bold uppercase tracking-wider text-plano-suave">{rotulo}</span>
      <Etiqueta tipo={tipo} href={linkLeitura(texto, versao)}>
        {texto}
      </Etiqueta>
    </div>
  )
}

function Hoje({ hoje }: { hoje: number }) {
  const lidos = useLidos()
  const dia = Math.min(Math.max(hoje, 1), TOTAL_DIAS)
  const d = PLANO[dia - 1]
  const lido = lidos.has(dia)
  const seq = calcularSequencia(lidos, hoje)
  const pct = (lidos.size / TOTAL_DIAS) * 100

  return (
    <div className="space-y-4">
      {hoje < 1 && (
        <Vidro className="px-4 py-3 leading-relaxed">
          O plano começa em <b>1º de janeiro de {ANO}</b>. Enquanto isso, já dá para conhecer os primeiros dias.
        </Vidro>
      )}

      <Vidro className="space-y-4 p-5">
        <div>
          <p className="text-sm font-bold text-plano-suave">
            {hoje === dia ? 'Hoje · ' : ''}
            {dataPorExtenso(dia)}
          </p>
          <h3 className="titulo text-4xl">Dia {dia}</h3>
        </div>
        <Leituras dia={dia} />
        <p className="px-1 text-sm leading-relaxed text-plano-suave">
          Toque na leitura para abrir na Bíblia do celular. Se preferir, leia na sua Bíblia de papel e depois marque aqui.
        </p>
        <Botao onClick={() => alternarDia(dia)} disabled={!podeMarcar(dia, hoje)} variante={lido ? 'lido' : 'cheio'}>
          {lido ? '✓ Lido. Toque para desmarcar' : 'Marquei como lido'}
        </Botao>
      </Vidro>

      {d.comeca?.map((livro) => (
        <Fragment key={livro}>
          <CartaoLivro nome={livro} />
        </Fragment>
      ))}

      <Vidro className="p-5">
        <div className="flex items-baseline justify-between">
          <p className="titulo text-3xl">
            {lidos.size}
            <span className="text-lg font-normal text-plano-suave"> de {TOTAL_DIAS} dias</span>
          </p>
          <p className="text-sm font-bold text-agua-escura">{Math.round(pct)}%</p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-agua/15" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_DIAS} aria-valuenow={lidos.size} aria-label="Progresso do plano">
          <div className="h-full rounded-full bg-agua" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-sm text-plano-suave">
          {seq.dias === 0 ? 'Sua sequência começa quando você marcar um dia.' : `Sequência: ${seq.dias} ${seq.dias === 1 ? 'dia' : 'dias'}`}
          {seq.perdaoUsado && ' · um dia de perdão foi usado esta semana'}
        </p>
      </Vidro>
    </div>
  )
}

function Imprimir() {
  return (
    <div className="space-y-4">
      <Vidro className="space-y-3 p-5">
        <h3 className="titulo text-3xl">Livreto para a Bíblia</h3>
        <p className="leading-relaxed">
          O plano inteiro num livreto pequeno (meia folha A4), para guardar dentro da Bíblia e marcar com caneta cada dia lido.
        </p>
        <a
          href="/plano-livreto.pdf"
          target="_blank"
          rel="noopener"
          className="block w-full rounded-2xl bg-agua px-5 py-4 text-center text-lg font-semibold text-white shadow-md hover:bg-agua-escura"
        >
          Abrir o livreto para imprimir
        </a>
      </Vidro>
      <Vidro className="space-y-2 p-5">
        <h3 className="titulo text-2xl">Como imprimir</h3>
        <ol className="list-decimal space-y-1.5 pl-5 leading-relaxed">
          <li>São <b>2 folhas A4</b>, impressas <b>frente e verso</b>.</li>
          <li>Na impressora, escolha <b>"virar na borda curta"</b> e <b>tamanho real</b> (100%).</li>
          <li>Coloque uma folha dentro da outra, dobre ao meio e, se quiser, grampeie na dobra.</li>
        </ol>
        <p className="pt-1 text-sm text-plano-suave">
          Só a capa é colorida. Se quiser gastar menos tinta, imprima tudo em preto e branco: fica bonito do mesmo jeito.
        </p>
      </Vidro>
    </div>
  )
}
