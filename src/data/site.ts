// =============================================================
// DADOS DO SITE — edite SÓ ESTE ARQUIVO para mudar textos,
// números, contatos e Pix. Os componentes leem tudo daqui.
//
// ⚠️ Itens marcados com "CONFIRMAR" ainda precisam ser
// confirmados com o Maxwell antes de publicar o site.
// =============================================================

export const contato = {
  // WhatsApp no formato internacional, só números (55 + DDD + número)
  whatsapp: '5561986128058',
  whatsappTexto: '(61) 98612-8058',
  instagram: 'destakdobem',
  facebook: 'destakdobem',
  email: '', // CONFIRMAR: o instituto tem e-mail?
  // Endereço que o próprio Destak divulga nos panfletos
  endereco: 'Quadra 4, Lote 38 — São José, São Sebastião — DF',
  horario: 'Atendimento com agendamento pelo WhatsApp',
}

export const instituto = {
  nome: 'Instituto Destak do Bem',
  cnpj: '57.145.049/0001-50',
  fundacao: 2014,
  fundador: 'Maxwell Costa',
}

// Calcula sozinho quantos anos o projeto tem (2014 → hoje)
export const anosDeProjeto = new Date().getFullYear() - instituto.fundacao

// Número confirmado pelo Maxwell (nov/2026)
export const pessoasAlcancadas = '20 mil'

// Pix no CNPJ do instituto (confirmado no panfleto oficial do Destak)
export const pix = {
  chave: '57.145.049/0001-50', // como aparece na tela
  chaveCopiar: '57145049000150', // só números, para colar no app do banco
  tipo: 'CNPJ',
  titular: 'Instituto Destak do Bem',
}

// Números de impacto (enviados pelo Maxwell)
export const numeros = [
  { valor: String(anosDeProjeto), rotulo: 'anos fazendo o bem' },
  { valor: `+${pessoasAlcancadas}`, rotulo: 'pessoas alcançadas' },
  { valor: 'Todo o DF', rotulo: 'atendido a partir de São Sebastião' },
  { valor: '100%', rotulo: 'trabalho voluntário' },
]

export const servicos = [
  {
    icone: '♿',
    titulo: 'Empréstimo de equipamentos',
    texto:
      'Cadeiras de rodas, cadeiras de banho, muletas, bengalas e andadores para quem não pode comprar.',
  },
  {
    icone: '🧺',
    titulo: 'Cestas básicas e marmitas',
    texto: 'Distribuição de alimentos para famílias em situação de vulnerabilidade.',
  },
  {
    icone: '👕',
    titulo: 'Roupas e brinquedos',
    texto: 'Arrecadamos e entregamos roupas e brinquedos para crianças, adultos e idosos.',
  },
  {
    icone: '🔧',
    titulo: 'Reforma dos equipamentos',
    texto: 'Cada cadeira volta revisada e limpa antes de ir para a próxima pessoa.',
  },
]

export const passosEmprestimo = [
  'Chame a gente no WhatsApp.',
  'Informe peso, altura e idade de quem vai usar.',
  'Conte o motivo e por quanto tempo vai precisar (até 6 meses).',
  'Busque o equipamento na nossa sede em São Sebastião.',
]

// CONFIRMAR: regra da taxa simbólica
export const regraTaxa =
  'Quem nunca doou ao projeto contribui com uma taxa simbólica, de acordo com a condição financeira. Famílias em extrema pobreza não pagam.'

export const itensDoacao = [
  'Cadeiras de rodas, muletas e andadores (mesmo usados)',
  'Alimentos não perecíveis',
  'Roupas e brinquedos em bom estado',
  'Ferramentas e material para reforma das cadeiras',
  'Computador usado para a parte administrativa',
]

export const beneficiosParceiro = [
  'Sua logo no site e nas redes sociais do Destak do Bem',
  'Relatório com fotos e números do que sua doação fez',
  'Ações com seus funcionários (voluntariado empresarial)',
  'Fortalece a imagem da sua empresa na comunidade',
]

// Galeria — as fotos ficam em public/galeria/.
// Para colocar uma foto nova, adicione uma linha aqui.
// Atenção: o nome do arquivo tem que ser igual, com maiúsculas e minúsculas.
export const galeria: { foto?: string; legenda: string }[] = [
  { foto: '/galeria/reforma-voluntarios.jpg', legenda: 'Voluntários reformando cadeiras de rodas' },
  { foto: '/galeria/cadeiras-prontas.jpg', legenda: 'Cadeiras prontas para empréstimo' },
  { foto: '/galeria/maxwell-consertando.jpg', legenda: 'Conserto de equipamentos na sede' },
  { foto: '/galeria/voluntarios-marmitas.jpg', legenda: 'Voluntários com as marmitas prontas' },
  { foto: '/galeria/cestas-basicas.jpg', legenda: 'Cestas básicas para as famílias' },
  { foto: '/galeria/Marmitas.jpg', legenda: 'Marmitas preparadas pelos voluntários' },
  { foto: '/galeria/acao-de-natal.jpg', legenda: 'Ação de Natal do Destak do Bem' },
  { foto: '/galeria/equipe.jpg', legenda: 'Nossa equipe de voluntários' },
  { foto: '/galeria/Cadeiras.jpg', legenda: 'Cadeira de rodas pronta para empréstimo' },
]

// Reconhecimentos que o Destak já recebeu
export const reconhecimentos = [
  'Certificado de Ouro do Rotary Club de Taguatinga (2021), pelos serviços prestados à comunidade',
]

// Empresas parceiras — adicione quando tiver
export const parceiros: { nome: string; logo?: string }[] = []

// Crédito do desenvolvedor (combinado com o Maxwell)
export const desenvolvedor = {
  nome: 'Fabio Rodrigues Dev',
  site: 'https://fabiorodriguesdev.com.br',
}

export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`
}
