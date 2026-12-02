import type { Project } from '@/domain/types/portfolio';

export const foodServiceXaiProject: Project = {
  id: 'food-service-xai',
  slug: 'gestao-estoque-xai',
  title: {
    'pt-BR': 'Sistema Inteligente Explicável para Gestão de Estoque',
    en: 'Explainable Intelligent System for Inventory Management',
  },
  subtitle: {
    'pt-BR': 'Pesquisa Aplicada em IA Explicável (XAI) e Fine-Tuning no LASIC / IFCE',
    en: 'Applied Research in Explainable AI (XAI) and Fine-Tuning at LASIC / IFCE',
  },
  shortDescription: {
    'pt-BR':
      'Projeto de pesquisa no âmbito do IFCE (LASIC) voltado à gestão de estoque em estabelecimentos Food Service, com seleção e fine-tuning de modelos de IA, APIs em Python e técnicas de IA Explicável (XAI).',
    en: 'Research project at IFCE (LASIC) focused on inventory management for Food Service establishments, involving AI model selection and fine-tuning, Python APIs, and Explainable AI (XAI) techniques.',
  },
  description: {
    'pt-BR':
      'Atuação como bolsista de pesquisa no Laboratório de Sistemas e Inteligência Computacional (LASIC/IFCE) no projeto Sistema Inteligente Explicável para Gestão de Estoque de Estabelecimentos Food Service (nov. 2025 – jul. 2026). O trabalho envolveu estudo, seleção, teste e fine-tuning de modelos de IA, desenvolvimento de APIs e pesquisa, implementação e validação de técnicas de IA explicável (XAI).',
    en: 'Research fellowship at the Laboratory of Systems and Computational Intelligence (LASIC/IFCE) on the Explainable Intelligent System for Inventory Management in Food Service Establishments (Nov 2025 – Jul 2026). The work covered studying, selecting, testing, and fine-tuning AI models, API development, and researching, implementing, and validating Explainable AI (XAI) techniques.',
  },
  categoryId: 'research-rd',
  projectType: 'collaborative',
  status: 'completed',
  role: {
    'pt-BR': 'Bolsista de Pesquisa em Inteligência Artificial e XAI (LASIC/IFCE)',
    en: 'Research Fellow in Artificial Intelligence & XAI (LASIC/IFCE)',
  },
  ownership: {
    'pt-BR': 'Projeto institucional colaborativo — LASIC / IFCE',
    en: 'Collaborative institutional project — LASIC / IFCE',
  },
  contribution: {
    'pt-BR': [
      'Estudo, seleção, teste e fine-tuning de modelos de IA, incluindo configuração de hiperparâmetros e integração ao sistema.',
      'Desenvolvimento de APIs e integração de fluxos de inferência em Python.',
      'Pesquisa, implementação e validação de técnicas de IA explicável (XAI) para ampliar a interpretabilidade das saídas dos modelos.',
    ],
    en: [
      'Study, selection, testing, and fine-tuning of AI models, including hyperparameter configuration and system integration.',
      'Development of Python APIs and inference integration workflows.',
      'Research, implementation, and validation of Explainable AI (XAI) techniques to improve model interpretability.',
    ],
  },
  technologies: [
    'Python',
    'Machine Learning',
    'IA Explicável (XAI)',
    'Fine-tuning',
    'APIs REST',
  ],
  areas: ['ai-pipelines', 'software-architecture'],
  features: [
    {
      title: {
        'pt-BR': 'Seleção, ajuste de hiperparâmetros e fine-tuning de modelos de IA',
        en: 'AI model selection, hyperparameter tuning, and fine-tuning',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'APIs em Python para integração das predições ao sistema',
        en: 'Python APIs integrating model predictions into the application',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Implementação e validação de técnicas de IA explicável (XAI)',
        en: 'Implementation and validation of Explainable AI (XAI) techniques',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'hybrid-extraction-flow',
  featured: true,
  featuredPriority: 2,
  visibility: 'visible',
  startDate: '2025-11',
  endDate: '2026-07',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
      content: {
        'pt-BR':
          'Desenvolvido no âmbito do IFCE pelo Laboratório de Sistemas e Inteligência Computacional (LASIC), o projeto busca apoiar a gestão de estoque no setor de Food Service unindo predições baseadas em Inteligência Artificial e interpretabilidade via XAI.',
        en: 'Developed at IFCE through the Laboratory of Systems and Computational Intelligence (LASIC), the project supports inventory management in Food Service establishments by pairing AI predictions with XAI interpretability.',
      },
    },
    {
      id: 'xai-approach',
      order: 2,
      title: { 'pt-BR': 'Modelagem, APIs e Interpretabilidade (XAI)', en: 'Modeling, APIs & Interpretability (XAI)' },
      content: {
        'pt-BR':
          'Além do processo de seleção, ajuste de hiperparâmetros e fine-tuning de modelos de IA, o foco em XAI buscou tornar transparentes os fatores que influenciam cada saída do modelo, apoiando a tomada de decisão por meio de APIs integradas ao sistema.',
        en: 'Alongside AI model selection, hyperparameter tuning, and fine-tuning, the XAI focus aimed to surface the factors influencing each prediction, supporting decision-making through integrated system APIs.',
      },
    },
    {
      id: 'confidentiality',
      order: 12,
      title: { 'pt-BR': 'Confidencialidade', en: 'Confidentiality' },
      content: {
        'pt-BR':
          'Por tratar-se de projeto institucional desenvolvido no âmbito do IFCE/LASIC, código-fonte e dados internos não são disponibilizados publicamente.',
        en: 'As an institutional project developed within IFCE/LASIC, source code and internal datasets are not publicly disclosed.',
      },
    },
  ],
};
