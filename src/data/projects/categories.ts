import type { ProjectCategory, TechnicalArea } from '@/domain/types/portfolio';

/**
 * Categorias de projetos configuráveis.
 * Adicione novas categorias aqui sem modificar os componentes de interface.
 */
export const projectCategories: ProjectCategory[] = [
  {
    id: 'own-product',
    name: {
      'pt-BR': 'Produtos próprios',
      en: 'Own Products',
    },
    description: {
      'pt-BR': 'Sistemas concebidos e desenvolvidos sob propriedade intelectual própria.',
      en: 'Systems conceived and built under personal intellectual ownership.',
    },
    order: 1,
  },
  {
    id: 'research-rd',
    name: {
      'pt-BR': 'Pesquisa e desenvolvimento técnico',
      en: 'Research & Technical R&D',
    },
    description: {
      'pt-BR': 'Projetos de investigação científica aplicada, algoritmos e experimentação.',
      en: 'Applied scientific research, algorithmic investigation, and experimental systems.',
    },
    order: 2,
  },
  {
    id: 'third-party',
    name: {
      'pt-BR': 'Experiência em projetos de terceiros',
      en: 'Third-Party Project Experience',
    },
    description: {
      'pt-BR': 'Atuação técnica e de pesquisa em sistemas pertencentes a terceiros.',
      en: 'Technical leadership and research contributions in systems owned by third parties.',
    },
    order: 3,
  },
  {
    id: 'collaborative',
    name: {
      'pt-BR': 'Desenvolvimento colaborativo',
      en: 'Collaborative Development',
    },
    description: {
      'pt-BR': 'Iniciativas desenvolvidas em equipe combinando múltiplas frentes técnicas.',
      en: 'Team-based engineering initiatives combining multiple technical domains.',
    },
    order: 4,
  },
];

export const technicalAreas: TechnicalArea[] = [
  {
    id: 'software-architecture',
    name: { 'pt-BR': 'Engenharia & Arquitetura de Software', en: 'Software Engineering & Architecture' },
  },
  {
    id: 'deep-learning',
    name: { 'pt-BR': 'Deep Learning & Redes Neurais', en: 'Deep Learning & Neural Networks' },
  },
  {
    id: 'medical-imaging',
    name: { 'pt-BR': 'Processamento de Imagens Médicas', en: 'Medical Image Processing' },
  },
  {
    id: 'computer-vision',
    name: { 'pt-BR': 'Visão Computacional & Formas', en: 'Computer Vision & Shape Analysis' },
  },
  {
    id: 'information-retrieval',
    name: { 'pt-BR': 'Recuperação de Informação & NLP', en: 'Information Retrieval & NLP' },
  },
  {
    id: 'ai-pipelines',
    name: { 'pt-BR': 'Pipelines Híbridos com IA', en: 'Hybrid AI Pipelines' },
  },
];
