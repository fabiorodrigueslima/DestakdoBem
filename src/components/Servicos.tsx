import { servicos } from '../data/site'

export function Servicos() {
  return (
    <section id="servicos" className="secao secao--clara">
      <div className="container">
        <p className="etiqueta">O que fazemos</p>
        <h2>Ajuda que chega de verdade</h2>
        <div className="cards">
          {servicos.map((s) => (
            <article key={s.titulo} className="card">
              <span className="card__icone" aria-hidden="true">
                {s.icone}
              </span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
