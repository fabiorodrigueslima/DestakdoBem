import { linkWhatsApp, passosEmprestimo, regraTaxa } from '../data/site'

export function PrecisoAjuda() {
  return (
    <section id="preciso-de-ajuda" className="secao">
      <div className="container ajuda">
        <div>
          <p className="etiqueta">Preciso de ajuda</p>
          <h2>Como pegar um equipamento emprestado</h2>
          <ol className="passos">
            {passosEmprestimo.map((passo, i) => (
              <li key={passo}>
                <span className="passos__numero">{i + 1}</span>
                <span>{passo}</span>
              </li>
            ))}
          </ol>
          <p className="aviso">{regraTaxa}</p>
        </div>

        <div className="ajuda__caixa">
          <h3>Fale com a gente agora</h3>
          <p>Atendemos pelo WhatsApp. Mande uma mensagem e explique o que você precisa.</p>
          <a
            className="botao botao--whatsapp botao--grande"
            href={linkWhatsApp(
              'Olá, Destak do Bem! Preciso de um equipamento emprestado. Peso: , Altura: , Idade: , Motivo: ',
            )}
            target="_blank"
            rel="noreferrer"
          >
            Pedir pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
