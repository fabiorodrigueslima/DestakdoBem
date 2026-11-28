import { anosDeProjeto, instituto } from '../data/site'

const atuacao = [
  'Cadeiras de rodas',
  'Cadeiras de banho',
  'Muletas e bengalas',
  'Cestas básicas',
  'Roupas',
  'Brinquedos',
]

export function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container sobre">
        {/* Quando tiver uma foto do Maxwell ou da equipe, troque o src abaixo */}
        <div className="sobre__imagem">
          <img src="/logo-redonda.svg" alt="Logo do Instituto Destak do Bem" />
        </div>

        <div>
          <p className="etiqueta">Quem somos</p>
          <h2>Há {anosDeProjeto} anos devolvendo movimento e dignidade</h2>

          <p className="sobre__intro">
            O <strong>{instituto.nome}</strong> é um projeto social sem fins lucrativos de São Sebastião,
            no Distrito Federal. Emprestamos equipamentos de mobilidade e levamos alimento, roupa e carinho
            para quem mais precisa.
          </p>

          <h3 className="sobre__subtitulo">Como tudo começou</h3>
          <p>
            Em {instituto.fundacao}, {instituto.fundador} estava internado no Hospital Regional do Paranoá
            quando conheceu um paciente que não podia voltar para casa. O motivo: ele não tinha dinheiro para
            comprar uma cadeira de rodas.
          </p>
          <p>
            Maxwell resolveu ajudar. Ao sair do hospital, comprou quatro cadeiras de rodas e começou a
            emprestar para quem precisava, divulgando pelas redes sociais. Um gesto simples, que virou o
            Destak do Bem.
          </p>

          <h3 className="sobre__subtitulo">O que fazemos hoje</h3>
          <p>
            Reformamos e emprestamos equipamentos para pessoas de todo o DF que não têm condições de comprar.
            Cada cadeira que volta é consertada e limpa antes de ajudar a próxima pessoa. Nossa ajuda inclui:
          </p>
          <ul className="selos">
            {atuacao.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <blockquote className="citacao">
            “Eu sempre tive o sonho de criar um projeto social.”
            <cite>— {instituto.fundador}, fundador</cite>
          </blockquote>

          <p className="sobre__cnpj">
            Associação sem fins lucrativos • CNPJ {instituto.cnpj}
          </p>
        </div>
      </div>
    </section>
  )
}
