import { useState } from 'react'
import { Logo } from './Logo'

const links = [
  { href: '#sobre', texto: 'Quem somos' },
  { href: '#servicos', texto: 'O que fazemos' },
  { href: '#preciso-de-ajuda', texto: 'Preciso de ajuda' },
  { href: '#galeria', texto: 'Nossas ações' },
  { href: '#parceiros', texto: 'Empresas' },
]

export function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="header">
      <div className="container header__conteudo">
        <a href="#inicio" className="logo-link" aria-label="Destak do Bem — início">
          <Logo />
        </a>

        <button
          className="menu-botao"
          aria-label="Abrir menu"
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? '✕' : '☰'}
        </button>

        <nav className={`nav ${aberto ? 'nav--aberto' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setAberto(false)}>
              {link.texto}
            </a>
          ))}
          <a href="#como-ajudar" className="botao botao--primario" onClick={() => setAberto(false)}>
            Quero doar
          </a>
        </nav>
      </div>
    </header>
  )
}
