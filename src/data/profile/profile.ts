import type { ProfileConfig } from '@/domain/types/portfolio';

export const profileData: ProfileConfig = {
  displayName: 'Klayver Gabriel',
  isNamePending: false,
  avatarUrl: '/images/profile/klayver-gabriel.png',
  roleTitle: {
    'pt-BR': 'Estudante de Ciência da Computação · Pesquisador Científico (LASIC/IFCE)',
    en: 'Computer Science Student · Scientific Researcher (LASIC/IFCE)',
  },
  institution: {
    'pt-BR': 'IFCE — Instituto Federal de Educação, Ciência e Tecnologia do Ceará (Campus Maracanaú)',
    en: 'IFCE — Federal Institute of Education, Science and Technology of Ceará (Maracanaú Campus)',
  },
  degree: {
    'pt-BR': 'Bacharelado em Ciência da Computação',
    en: 'B.Sc. in Computer Science',
  },
  location: {
    'pt-BR': 'Fortaleza, CE — Brasil',
    en: 'Fortaleza, CE — Brazil',
  },
  positioning: {
    'pt-BR':
      'Estudante de Ciência da Computação no IFCE com experiência como bolsista de pesquisa no LASIC e desenvolvimento de soluções em Inteligência Artificial, Deep Learning, Visão Computacional, IA Explicável (XAI) e Engenharia de Software.',
    en: 'Computer Science student at IFCE with experience as a research fellow at LASIC and applied development in Artificial Intelligence, Deep Learning, Computer Vision, Explainable AI (XAI), and Software Engineering.',
  },
  aboutShort: {
    'pt-BR':
      'Sou Klayver Gabriel Sadrack dos Santos Paula, graduando em Ciência da Computação no IFCE - Campus Maracanaú e pesquisador no Laboratório de Sistemas e Inteligência Computacional (LASIC/IFCE). Tenho experiência com treinamento de CNNs, fine-tuning, avaliação de modelos, IA explicável (XAI), embeddings, busca semântica, processamento de imagens e desenvolvimento de APIs e pipelines em Python.',
    en: 'I am Klayver Gabriel Sadrack dos Santos Paula, an undergraduate Computer Science student at IFCE - Maracanaú Campus and researcher at the Laboratory of Systems and Computational Intelligence (LASIC/IFCE). My experience covers CNN training, fine-tuning, model evaluation, Explainable AI (XAI), embeddings, semantic search, image processing, and Python API/pipeline engineering.',
  },
  aboutExtended: {
    'pt-BR': [
      'Sou Klayver Gabriel Sadrack dos Santos Paula, estudante de Bacharelado em Ciência da Computação no IFCE (Campus Maracanaú) e pesquisador científico com atuação como bolsista no Laboratório de Sistemas e Inteligência Computacional (LASIC/IFCE).',
      'Minha experiência reúne pesquisa aplicada e desenvolvimento de software: treinamento e fine-tuning de modelos de IA, Redes Neurais Convolucionais (CNN), IA explicável (XAI), Processamento Digital de Imagens (PDI), embeddings, busca semântica e construção de APIs e pipelines em Python.',
      'Procuro compreender os fundamentos matemáticos e arquiteturais por trás de cada abordagem — investigando algoritmos, validando interpretabilidade e métricas, e estruturando sistemas modulares e confiáveis para problemas reais.',
    ],
    en: [
      'I am Klayver Gabriel Sadrack dos Santos Paula, a B.Sc. Computer Science student at IFCE (Maracanaú Campus) and scientific researcher with fellowship experience at the Laboratory of Systems and Computational Intelligence (LASIC/IFCE).',
      'My background combines applied research and software engineering: AI model training and fine-tuning, Convolutional Neural Networks (CNNs), Explainable AI (XAI), Digital Image Processing (DIP), embeddings, semantic search, and Python API/pipeline development.',
      'Rather than treating tools as black boxes, I focus on understanding mathematical and architectural foundations — investigating algorithms, validating interpretability and metrics, and building modular, reliable systems.',
    ],
  },
  mindset: {
    'pt-BR':
      'Investigar o problema antes de escolher a ferramenta: compreender limites teóricos, avaliar interpretabilidade e trade-offs entre abordagens determinísticas e modelos de IA e sustentar decisões com código limpo e modular.',
    en: 'Investigate the problem before choosing the tool: understand theoretical boundaries, weigh interpretability and trade-offs between deterministic methods and AI models, and back decisions with clean, modular engineering.',
  },
  interests: {
    'pt-BR': [
      'Inteligência Artificial & IA Explicável (XAI)',
      'Machine Learning & Deep Learning',
      'Visão Computacional',
      'Processamento Digital de Imagens',
      'Ciência de Dados e Busca Semântica',
      'Engenharia e Arquitetura de Software',
    ],
    en: [
      'Artificial Intelligence & Explainable AI (XAI)',
      'Machine Learning & Deep Learning',
      'Computer Vision',
      'Digital Image Processing',
      'Data Science & Semantic Search',
      'Software Engineering & Architecture',
    ],
  },
  goals: {
    'pt-BR': [
      'Aprofundar pesquisas aplicadas em Visão Computacional, IA Explicável (XAI) e comparação de formas.',
      'Consolidar arquiteturas de software que integrem modelos de IA com pipelines assíncronos e confiáveis.',
      'Colaborar com grupos de pesquisa e equipes de engenharia em problemas de alta complexidade técnica.',
      'Evoluir e amadurecer projetos autorais com rigor de engenharia de produto.',
    ],
    en: [
      'Deepen applied research in Computer Vision, Explainable AI (XAI), and shape matching.',
      'Design robust software architectures integrating AI models into reliable asynchronous pipelines.',
      'Collaborate with research groups and engineering teams on technically demanding problems.',
      'Evolve proprietary software initiatives with strong product engineering standards.',
    ],
  },
  spokenLanguages: [
    {
      name: { 'pt-BR': 'Português', en: 'Portuguese' },
      level: { 'pt-BR': 'Nativo', en: 'Native' },
    },
    {
      name: { 'pt-BR': 'Inglês', en: 'English' },
      level: { 'pt-BR': 'Avançado', en: 'Advanced' },
    },
  ],
  contacts: [
    {
      id: 'github',
      platform: 'github',
      label: { 'pt-BR': 'GitHub', en: 'GitHub' },
      value: 'github.com/Klayver-Gabriel',
      url: 'https://github.com/Klayver-Gabriel',
      visible: true,
    },
    {
      id: 'linkedin',
      platform: 'linkedin',
      label: { 'pt-BR': 'LinkedIn', en: 'LinkedIn' },
      value: 'linkedin.com/in/klayver-gabriel-sadrack-dos-santos-paula-11b82933a',
      url: 'https://www.linkedin.com/in/klayver-gabriel-sadrack-dos-santos-paula-11b82933a',
      visible: true,
    },
    {
      id: 'email',
      platform: 'email',
      label: { 'pt-BR': 'E-mail', en: 'Email' },
      value: 'avviolaouclassico@gmail.com',
      url: 'mailto:avviolaouclassico@gmail.com',
      visible: true,
    },
    {
      id: 'resume',
      platform: 'resume',
      label: { 'pt-BR': 'Currículo (PDF)', en: 'Resume (PDF)' },
      value: 'curriculo-klayver-gabriel.pdf',
      url: '/curriculo-klayver-gabriel.pdf',
      visible: true,
    },
  ],
};
