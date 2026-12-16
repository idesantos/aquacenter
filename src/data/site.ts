// Dados institucionais — fonte única. Tudo que aparece em mais de uma página mora aqui.

export const site = {
  nome: 'Aquacenter Vila Guilherme',
  nomeCurto: 'Aquacenter',
  slogan: 'Uma academia para toda a família',
  descricao:
    'Temos 2 piscinas aquecidas, metodologia própria validada há mais de 20 anos no mercado, sala de musculação e pilates climatizada e aulas de ginástica coletiva.',
  endereco: {
    rua: 'Av. Angelina, 755',
    bairro: 'Vila Guilherme',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '02077-000',
    lat: -23.49885,
    lng: -46.5971434,
  },
  telefone: { exibicao: '(11) 2901-1991', link: 'tel:+551129011991' },
  // rastreio: link curto do SGA (pedido do Ide em 16/12/2026) — conta o clique e manda pro WhatsApp.
  whatsapp: {
    exibicao: '(11) 91105-8824',
    numero: '5511911058824',
    rastreio: 'https://sga.simbium.com/r/Mi2CMMmj',
  },
  email: 'aquacenter.vilaguilherme@gmail.com',
  instagram: 'https://www.instagram.com/aquacentervilaguilherme/',
  facebook: 'https://www.facebook.com/aquacentervilaguilherme',
  mapsRota:
    'https://www.google.com/maps/dir/?api=1&destination=Av.+Angelina,+755+-+Vila+Guilherme,+S%C3%A3o+Paulo+-+SP,+02077-000',
  mapsEmbed:
    'https://maps.google.com/maps?q=Av.%20Angelina%2C%20755%20-%20Vila%20Guilherme%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002077-000&t=m&z=16&output=embed&iwloc=near',
};

// Funcionamento: dia da semana (0 = domingo) → [abre, fecha] em minutos.
export const funcionamento = {
  linhas: [
    { dias: 'Segunda a Sexta', horario: '06:30 às 22:00' },
    { dias: 'Sábado', horario: '08:00 às 12:00' },
    { dias: 'Domingo', horario: 'Fechado' },
  ],
  porDia: {
    0: null,
    1: [390, 1320],
    2: [390, 1320],
    3: [390, 1320],
    4: [390, 1320],
    5: [390, 1320],
    6: [480, 720],
  } as Record<number, [number, number] | null>,
};

// Todo botão de WhatsApp passa pelo link de rastreio do SGA.
export function whatsappLink() {
  return site.whatsapp.rastreio;
}

// Só o formulário do contato abre o WhatsApp direto, para levar o que a pessoa preencheu.
export function whatsappComTexto(texto: string) {
  return `https://api.whatsapp.com/send?phone=${site.whatsapp.numero}&text=${encodeURIComponent(texto)}`;
}

export const diferenciaisAcademia = [
  'Metodologia Aquativa, própria e validada há mais de 20 anos',
  'Profissionais qualificados em todas as modalidades',
  'Duas piscinas aquecidas, uma para adultos e outra para crianças',
  'Espaço da piscina com pé-direito alto, proporcionando amplitude e conforto',
  'Sala de musculação e pilates climatizada',
  'Aulas de ginástica coletiva',
  '3 vestiários com duchas aquecidas',
  'Estacionamento com manobrista',
];

export const sobre = {
  titulo: 'Uma academia para toda a família!',
  lead: 'Na água ou fora dela, a Aquacenter tem aula para cada fase da vida, com atendimento personalizado e profissionais qualificados.',
  paragrafos: [
    'Temos 2 piscinas aquecidas o ano inteiro, uma para adultos e outra só para crianças, num espaço amplo e de pé-direito alto. Na natação, seguimos a Metodologia Aquativa, uma metodologia própria validada há mais de 20 anos no mercado.',
    'Fora da piscina, a sala de musculação e pilates é climatizada e pensada para o atendimento personalizado, com poucos alunos por professor. Na sala de ginástica, as aulas coletivas oferecem diversas opções para quem gosta de treinar em grupo. E, para o pós-treino, são 3 vestiários com duchas aquecidas.',
  ],
  estrutura: [
    { icone: 'thermo', titulo: '2 piscinas aquecidas', texto: 'Piscina adulta e piscina infantil separadas, aquecidas o ano inteiro.', href: '/natacao-adulto/' },
    { icone: 'medal', titulo: 'Metodologia Aquativa', texto: 'Metodologia própria de aprendizagem, validada há mais de 20 anos.', href: '/metodo/' },
    { icone: 'users', titulo: 'Musculação e pilates', texto: 'Sala climatizada, com poucos alunos por professor.', href: '/musculacao/' },
    { icone: 'wave', titulo: 'Ginástica coletiva', texto: 'Aulas em grupo na sala de ginástica, com várias opções.', href: '/ginastica-2/' },
  ],
  missao:
    'Oferecer o que há de melhor na prática e aprendizagem de esportes aquáticos, ou apenas para relaxamento e diversão.',
  valores: [
    'Atendimento de qualidade',
    'Pontualidade',
    'Ambiente agradável e familiar',
    'Respeito aos alunos e atendimento humanizado',
  ],
};

export const planos = [
  { nome: 'Adulto piscina', destaque: 'Pode tudo', publico: 'Adulto' },
  { nome: 'Adulto musculação e ginástica', destaque: 'Academia completa', publico: 'Adulto' },
  { nome: 'Natação infantil', destaque: '2x na semana', publico: 'Infantil' },
  { nome: 'Natação bebê', destaque: 'Horários livres', publico: 'Bebê' },
];
