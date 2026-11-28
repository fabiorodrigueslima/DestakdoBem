import { useState } from 'react'
import { itensDoacao, linkWhatsApp, pix } from '../data/site'

export function ComoAjudar() {
  const [copiado, setCopiado] = useState(false)

  async function copiarPix() {
    try {
      await navigator.clipboard.writeText(pix.chaveCopiar)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      // Se o navegador não deixar copiar, a pessoa copia na mão
    }
  }

  return (
    <section id="como-ajudar" className="secao secao--escura">
      <div className="container">
        <p className="etiqueta etiqueta--clara">Como ajudar</p>
        <h2>Sua ajuda mantém o projeto de pé</h2>
        <p className="subtitulo">
          O Destak do Bem não recebe dinheiro do governo. Cada doação vira cadeira reformada, cesta básica
          e esperança.
        </p>

        <div className="cards cards--3">
          <article className="card card--escuro">
            <h3>💸 Doe por Pix</h3>
            <p className="pix__chave">{pix.chave}</p>
            <p className="pix__info">
              Chave {pix.tipo} • {pix.titular}
            </p>
            <p className="pix__alerta">
              🛡️ Antes de confirmar, veja se no app do banco aparece o nome <strong>{pix.titular}</strong>.
              Se aparecer outro nome, não pague e avise a gente.
            </p>
            <button className="botao botao--primario" onClick={copiarPix}>
              {copiado ? 'Chave copiada! ✓' : 'Copiar chave Pix'}
            </button>
          </article>

          <article className="card card--escuro">
            <h3>📦 Doe itens</h3>
            <ul className="lista">
              {itensDoacao.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              className="botao botao--contorno-claro"
              href={linkWhatsApp('Olá! Quero doar itens para o Destak do Bem.')}
              target="_blank"
              rel="noreferrer"
            >
              Combinar entrega
            </a>
          </article>

          <article className="card card--escuro">
            <h3>🙋 Seja voluntário</h3>
            <p>
              Ajude nas entregas, na reforma das cadeiras, nas redes sociais ou nas ações com as famílias.
              Qualquer hora que você puder doar já faz diferença.
            </p>
            <a
              className="botao botao--contorno-claro"
              href={linkWhatsApp('Olá! Quero ser voluntário no Destak do Bem.')}
              target="_blank"
              rel="noreferrer"
            >
              Quero ser voluntário
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
