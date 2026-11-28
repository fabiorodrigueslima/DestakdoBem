import { anosDeProjeto, instituto, pessoasAlcancadas, reconhecimentos } from '../data/site'

const atuacao = [
  'Cadeiras de rodas',
  'Cadeiras de banho',
  'Muletas e bengalas',
  'Andadores',
  'Cestas básicas',
  'Roupas e brinquedos',
]

// História oficial enviada pelo Maxwell (nov/2026)
export function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container sobre">
        <div className="sobre__imagem">
          <img
            src="/sobre-maxwell.jpg"
            alt="Maxwell Costa, fundador, na sede do Instituto Destak do Bem com cadeiras de rodas"
          />
        </div>

        <div>
          <p className="etiqueta">Nossa história</p>
          <h2>{anosDeProjeto} anos fazendo o bem</h2>

          <p className="sobre__intro">
            O <strong>{instituto.nome}</strong> nasceu em {instituto.fundacao}, de um sonho de transformar
            vidas por meio da solidariedade. Idealizado por <strong>{instituto.fundador}</strong>, o projeto
            surgiu do desejo de ajudar pessoas em situação de vulnerabilidade social, especialmente pessoas
            com deficiência (PCDs) e famílias de baixa renda.
          </p>

          <h3 className="sobre__subtitulo">Como tudo começou</h3>
          <p>
            Maxwell estava internado no Hospital Regional do Paranoá quando conheceu um paciente que não
            podia voltar para casa por não ter dinheiro para comprar uma cadeira de rodas. Ao sair do
            hospital, comprou quatro cadeiras e começou a emprestar para quem precisava.
          </p>

          <h3 className="sobre__subtitulo">De um gesto a um trabalho reconhecido</h3>
          <p>
            O que começou como uma iniciativa de amor ao próximo cresceu e se tornou um trabalho social
            reconhecido. Realizamos doações, empréstimos e a recuperação de equipamentos de mobilidade:
          </p>
          <ul className="selos">
            {atuacao.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Em {anosDeProjeto} anos de história, o Destak do Bem já alcançou{' '}
            <strong>mais de {pessoasAlcancadas} pessoas</strong>, levando esperança, dignidade e apoio a
            quem mais precisa no Distrito Federal. E esse número não para de crescer!
          </p>

          <blockquote className="citacao">
            Nossa maior conquista não está apenas nos números, e sim em cada vida que conseguimos ajudar.
            Porque fazer o bem sempre foi e continuará sendo a nossa marca!
          </blockquote>

          <p>
            A trajetória do Destak do Bem é construída por muitas mãos: parceiros, voluntários e pessoas que
            acreditam que a solidariedade transforma vidas.
          </p>

          {reconhecimentos.length > 0 && (
            <ul className="reconhecimentos">
              {reconhecimentos.map((r) => (
                <li key={r}>🏅 {r}</li>
              ))}
            </ul>
          )}

          <p className="sobre__fecho">Nossa história é você! ♥</p>

          <p className="sobre__cnpj">Associação sem fins lucrativos • CNPJ {instituto.cnpj}</p>
        </div>
      </div>
    </section>
  )
}
