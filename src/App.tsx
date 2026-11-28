import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Sobre } from './components/Sobre'
import { Servicos } from './components/Servicos'
import { PrecisoAjuda } from './components/PrecisoAjuda'
import { Galeria } from './components/Galeria'
import { ComoAjudar } from './components/ComoAjudar'
import { SejaParceiro } from './components/SejaParceiro'
import { Footer } from './components/Footer'
import { linkWhatsApp } from './data/site'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <PrecisoAjuda />
        <Galeria />
        <ComoAjudar />
        <SejaParceiro />
      </main>
      <Footer />

      {/* Botão flutuante do WhatsApp */}
      <a
        className="whatsapp-flutuante"
        href={linkWhatsApp('Olá, Destak do Bem!')}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
      >
        💬
      </a>
    </>
  )
}

export default App
