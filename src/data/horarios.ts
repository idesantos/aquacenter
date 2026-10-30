// Grade transcrita da imagem de horários do site antigo (abril/2024).
// `dias` usa 0 = domingo … 6 = sábado. Quando a grade original não diz o dia,
// `dias` fica indefinido e o site não exibe dia — só usa seg–sex para destacar
// o "próximo horário" (a confirmar com a academia).

export type Turno = 'Manhã' | 'Tarde' | 'Noite';
export type Aula = { hora: string; dias?: number[]; diasTexto?: string; turma?: string };
export type Grade = {
  id: string;
  titulo: string;
  publico?: string;
  modalidades: string[]; // slugs das páginas de modalidade que mostram esta grade
  aulas?: Aula[];
  faixa?: { texto: string; dias: number[]; inicio: string; fim: string }[];
  observacoes?: string[];
};

const SEG_SEX = [1, 2, 3, 4, 5];
// Turnos como na grade original: manhã até 12:30, tarde até 17:00, noite a partir de 17:45.
const turno = (h: string): Turno => (h <= '12:30' ? 'Manhã' : h <= '17:00' ? 'Tarde' : 'Noite');

const lista = (horas: string[], extra: Partial<Aula> = {}): Aula[] => horas.map((hora) => ({ hora, ...extra }));

export const grades: Grade[] = [
  {
    id: 'natacao-infantil',
    titulo: 'Natação infantil',
    publico: 'de 4 a 12 anos',
    modalidades: ['natacao-bebe-infantil'],
    aulas: lista(['08:00', '08:45', '09:30', '10:15', '14:00', '14:45', '15:30', '16:15', '17:00', '17:45', '18:30', '19:15', '20:00']),
  },
  {
    id: 'bebes',
    titulo: 'Aulas para bebês',
    publico: '6 meses a 3 anos',
    modalidades: ['natacao-bebe-infantil'],
    aulas: [
      { hora: '11:00', turma: 'Bebê 1 e 2', dias: [2, 4, 6], diasTexto: '3ª, 5ª e sábado' },
      { hora: '16:15', turma: 'Bebê 1 e 2', dias: [2, 4], diasTexto: '3ª e 5ª' },
      { hora: '11:00', turma: 'Bebê 3', dias: [1, 3, 5], diasTexto: '2ª, 4ª e 6ª' },
      { hora: '16:15', turma: 'Bebê 3', dias: [1, 3, 5], diasTexto: '2ª, 4ª e 6ª' },
    ],
  },
  {
    id: 'natacao-adulto',
    titulo: 'Natação adulto',
    publico: 'a partir de 13 anos',
    modalidades: ['natacao-adulto'],
    aulas: lista([
      '06:30', '07:15', '08:00', '08:45', '09:30', '10:15', '11:00', '11:45', '12:30',
      '14:00', '14:45', '15:30', '16:15', '17:00', '17:45', '18:30', '19:15', '20:00', '20:45',
    ]),
    observacoes: ['Nível iniciante adulto: nos horários de hidroginástica não temos aula de natação para o nível iniciante.'],
  },
  {
    id: 'hidroginastica',
    titulo: 'Hidroginástica',
    modalidades: ['hidroginastica'],
    aulas: [
      { hora: '07:15', dias: SEG_SEX, diasTexto: '2ª a 6ª feira' },
      { hora: '08:00', dias: SEG_SEX, diasTexto: '2ª a 6ª feira' },
      { hora: '08:45', dias: [1, 2, 3, 4, 5, 6], diasTexto: '2ª a sábado' },
      { hora: '14:45', dias: SEG_SEX, diasTexto: '2ª a 6ª feira' },
      { hora: '17:00', dias: [2, 4], diasTexto: '3ª e 5ª feira' },
      { hora: '19:15', dias: [1, 3, 5], diasTexto: '2ª, 4ª e 6ª feira' },
      { hora: '20:00', dias: [2, 4], diasTexto: '3ª e 5ª feira' },
    ],
  },
  {
    id: 'musculacao',
    titulo: 'Musculação',
    modalidades: ['musculacao'],
    faixa: [
      { texto: '2ª a 6ª', dias: SEG_SEX, inicio: '06:30', fim: '22:00' },
      { texto: 'Sábados', dias: [6], inicio: '08:00', fim: '12:00' },
    ],
  },
];

export const pilatesInfo = ['Ambiente climatizado', '3 alunos por aula, maximizando resultados'];

export function turnoDe(hora: string): Turno {
  return turno(hora);
}

export function diasEfetivos(aula: Aula) {
  return aula.dias ?? SEG_SEX;
}
