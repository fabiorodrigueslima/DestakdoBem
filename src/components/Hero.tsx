import { instituto, numeros } from '../data/site'

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__conteudo">
        <p className="etiqueta">Projeto social em São Sebastião — DF, desde {instituto.fundacao}</p>
        <h1>
          Ninguém deveria ficar parado por <span className="destaque">falta de uma cadeira de rodas.</span>
        </h1>
        <p className="hero__texto">
          O Destak do Bem empresta equipamentos de mobilidade e doa alimentos, roupas e brinquedos para
          famílias que precisam. Tudo feito por voluntários, sem ajuda do governo.
        </p>
        <div className="hero__botoes">
          <a href="#como-ajudar" className="botao botao--primario botao--grande">
            Quero ajudar
          </a>
          <a href="#preciso-de-ajuda" className="botao botao--contorno botao--grande">
            Preciso de um equipamento
          </a>
        </div>
      </div>

      <div className="container">
        <ul className="numeros">
          {numeros.map((n) => (
            <li key={n.rotulo}>
              <strong>{n.valor}</strong>
              <span>{n.rotulo}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
