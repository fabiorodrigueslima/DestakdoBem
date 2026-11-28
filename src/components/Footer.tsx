import { contato, desenvolvedor, instituto, linkWhatsApp } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__conteudo">
        <div>
          <img src="/logo-redonda.svg" alt="Instituto Destak do Bem" className="footer__logo" width="120" height="120" />
          <p>
            {instituto.nome}
            <br />
            CNPJ {instituto.cnpj}
          </p>
        </div>

        <div>
          <h4>Contato</h4>
          <p>
            <a href={linkWhatsApp('Olá, Destak do Bem!')} target="_blank" rel="noreferrer">
              WhatsApp {contato.whatsappTexto}
            </a>
            <br />
            <a href={`https://www.instagram.com/${contato.instagram}/`} target="_blank" rel="noreferrer">
              Instagram @{contato.instagram}
            </a>
            <br />
            <a href={`https://www.facebook.com/${contato.facebook}/`} target="_blank" rel="noreferrer">
              Facebook
            </a>
            {contato.email && (
              <>
                <br />
                <a href={`mailto:${contato.email}`}>{contato.email}</a>
              </>
            )}
          </p>
        </div>

        <div>
          <h4>Endereço</h4>
          <p>
            {contato.endereco}
            <br />
            {contato.horario}
          </p>
        </div>
      </div>

      <div className="container footer__base">
        <span>© {new Date().getFullYear()} Destak do Bem. Feito com amor em São Sebastião.</span>
        <span>
          Site desenvolvido por{' '}
          <a href={desenvolvedor.site} target="_blank" rel="noreferrer">
            {desenvolvedor.nome}
          </a>
        </span>
      </div>
    </footer>
  )
}
