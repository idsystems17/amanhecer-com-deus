import { LIVROS } from './livros'
import { Vidro } from './ui'

/** "O que esperar deste livro". Levítico é o destaque. */
export function CartaoLivro({ nome }: { nome: string }) {
  const livro = LIVROS[nome]
  if (!livro) return null
  const destaque = nome === 'Levítico'
  return (
    <Vidro className={'p-5 ' + (destaque ? '!border-pessego/60 !bg-[rgba(255,236,190,0.7)]' : '')}>
      <p className={'text-xs font-bold uppercase tracking-wider ' + (destaque ? 'text-pessego-escuro' : 'text-agua-escura')}>
        {destaque ? 'Aqui muita gente para. Você não vai.' : 'O que esperar deste livro'}
      </p>
      <h3 className="titulo mt-1 text-3xl">{nome}</h3>
      <p className="mt-2 leading-relaxed">{livro.resumo}</p>
      <p className="mt-4 text-sm font-bold">{destaque ? 'Por que ele existe e o que observar' : 'O que observar'}</p>
      <ul className="mt-1 list-disc space-y-1.5 pl-5">
        {livro.observar.map((o) => (
          <li key={o} className="leading-relaxed">{o}</li>
        ))}
      </ul>
    </Vidro>
  )
}
