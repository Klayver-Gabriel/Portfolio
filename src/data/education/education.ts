import type { Education } from '@/domain/types/portfolio';

export const educationData: Education[] = [
  {
    id: 'bsc-computer-science',
    institution: {
      'pt-BR': 'IFCE — Instituto Federal do Ceará (Campus Maracanaú)',
      en: 'IFCE — Federal Institute of Ceará (Maracanaú Campus)',
    },
    degree: {
      'pt-BR': 'Bacharelado em Ciência da Computação',
      en: 'B.Sc. in Computer Science',
    },
    field: {
      'pt-BR': 'Ciência da Computação',
      en: 'Computer Science',
    },
    period: {
      'pt-BR': 'Em andamento · Conclusão prevista em 2027',
      en: 'In progress · Expected graduation in 2027',
    },
    status: 'in_progress',
    description: {
      'pt-BR':
        'Formação acadêmica em Ciência da Computação no IFCE - Campus Maracanaú, com atuação complementar como bolsista de pesquisa em Inteligência Artificial e IA Explicável (XAI) no LASIC/IFCE.',
      en: 'Undergraduate Computer Science degree at IFCE - Maracanaú Campus, complemented by research fellowship experience in Artificial Intelligence and Explainable AI (XAI) at LASIC/IFCE.',
    },
    highlights: {
      'pt-BR': [
        'Bolsista de Pesquisa em Inteligência Artificial e XAI no Laboratório de Sistemas e Inteligência Computacional (LASIC/IFCE).',
        'Ênfase em Inteligência Artificial, Deep Learning, Visão Computacional e Engenharia de Software.',
      ],
      en: [
        'Research Fellow in Artificial Intelligence and XAI at the Laboratory of Systems and Computational Intelligence (LASIC/IFCE).',
        'Emphasis on Artificial Intelligence, Deep Learning, Computer Vision, and Software Engineering.',
      ],
    },
    order: 1,
  },
];
