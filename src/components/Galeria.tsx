import { contato, galeria } from '../data/site'

export function Galeria() {
  return (
    <section id="galeria" className="secao secao--clara">
      <div className="container">
        <p className="etiqueta">Nossas ações</p>
        <h2>O bem que já fizemos</h2>
        <div className="galeria">
          {galeria.map((item) => (
            <figure key={item.legenda} className="galeria__item">
              {item.foto ? (
                <img src={item.foto} alt={item.legenda} loading="lazy" />
              ) : (
                <div className="galeria__vazio" aria-hidden="true">
                  Foto em breve
                </div>
              )}
              <figcaption>{item.legenda}</figcaption>
            </figure>
          ))}
        </div>
        <p className="centro">
          <a
            href={`https://www.instagram.com/${contato.instagram}/`}
            target="_blank"
            rel="noreferrer"
            className="botao botao--contorno"
          >
            Veja mais no Instagram @{contato.instagram}
          </a>
        </p>
      </div>
    </section>
  )
}
