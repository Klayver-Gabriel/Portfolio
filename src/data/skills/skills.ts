import type { Skill } from '@/domain/types/portfolio';

export const skillsData: Skill[] = [
  // Inteligência Artificial e Machine Learning
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Estudo e aplicação de algoritmos de aprendizado, métricas de avaliação e pipelines experimentais.',
      en: 'Study and application of learning algorithms, evaluation metrics, and experimental pipelines.',
    },
    familiarity: {
      'pt-BR': 'Aplicado em pesquisa e projetos de matching e análise de dados',
      en: 'Applied across research and entity matching projects',
    },
    relatedProjectIds: ['product-matcher', 'medical-segmentation'],
  },
  {
    id: 'deep-learning',
    name: 'Deep Learning',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Arquiteturas neurais profundas aplicadas principalmente à visão computacional e segmentação volumétrica.',
      en: 'Deep neural architectures applied primarily to computer vision and volumetric segmentation.',
    },
    familiarity: {
      'pt-BR': 'Foco principal em pesquisa aplicada com imagens médicas',
      en: 'Primary focus in applied medical imaging research',
    },
    relatedProjectIds: ['medical-segmentation'],
  },
  {
    id: 'cnn',
    name: 'Redes Neurais Convolucionais',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Estudo, treinamento e aplicação de CNNs para segmentação e análise de imagens.',
      en: 'Study, training, and application of CNNs for image segmentation and analysis.',
    },
    relatedProjectIds: ['medical-segmentation'],
  },
  {
    id: 'ai-models',
    name: 'Modelos de IA',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Integração de modelos de IA em fluxos híbridos com validação e estruturação determinística.',
      en: 'Integration of AI models into hybrid workflows with deterministic validation and structuring.',
    },
    relatedProjectIds: ['hybrid-ai-extraction', 'product-matcher'],
  },
  {
    id: 'embeddings',
    name: 'Embeddings',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Representações vetoriais densas para busca e comparação de similaridade semântica.',
      en: 'Dense vector representations for semantic search and similarity comparison.',
    },
    relatedProjectIds: ['product-matcher'],
  },
  {
    id: 'language-models',
    name: 'Modelos de linguagem',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Uso de modelos baseados em linguagem para codificação semântica de textos e interpretação.',
      en: 'Use of language-based models for semantic text encoding and interpretation.',
    },
    relatedProjectIds: ['product-matcher', 'hybrid-ai-extraction'],
  },
  {
    id: 'reranking',
    name: 'Reranking',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Investigação de reordenação de candidatos após recuperação inicial por similaridade.',
      en: 'Investigation of candidate re-scoring after initial similarity retrieval.',
    },
    relatedProjectIds: ['product-matcher'],
  },
  {
    id: 'xai',
    name: 'IA Explicável (XAI)',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Pesquisa, implementação e validação de técnicas para interpretabilidade das saídas de modelos de IA.',
      en: 'Research, implementation, and validation of techniques for AI model output interpretability.',
    },
    relatedProjectIds: ['food-service-xai'],
  },
  {
    id: 'fine-tuning',
    name: 'Fine-tuning',
    categoryId: 'ai-ml',
    description: {
      'pt-BR': 'Seleção, ajuste de hiperparâmetros e fine-tuning de modelos de IA para domínios específicos.',
      en: 'Selection, hyperparameter configuration, and fine-tuning of AI models for target domains.',
    },
    relatedProjectIds: ['food-service-xai'],
  },

  // Visão Computacional e Processamento de Imagens
  {
    id: 'image-segmentation',
    name: 'Segmentação de imagens',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Segmentação baseada em aprendizado profundo e processamento de imagens.',
      en: 'Deep-learning-based segmentation and image processing workflows.',
    },
    relatedProjectIds: ['medical-segmentation'],
  },
  {
    id: 'digital-image-processing',
    name: 'Processamento Digital de Imagens',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Fundamentos de representação matricial, filtragem, binarização, contornos e análise geométrica.',
      en: 'Fundamentals of matrix image representation, filtering, thresholding, contours, and geometric analysis.',
    },
    relatedProjectIds: ['keymatcher', 'medical-segmentation'],
  },
  {
    id: 'contour-extraction',
    name: 'Extração e análise de contornos',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Extração de fronteiras de objetos segmentados e amostragem de pontos para descritores de forma.',
      en: 'Boundary extraction from segmented objects and point sampling for shape descriptors.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'object-matching',
    name: 'Matching de objetos',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Pesquisa experimental de correspondência entre objetos segmentados baseada em forma.',
      en: 'Experimental research on shape-based matching across segmented objects.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'shape-context',
    name: 'Shape Context',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Investigação experimental de descritores espaciais log-polares para comparação de contornos.',
      en: 'Experimental investigation of log-polar spatial histograms for contour comparison.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'dtw',
    name: 'Dynamic Time Warping',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Investigação de alinhamento elástico de assinaturas sequenciais de contorno via DTW.',
      en: 'Investigation of elastic alignment of sequential contour signatures via DTW.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'projection-profile',
    name: 'Projection Profile',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Análise exploratória de perfis de projeção para caracterização geométrica compacta.',
      en: 'Exploratory analysis of projection profiles for compact geometric characterization.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'medical-imaging',
    name: 'Processamento de imagens médicas',
    categoryId: 'cv-ip',
    description: {
      'pt-BR': 'Aplicação de PDI e modelos neurais em exames volumétricos, avaliação de segmentações e análise 3D.',
      en: 'Application of DIP and neural models to volumetric scans, segmentation evaluation, and 3D analysis.',
    },
    relatedProjectIds: ['medical-segmentation'],
  },

  // Desenvolvimento de Software
  {
    id: 'python',
    name: 'Python',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Linguagem principal para pesquisa aplicada, APIs, processamento científico e prototipação.',
      en: 'Primary language for applied research, backend APIs, scientific computing, and prototyping.',
    },
    relatedProjectIds: [
      'hunter',
      'medical-segmentation',
      'product-matcher',
      'keymatcher',
      'hybrid-ai-extraction',
    ],
  },
  {
    id: 'java',
    name: 'Java',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Base acadêmica e desenvolvimento orientado a objetos com tipagem estática e estruturação modular.',
      en: 'Academic foundation and object-oriented development with static typing and modular design.',
    },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Construção de APIs assíncronas tipadas e orquestração de serviços de processamento.',
      en: 'Building typed asynchronous APIs and orchestrating processing backends.',
    },
    relatedProjectIds: ['hunter'],
  },
  {
    id: 'flask',
    name: 'Flask',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Desenvolvimento de serviços web leves e prototipação rápida de endpoints.',
      en: 'Lightweight web service development and rapid endpoint prototyping.',
    },
  },
  {
    id: 'pandas',
    name: 'Pandas',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Manipulação tabular, preparação de dados e análise exploratória de experimentos.',
      en: 'Tabular data manipulation, dataset preparation, and exploratory experiment analysis.',
    },
  },
  {
    id: 'numpy',
    name: 'NumPy',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Computação numérica vetorial aplicada a matrizes de imagem e algoritmos numéricos.',
      en: 'Vectorized numerical computing applied to image arrays and numerical algorithms.',
    },
    relatedProjectIds: ['keymatcher'],
  },
  {
    id: 'rest-apis',
    name: 'APIs REST',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Projeto e implementação de APIs REST para integração de serviços e modelos de IA.',
      en: 'Design and implementation of REST APIs integrating backend services and AI models.',
    },
    relatedProjectIds: ['food-service-xai', 'hunter'],
  },
  {
    id: 'sql',
    name: 'SQL',
    categoryId: 'software-dev',
    description: {
      'pt-BR': 'Modelagem, consultas estruturadas e persistência em bancos relacionais.',
      en: 'Relational schema modeling, structured querying, and persistence.',
    },
    relatedProjectIds: ['hunter', 'product-matcher'],
  },

  // Infraestrutura e Ferramentas
  {
    id: 'docker',
    name: 'Docker',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Containerização de serviços, ambientes reprodutíveis de pesquisa e isolamento de dependências.',
      en: 'Service containerization, reproducible research environments, and dependency isolation.',
    },
    relatedProjectIds: ['hunter', 'medical-segmentation'],
  },
  {
    id: 'git',
    name: 'Git',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Controle de versão distribuído e fluxo colaborativo em repositórios individuais e em equipe.',
      en: 'Distributed version control and collaborative branching across solo and team repositories.',
    },
    relatedProjectIds: ['hunter', 'hybrid-ai-extraction'],
  },
  {
    id: 'github',
    name: 'GitHub',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Hospedagem de código, revisão colaborativa e organização de repositórios públicos e privados.',
      en: 'Code hosting, collaborative review, and management of public and private repositories.',
    },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Modelagem relacional e suporte a consultas vetoriais e busca por similaridade.',
      en: 'Relational data modeling and support for vector queries and similarity search.',
    },
    relatedProjectIds: ['hunter', 'product-matcher'],
  },
  {
    id: 'redis',
    name: 'Redis',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Armazenamento em memória, cache e broker para filas assíncronas em sistemas de backend.',
      en: 'In-memory store, caching, and message broker for asynchronous backend queues.',
    },
  },
  {
    id: 'minio',
    name: 'MinIO',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Armazenamento de objetos compatível com S3 para imagens, arquivos de fichas e ativos de aplicação.',
      en: 'S3-compatible Object Storage for character portraits, application files, and binary assets.',
    },
    relatedProjectIds: ['hunter'],
  },
  {
    id: 'n8n',
    name: 'n8n',
    categoryId: 'infra-tools',
    description: {
      'pt-BR': 'Orquestração e automação visual de fluxos de trabalho e integração entre serviços.',
      en: 'Workflow automation and visual orchestration across external and internal services.',
    },
  },
];
