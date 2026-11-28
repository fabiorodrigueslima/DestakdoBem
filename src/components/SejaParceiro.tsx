import { useState, type FormEvent } from 'react'
import { beneficiosParceiro, linkWhatsApp, parceiros } from '../data/site'

export function SejaParceiro() {
  const [form, setForm] = useState({ nome: '', empresa: '', telefone: '', ajuda: '' })

  function enviar(e: FormEvent) {
    e.preventDefault()
    // Segurança: não envia campos vazios ou só com espaços
    if (!form.nome.trim() || !form.empresa.trim() || !form.telefone.trim()) return
    const mensagem =
      `Olá, Destak do Bem! Quero ser parceiro.\n` +
      `Nome: ${form.nome}\nEmpresa: ${form.empresa}\nTelefone: ${form.telefone}\n` +
      `Como quero ajudar: ${form.ajuda}`
    window.open(linkWhatsApp(mensagem), '_blank', 'noreferrer')
  }

  return (
    <section id="parceiros" className="secao">
      <div className="container parceiro">
        <div>
          <p className="etiqueta">Para empresas</p>
          <h2>Seja uma empresa parceira do bem</h2>
          <p>
            Sua empresa pode patrocinar a reforma de cadeiras, doar cestas básicas ou apoiar o projeto todo
            mês. Em troca, mostramos para a comunidade quem está do nosso lado.
          </p>
          <ul className="lista lista--check">
            {beneficiosParceiro.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          {parceiros.length > 0 && (
            <div className="parceiros__logos">
              {parceiros.map((p) =>
                p.logo ? <img key={p.nome} src={p.logo} alt={p.nome} /> : <span key={p.nome}>{p.nome}</span>,
              )}
            </div>
          )}
        </div>

        <form className="formulario" onSubmit={enviar}>
          <h3>Fale com a gente</h3>
          <label>
            Seu nome
            <input
              required
              maxLength={80}
              autoComplete="name"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
            />
          </label>
          <label>
            Empresa
            <input
              required
              maxLength={100}
              autoComplete="organization"
              value={form.empresa}
              onChange={(e) => setForm({ ...form, empresa: e.target.value })}
            />
          </label>
          <label>
            Telefone / WhatsApp
            <input
              required
              type="tel"
              maxLength={20}
              pattern="[0-9()+\s-]{8,20}"
              title="Digite só números, por exemplo (61) 99999-9999"
              autoComplete="tel"
              value={form.telefone}
              onChange={(e) => setForm({ ...form, telefone: e.target.value })}
            />
          </label>
          <label>
            Como sua empresa quer ajudar?
            <textarea
              rows={3}
              maxLength={500}
              value={form.ajuda}
              onChange={(e) => setForm({ ...form, ajuda: e.target.value })}
            />
          </label>
          <button type="submit" className="botao botao--primario botao--grande">
            Enviar pelo WhatsApp
          </button>
          <p className="formulario__aviso">
            🔒 Seus dados não ficam guardados no site. Eles vão direto para a conversa no WhatsApp do Destak
            do Bem.
          </p>
        </form>
      </div>
    </section>
  )
}
