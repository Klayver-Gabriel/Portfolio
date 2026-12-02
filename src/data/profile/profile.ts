import type { ProfileConfig } from '@/domain/types/portfolio';

/**
 * Perfil profissional centralizado e configurável.
 * Atualize `displayName` (e `isNamePending: false`) bem como os links em `contacts`
 * sem necessidade de alterar nenhum componente da interface.
 */
export const profileData: ProfileConfig = {
  displayName: 'Klayver Gabriel',
  isNamePending: false,
  avatarUrl: '/images/profile/klayver-gabriel.png',
  roleTitle: {
    'pt-BR': 'Estudante de Ciência da Computação · Pesquisador Científico no IFCE',
    en: 'Computer Science Student · Scientific Researcher at IFCE',
  },
  institution: {
    'pt-BR': 'IFCE — Instituto Federal de Educação, Ciência e Tecnologia do Ceará',
    en: 'IFCE — Federal Institute of Education, Science and Technology of Ceará',
  },
  degree: {
    'pt-BR': 'Ciência da Computação',
    en: 'Computer Science',
  },
  positioning: {
    'pt-BR':
      'Estudante de Ciência da Computação e pesquisador interessado em transformar problemas complexos em soluções computacionais, explorando Inteligência Artificial, Visão Computacional e Engenharia de Software.',
    en: 'Computer Science student and researcher focused on turning complex problems into computational solutions by exploring Artificial Intelligence, Computer Vision, and Software Engineering.',
  },
  aboutShort: {
    'pt-BR':
      'Minha atuação une pesquisa científica aplicada no IFCE e desenvolvimento de software. Procuro compreender os fundamentos matemáticos e arquiteturais por trás de cada abordagem — investigando algoritmos, comparando alternativas e estruturando sistemas confiáveis para problemas reais.',
    en: 'My work bridges applied scientific research at IFCE and software engineering. I aim to understand the mathematical and architectural foundations behind every approach — investigating algorithms, comparing alternatives, and building reliable systems for real-world problems.',
  },
  aboutExtended: {
    'pt-BR': [
      'Sou estudante de Ciência da Computação e pesquisador científico no IFCE, com interesse concentrado em Inteligência Artificial, Machine Learning, Deep Learning, Visão Computacional, Processamento Digital de Imagens, Ciência de Dados e Engenharia de Software.',
      'Ao longo da minha trajetória acadêmica e técnica, participei tanto de projetos colaborativos em equipe quanto de iniciativas sob minha responsabilidade técnica principal — além de desenvolver produto próprio.',
      'Procuro não me limitar ao uso superficial de bibliotecas e frameworks: busco entender os fundamentos dos modelos, formular hipóteses, analisar métricas, comparar abordagens determinísticas e baseadas em aprendizado, e traduzir esses resultados em arquitetura de software sustentável.',
    ],
    en: [
      'I am a Computer Science student and scientific researcher at IFCE, focusing on Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Digital Image Processing, Data Science, and Software Engineering.',
      'Across my academic and technical journey, I have contributed to collaborative team projects, served as lead researcher and developer on technical initiatives, and built an independent software product.',
      'Rather than treating libraries and frameworks as black boxes, I focus on understanding underlying fundamentals, formulating hypotheses, evaluating metrics, comparing deterministic and learning-based methods, and translating research into maintainable software architecture.',
    ],
  },
  mindset: {
    'pt-BR':
      'Investigar o problema antes de escolher a ferramenta: compreender limites teóricos, avaliar trade-offs entre abordagens determinísticas e modelos de IA e sustentar decisões com código limpo e modular.',
    en: 'Investigate the problem before choosing the tool: understand theoretical boundaries, weigh trade-offs between deterministic methods and AI models, and back decisions with clean, modular engineering.',
  },
  interests: {
    'pt-BR': [
      'Inteligência Artificial',
      'Machine Learning & Deep Learning',
      'Visão Computacional',
      'Processamento Digital de Imagens',
      'Ciência de Dados e Recuperação de Informação',
      'Engenharia e Arquitetura de Software',
    ],
    en: [
      'Artificial Intelligence',
      'Machine Learning & Deep Learning',
      'Computer Vision',
      'Digital Image Processing',
      'Data Science & Information Retrieval',
      'Software Engineering & Architecture',
    ],
  },
  goals: {
    'pt-BR': [
      'Aprofundar pesquisas aplicadas em Visão Computacional, segmentação e comparação de formas.',
      'Consolidar arquiteturas de software que integrem modelos de IA com pipelines assíncronos e confiáveis.',
      'Colaborar com grupos de pesquisa e equipes de engenharia em problemas de alta complexidade técnica.',
      'Evoluir e amadurecer projetos autorais com rigor de engenharia de produto.',
    ],
    en: [
      'Deepen applied research in Computer Vision, image segmentation, and shape matching.',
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
      url: undefined,
      visible: true,
      pendingNote: {
        'pt-BR': 'Adicione o arquivo em public/ e informe o caminho em src/data/profile/profile.ts',
        en: 'Place your PDF in public/ and set its path in src/data/profile/profile.ts',
      },
    },
  ],
};
