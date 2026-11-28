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
  // O endereço completo só vai no WhatsApp, até o Maxwell autorizar mostrar no site
  endereco: 'São Sebastião — DF', // CONFIRMAR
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

// Pix — hoje está no nome do Maxwell (pessoa física).
// Quando o instituto tiver Pix no CNPJ, troque aqui.
export const pix = {
  chave: '61986128058',
  tipo: 'Celular',
  titular: 'Maxwell C. Pereira', // CONFIRMAR / trocar pelo CNPJ quando tiver
}

// Números de impacto
// Só números que saíram em reportagens. Quando o Maxwell passar
// os números atuais, troque aqui.
export const numeros = [
  { valor: String(anosDeProjeto), rotulo: 'anos fazendo o bem' },
  { valor: '+4 mil', rotulo: 'pessoas já ajudadas' },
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

// Galeria — coloque as fotos em public/galeria/ e liste aqui.
// Enquanto não tiver fotos, aparecem quadros de exemplo.
export const galeria: { foto?: string; legenda: string }[] = [
  { legenda: 'Entrega de cadeira de rodas' },
  { legenda: 'Distribuição de cestas básicas' },
  { legenda: 'Ação de Natal com as crianças' },
  { legenda: 'Reforma dos equipamentos' },
  { legenda: 'Equipe de voluntários' },
  { legenda: 'Doação de roupas' },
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
