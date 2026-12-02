import type { SkillCategory } from '@/domain/types/portfolio';

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    name: {
      'pt-BR': 'Inteligência Artificial e Machine Learning',
      en: 'Artificial Intelligence & Machine Learning',
    },
    description: {
      'pt-BR': 'Fundamentos de aprendizado, representações semânticas, modelos neurais e reranking.',
      en: 'Learning fundamentals, semantic representations, neural architectures, and reranking.',
    },
    order: 1,
  },
  {
    id: 'cv-ip',
    name: {
      'pt-BR': 'Visão Computacional e Processamento de Imagens',
      en: 'Computer Vision & Image Processing',
    },
    description: {
      'pt-BR': 'Segmentação anatômica, análise de contornos, comparação de formas e imagens médicas.',
      en: 'Anatomical segmentation, contour analysis, shape matching, and medical imaging.',
    },
    order: 2,
  },
  {
    id: 'software-dev',
    name: {
      'pt-BR': 'Desenvolvimento de Software',
      en: 'Software Development',
    },
    description: {
      'pt-BR': 'Linguagens, frameworks de API e bibliotecas científicas para construção de sistemas.',
      en: 'Languages, API frameworks, and scientific computing libraries for building systems.',
    },
    order: 3,
  },
  {
    id: 'infra-tools',
    name: {
      'pt-BR': 'Infraestrutura e Ferramentas',
      en: 'Infrastructure & Tooling',
    },
    description: {
      'pt-BR': 'Persistência vetorial/relacional, filas assíncronas, armazenamento de objetos e automação.',
      en: 'Relational/vector persistence, async queues, object storage, and workflow tooling.',
    },
    order: 4,
  },
];
