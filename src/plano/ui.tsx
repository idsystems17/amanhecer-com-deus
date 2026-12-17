import type { ButtonHTMLAttributes, ReactNode, SVGProps } from 'react'

export function Vidro({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={'vidro ' + className}>{children}</div>
}

export type TipoLeitura = 'at' | 'nt' | 'poesia'
const CORES: Record<TipoLeitura, string> = {
  at: 'bg-agua text-white',
  nt: 'bg-mar text-white',
  poesia: 'bg-pessego-escuro text-white',
}
export function Etiqueta({ tipo, children, href }: { tipo: TipoLeitura; children: ReactNode; href?: string | null }) {
  const classe = 'inline-block rounded-lg px-3 py-1.5 text-[15px] font-semibold leading-tight shadow-sm ' + CORES[tipo]
  if (!href) return <span className={classe}>{children}</span>
  return (
    <a href={href} target="_blank" rel="noopener" className={classe + ' transition active:scale-95'} aria-label={`Ler ${children} na Bíblia online`}>
      {children} <span aria-hidden>↗</span>
    </a>
  )
}

/** Caixinha redonda de marcar. */
export function Caixinha({
  marcado,
  aoAlternar,
  desativado,
  rotulo,
}: {
  marcado: boolean
  aoAlternar: () => void
  desativado?: boolean
  rotulo: string
}) {
  return (
    <button
      role="checkbox"
      aria-checked={marcado}
      aria-label={rotulo}
      disabled={desativado}
      onClick={aoAlternar}
      className={
        'grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 transition disabled:cursor-not-allowed disabled:opacity-40 ' +
        (marcado ? 'border-agua bg-agua text-white' : 'border-agua/50 bg-white/60 text-transparent hover:border-agua')
      }
    >
      <Icone nome="check" className="h-5 w-5" />
    </button>
  )
}

type NomeIcone = 'inicio' | 'meses' | 'livro' | 'impressora' | 'check' | 'voltar' | 'chevron'
const CAMINHOS: Record<NomeIcone, ReactNode> = {
  inicio: <path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10" />,
  meses: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  livro: <path d="M12 6.5C9.5 5 6.5 4.8 3.5 5.5v13c3-.7 6-.5 8.5 1 2.5-1.5 5.5-1.7 8.5-1v-13c-3-.7-6-.5-8.5 1ZM12 6.5v13" />,
  impressora: <path d="M7 8V3.5h10V8M7 17H4.5V9.5a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5V17H17M7 13.5h10V21H7Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  voltar: <path d="M15 5 8 12l7 7" />,
  chevron: <path d="m9 5 7 7-7 7" />,
}
export function Icone({ nome, ...p }: { nome: NomeIcone } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      {CAMINHOS[nome]}
    </svg>
  )
}

export function Botao({
  children,
  variante = 'cheio',
  ...p
}: { variante?: 'cheio' | 'contorno' | 'lido' } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...p}
      className={
        'w-full rounded-2xl px-5 py-4 text-lg font-semibold transition disabled:opacity-50 ' +
        (variante === 'cheio'
          ? 'bg-agua text-white shadow-md hover:bg-agua-escura'
          : variante === 'lido'
            ? 'border-2 border-agua bg-agua/20 text-agua-escura'
            : 'border-2 border-agua/60 bg-white/50 text-agua-escura hover:bg-white/80') +
        ' ' +
        (p.className ?? '')
      }
    >
      {children}
    </button>
  )
}
