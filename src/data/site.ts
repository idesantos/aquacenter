// Dados institucionais — fonte única. Tudo que aparece em mais de uma página mora aqui.

export const site = {
  nome: 'Aquacenter Vila Guilherme',
  nomeCurto: 'Aquacenter',
  desde: 1991,
  slogan: 'Uma academia para toda a família',
  descricao:
    'A Aquacenter atua no ramo esportivo desde 1991, atendendo ao público de todas as idades, com profissionais qualificados e atendimento personalizado. Nossas piscinas são aquecidas o ano inteiro e em ambiente amplo garantindo conforto para os nossos alunos.',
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
  whatsapp: { exibicao: '(11) 91105-8824', numero: '5511911058824' },
  email: 'contato@aquacentervilaguilherme.com.br',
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

export const MSG_AULA_GRATIS =
  'Olá! Gostaria de mais informação sobre dias e horários disponíveis para minha aula grátis';

export function whatsappLink(mensagem: string = MSG_AULA_GRATIS) {
  return `https://api.whatsapp.com/send?phone=${site.whatsapp.numero}&text=${encodeURIComponent(mensagem)}`;
}

export const diferenciaisAcademia = [
  'Know-how de mais de 30 anos no mercado',
  'Estacionamento com manobrista',
  'Metodologia Gustavo Borges',
  'Espaço da piscina com pé-direito alto, proporcionando amplitude e conforto',
  'Duas piscinas, uma para adultos e outra para crianças',
  '2 professores por piscina',
  'Vestiário infantil',
  'Vestiários adultos com mais de 50 armários',
  'Duchas aquecidas',
];

export const sobre = {
  titulo: 'Uma academia para toda a família!',
  paragrafos: [
    'A Aquacenter atua no ramo esportivo desde 1991, atendendo ao público de todas as idades, com profissionais qualificados e atendimento personalizado. Nossas piscinas são aquecidas o ano inteiro e em ambiente amplo garantindo conforto para os nossos alunos. Temos vestiários masculino, feminino e infantil.',
    'Nossa sala de musculação é pensada para atendimento personalizado, trabalhamos com poucos alunos por professor e também temos uma sala de ginástica com diversas opções de aulas.',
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

export const convenios = {
  texto:
    'Oferecemos descontos especiais para grupo de empresas, condomínios e colégios em alguns horários específicos. Transporte ida e volta com perua escolar credenciada. Forme seu grupo e seja um dos nossos parceiros.',
  publicos: ['Empresas', 'Condomínios', 'Colégios'],
};
