import type { Education } from '@/domain/types/portfolio';

export const educationData: Education[] = [
  {
    id: 'bsc-computer-science',
    institution: {
      'pt-BR': 'Ciência da Computação (Graduação em andamento)',
      en: 'Computer Science (Undergraduate — In Progress)',
    },
    degree: {
      'pt-BR': 'Graduação em Ciência da Computação',
      en: 'B.Sc. in Computer Science',
    },
    field: {
      'pt-BR': 'Ciência da Computação',
      en: 'Computer Science',
    },
    period: {
      'pt-BR': 'Em curso',
      en: 'In progress',
    },
    status: 'in_progress',
    description: {
      'pt-BR':
        'Formação acadêmica em fundamentos da computação, algoritmos, estruturas de dados, engenharia de software, inteligência artificial e processamento digital de imagens, aliada à atuação como pesquisador científico no IFCE.',
      en: 'Academic training in computing foundations, algorithms, data structures, software engineering, artificial intelligence, and digital image processing, complemented by scientific research at IFCE.',
    },
    highlights: {
      'pt-BR': [
        'Ênfase em Inteligência Artificial, Machine Learning e Visão Computacional.',
        'Integração entre teoria computacional e pesquisa aplicada.',
      ],
      en: [
        'Emphasis on Artificial Intelligence, Machine Learning, and Computer Vision.',
        'Integration between computing theory and applied scientific research.',
      ],
    },
    order: 1,
  },
];
