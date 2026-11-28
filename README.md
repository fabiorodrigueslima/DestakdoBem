<div align="center">

<img src="public/logo-redonda.png" alt="Logo do Instituto Destak do Bem" width="140" />

# Site do Instituto Destak do Bem

Site institucional de um projeto social de **São Sebastião (DF)** que, desde 2014, empresta e reforma cadeiras de rodas, cadeiras de banho, muletas e andadores, além de doar cestas básicas, roupas e brinquedos.

🌐 **Veja no ar:** [destak-do-bem.vercel.app](https://destak-do-bem.vercel.app)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

<img src="docs/print-do-site.png" alt="Print do site no computador e no celular" width="900" />

</div>

---

## 💡 Sobre o projeto

O **Instituto Destak do Bem** nasceu em 2014, quando o fundador, Maxwell Costa, conheceu no hospital um paciente que não podia voltar para casa por não ter uma cadeira de rodas. Hoje o instituto já alcançou **mais de 20 mil pessoas** no Distrito Federal.

O site foi criado como **trabalho voluntário** com três objetivos:

1. **Mostrar o trabalho** do instituto: história, ações e fotos.
2. **Conseguir doações**, com o Pix no CNPJ e a lista de itens que eles precisam.
3. **Atrair empresas parceiras**, com um formulário que leva o contato direto para o WhatsApp.

## ✨ O que o site tem

- **Página única** com menu que leva direto a cada parte
- **Nossa história**, com a origem do projeto e um reconhecimento recebido
- **Passo a passo** para pedir um equipamento emprestado
- **Galeria** com fotos das ações (ela só aparece quando tem foto)
- **Doação por Pix**, com botão "Copiar chave" e um aviso contra golpes
- **Formulário para empresas**, que monta a mensagem e abre o WhatsApp
- **Botão flutuante** do WhatsApp
- **Funciona bem no celular** (layout responsivo)

## 🛠️ Tecnologias

| Tecnologia | Para que serve |
|---|---|
| **React 19** | Monta as telas do site em partes (componentes) |
| **TypeScript** | Ajuda a evitar erros no código |
| **Vite** | Roda o site no computador e prepara a versão final |
| **CSS puro** | Visual do site, com as cores da logo |
| **Fontsource** | A fonte Nunito guardada no próprio site |
| **Vercel** | Hospedagem; atualiza o site a cada `git push` |

## 🔒 Segurança

- **Cabeçalhos de segurança** no `vercel.json`: CSP, HSTS, X-Frame-Options, Referrer-Policy e Permissions-Policy
- **Nenhum código de fora**: fontes e imagens ficam no próprio site
- **Nenhum dado guardado**: o formulário só abre o WhatsApp, e o site não tem banco de dados
- **Fotos sem localização (GPS)** e sem pessoas atendidas expostas
- Arquivo [`security.txt`](public/.well-known/security.txt) para quem quiser avisar sobre algum problema de segurança

## 📁 Como o projeto está organizado

```
src/
├── data/site.ts        ← TEXTOS, NÚMEROS, CONTATOS, PIX E FOTOS (edite aqui)
├── components/         ← cada parte do site (Header, Hero, Sobre, Galeria...)
├── index.css           ← visual e cores
└── main.tsx            ← ponto de partida do React
public/
├── galeria/            ← fotos da galeria
└── logo-redonda.svg    ← logo
vercel.json             ← regras de segurança da hospedagem
```

> 💡 **Para mudar um texto, número, contato ou foto, edite só o arquivo `src/data/site.ts`.** Não precisa mexer nos componentes.

## ▶️ Como rodar no seu computador

Você precisa ter o [Node.js](https://nodejs.org) instalado.

```bash
# 1. Baixar o projeto
git clone https://github.com/fabiorodrigueslima/DestakdoBem.git
cd DestakdoBem

# 2. Instalar as dependências
npm install

# 3. Rodar o site (abre em http://localhost:5173)
npm run dev
```

Outros comandos:

```bash
npm run build     # prepara a versão final na pasta dist/
npm run preview   # mostra a versão final no computador
npm run lint      # procura erros no código
```

## 📸 Como colocar uma foto nova

1. Coloque a foto em `public/galeria/` (de preferência com até 1000px de largura).
2. Em `src/data/site.ts`, na lista `galeria`, adicione uma linha:
   ```ts
   { foto: '/galeria/nome-da-foto.jpg', legenda: 'O que aparece na foto' },
   ```
3. Envie para o GitHub: `git add .`, `git commit -m "nova foto"`, `git push`.

> ⚠️ Só publique fotos de pessoas atendidas (principalmente crianças) **com autorização**.

## 💛 Como ajudar o Destak do Bem

- **Pix (CNPJ):** 57.145.049/0001-50, em nome de *Instituto Destak do Bem*
- **WhatsApp:** (61) 98612-8058
- **Instagram:** [@destakdobem](https://www.instagram.com/destakdobem/)

---

<div align="center">

Desenvolvido com ❤️ por **[Fabio Rodrigues Dev](https://fabiorodriguesdev.com.br)**  
📧 contato.fabiorodriguesdev@gmail.com

</div>
