import type { Project } from '@/domain/types/portfolio';

export const hybridAiExtractionProject: Project = {
  id: 'hybrid-ai-extraction',
  slug: 'extracao-ia',
  title: {
    'pt-BR': 'Extração de Informações com IA e Técnicas Determinísticas',
    en: 'Information Extraction with AI and Deterministic Techniques',
  },
  subtitle: {
    'pt-BR': 'Desenvolvimento Colaborativo de Pipelines Híbridos',
    en: 'Collaborative Development of Hybrid Pipelines',
  },
  shortDescription: {
    'pt-BR':
      'Participação em projeto colaborativo privado que combina modelos de Inteligência Artificial e algoritmos determinísticos para extração, validação e estruturação de informações.',
    en: 'Participation in a private collaborative project combining Artificial Intelligence models and deterministic algorithms for information extraction, validation, and structuring.',
  },
  description: {
    'pt-BR':
      'Projeto colaborativo confidencial desenvolvido em equipe, baseado na integração entre modelos de Inteligência Artificial para interpretação de conteúdo e técnicas determinísticas para validação e estruturação confiável. Por sigilo do projeto, detalhes internos de implementação e ferramentas são omitidos.',
    en: 'Confidential collaborative team project built around integrating Artificial Intelligence models for content interpretation with deterministic techniques for reliable validation and structuring. Due to project confidentiality, internal implementation and tooling details are omitted.',
  },
  categoryId: 'collaborative',
  projectType: 'collaborative',
  status: 'completed',
  role: {
    'pt-BR': 'Participante da equipe de desenvolvimento',
    en: 'Member of the development team',
  },
  ownership: {
    'pt-BR': 'Projeto colaborativo privado — desenvolvimento em equipe',
    en: 'Private collaborative project — team development',
  },
  contribution: {
    'pt-BR': [
      'Participação no desenvolvimento colaborativo de pipelines híbridos de extração e processamento.',
      'Integração entre interpretações apoiadas por modelos de IA e etapas determinísticas de verificação e estruturação.',
    ],
    en: [
      'Collaborative development of hybrid extraction and processing pipelines.',
      'Integration between AI-assisted interpretation and deterministic verification and structuring stages.',
    ],
  },
  technologies: [
    'Python',
    'Modelos de IA',
    'Git',
  ],
  areas: ['ai-pipelines', 'software-architecture'],
  features: [
    {
      title: {
        'pt-BR': 'Fluxo híbrido combinando modelos de IA e validação determinística',
        en: 'Hybrid workflow combining AI models and deterministic validation',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'hybrid-extraction-flow',
  featured: true,
  featuredPriority: 6,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
      content: {
        'pt-BR':
          'Iniciativa colaborativa voltada ao processamento estruturado de informações por meio da combinação de modelos de IA e regras determinísticas, priorizando consistência e previsibilidade dos resultados.',
        en: 'Collaborative initiative focused on structured information processing by combining AI models and deterministic logic, prioritizing output consistency and predictability.',
      },
    },
    {
      id: 'confidentiality',
      order: 12,
      title: { 'pt-BR': 'Confidencialidade', en: 'Confidentiality' },
      content: {
        'pt-BR':
          'Por tratar-se de projeto colaborativo privado, código-fonte, modelos utilizados, algoritmos específicos, documentação e métricas internas permanecem sob sigilo.',
        en: 'As a private collaborative project, source code, models used, specific algorithms, internal documentation, and metrics remain confidential.',
      },
    },
  ],
};
