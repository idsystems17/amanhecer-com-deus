import { Etiqueta, Vidro } from './ui'
import { VERSOES, escolherVersao, useVersao } from './lerOnline'

const PASSOS = [
  ['Respire e comece com uma oração curta', 'Peça entendimento do seu jeito, em uma frase já basta.'],
  ['Abra a Bíblia na leitura do dia', 'Pode ser a sua Bíblia de papel ou tocar na leitura para abrir no celular.'],
  ['Leia com calma', 'Não precisa entender tudo na primeira vez. Seguir adiante também é ler.'],
  ['Guarde uma frase', 'Marque ou anote o trecho que tocou você.'],
  ['Marque o dia como lido', 'Pronto. Amanhã tem mais.'],
]

export function ComoLer() {
  const versao = useVersao()
  return (
    <div className="space-y-4">
      <h2 className="titulo text-4xl">Como ler</h2>

      <Vidro className="space-y-4 p-5">
        {PASSOS.map(([titulo, texto], i) => (
          <div key={titulo} className="flex gap-3">
            <span className="titulo grid h-8 w-8 shrink-0 place-items-center rounded-full bg-agua text-lg text-white">{i + 1}</span>
            <div>
              <p className="font-bold">{titulo}</p>
              <p className="text-sm leading-relaxed text-plano-suave">{texto}</p>
            </div>
          </div>
        ))}
      </Vidro>

      <Vidro className="space-y-3 p-5">
        <h3 className="titulo text-2xl">Como é cada dia</h3>
        <p className="text-sm leading-relaxed text-plano-suave">Todo dia tem leituras de três tipos, para você nunca ler só trecho pesado:</p>
        <div className="flex flex-wrap gap-2">
          <Etiqueta tipo="at">Antigo Testamento</Etiqueta>
          <Etiqueta tipo="nt">Novo Testamento</Etiqueta>
          <Etiqueta tipo="poesia">Salmos e Provérbios</Etiqueta>
        </div>
        <p className="text-sm leading-relaxed">
          Nos livros mais difíceis, como Levítico, o dia traz menos capítulos do Antigo Testamento e sempre vem acompanhado de algo mais leve.
        </p>
      </Vidro>

      <Vidro className="space-y-2 p-5">
        <h3 className="titulo text-2xl">Perdeu um dia? Tudo bem.</h3>
        <p className="text-sm leading-relaxed">
          Esquecer um dia por semana não zera a sua sequência: é o dia de perdão. E dá para ler e marcar os dias atrasados quando quiser.
        </p>
      </Vidro>

      <Vidro className="space-y-2 p-5">
        <h3 className="titulo text-2xl">Antes de cada livro</h3>
        <p className="text-sm leading-relaxed">
          Quando um livro novo começa, aparece um cartão curto com o que esperar dele. Você encontra os cartões nos dias de início, dentro de cada mês.
        </p>
      </Vidro>

      <Vidro className="space-y-3 p-5">
        <h3 className="titulo text-2xl">Versão da Bíblia no celular</h3>
        <p className="text-sm leading-relaxed text-plano-suave">Ao tocar numa leitura, o capítulo abre no app Bíblia (YouVersion) nesta versão.</p>
        <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Versão da Bíblia">
          {VERSOES.map((v) => (
            <button
              key={v.sigla}
              role="radio"
              aria-checked={versao === v.sigla}
              onClick={() => escolherVersao(v.sigla)}
              className={'rounded-xl border-2 px-1 py-3 text-sm font-semibold transition ' + (versao === v.sigla ? 'border-agua bg-agua text-white' : 'border-agua/40 bg-white/60 text-agua-escura')}
            >
              {v.sigla}
            </button>
          ))}
        </div>
      </Vidro>
    </div>
  )
}
