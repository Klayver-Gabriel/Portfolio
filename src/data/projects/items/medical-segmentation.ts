import type { Project } from '@/domain/types/portfolio';

export const medicalSegmentationProject: Project = {
  id: 'medical-segmentation',
  slug: 'segmentacao-medica',
  title: {
    'pt-BR': 'Segmentação de Imagens Médicas com Deep Learning',
    en: 'Medical Image Segmentation with Deep Learning',
  },
  subtitle: {
    'pt-BR': 'Pesquisa Aplicada em Visão Computacional e Processamento Digital de Imagens',
    en: 'Applied Research in Computer Vision and Digital Image Processing',
  },
  shortDescription: {
    'pt-BR':
      'Projeto colaborativo privado voltado à segmentação de estruturas anatômicas em exames médicos, utilizando Redes Neurais Convolucionais (CNN), Processamento Digital de Imagens (PDI) e arquitetura de backend para processamento assíncrono.',
    en: 'Private collaborative project focused on anatomical structure segmentation in medical scans, applying Convolutional Neural Networks (CNNs), Digital Image Processing (DIP), and asynchronous backend processing.',
  },
  description: {
    'pt-BR':
      'Iniciativa colaborativa e confidencial dedicada à segmentação de estruturas anatômicas em exames médicos volumétricos. Atuo como pesquisador e desenvolvedor principal na investigação de modelos baseados em Redes Neurais Convolucionais (CNN), técnicas de Processamento Digital de Imagens (PDI) e integração com infraestrutura de software. Por restrições de confidencialidade, detalhes internos de implementação, conjuntos de dados e fluxos operacionais são omitidos.',
    en: 'Private collaborative initiative focused on anatomical structure segmentation in volumetric medical scans. I serve as lead researcher and developer investigating Convolutional Neural Network (CNN) models, Digital Image Processing (DIP) techniques, and software infrastructure integration. Due to confidentiality restrictions, internal implementation details, datasets, and operational workflows are omitted.',
  },
  categoryId: 'research-rd',
  projectType: 'collaborative',
  status: 'completed',
  role: {
    'pt-BR': 'Pesquisador e desenvolvedor principal (projeto colaborativo)',
    en: 'Lead researcher and developer (collaborative project)',
  },
  ownership: {
    'pt-BR': 'Projeto colaborativo privado — sem propriedade exclusiva',
    en: 'Private collaborative project — shared team initiative',
  },
  contribution: {
    'pt-BR': [
      'Pesquisa aplicada e experimentação com Redes Neurais Convolucionais (CNN) para segmentação anatômica e treinamento de modelos.',
      'Aplicação de técnicas de Processamento Digital de Imagens (PDI) no pré e pós-processamento de exames médicos e reconstruções 3D.',
      'Estudo de métricas quantitativas de avaliação e análise comparativa de abordagens.',
      'Desenvolvimento de componentes de backend e processamento assíncrono para integração dos modelos de IA.',
    ],
    en: [
      'Applied research and experimentation with Convolutional Neural Networks (CNNs) for anatomical segmentation and model training.',
      'Application of Digital Image Processing (DIP) techniques for medical scan preprocessing, post-processing, and 3D reconstruction.',
      'Study of quantitative evaluation metrics and comparative analysis of modeling approaches.',
      'Backend and asynchronous processing component development for integrating AI models.',
    ],
  },
  technologies: [
    'Python',
    'Deep Learning',
    'Redes Neurais Convolucionais',
    'Processamento Digital de Imagens',
    'Processamento de imagens médicas',
    'Segmentação de imagens',
    'Docker',
  ],
  areas: ['deep-learning', 'medical-imaging', 'software-architecture'],
  features: [
    {
      title: {
        'pt-BR': 'Pipeline de Processamento Digital de Imagens e inferência com CNN',
        en: 'Digital Image Processing pipeline and CNN inference integration',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Arquitetura de backend para execução assíncrona de tarefas de visão computacional',
        en: 'Backend architecture for asynchronous computer vision task execution',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Treinamento e avaliação experimental de modelos CNN para segmentação',
        en: 'Training and experimental evaluation of CNN models for segmentation',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'medical-segmentation-pipeline',
  featured: true,
  featuredPriority: 2,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
      content: {
        'pt-BR':
          'Projeto colaborativo confidencial focado na aplicação de Inteligência Artificial e Visão Computacional ao domínio de imagens médicas. O trabalho concilia pesquisa científica aplicada e engenharia de software para viabilizar análises anatômicas automatizadas.',
        en: 'Confidential collaborative project applying Artificial Intelligence and Computer Vision to medical imaging. The effort bridges applied scientific research and software engineering for automated anatomical analysis.',
      },
    },
    {
      id: 'approach',
      order: 2,
      title: { 'pt-BR': 'Abordagem Técnica (Resumo)', en: 'Technical Approach (Summary)' },
      content: {
        'pt-BR':
          'A solução utiliza Redes Neurais Convolucionais (CNN) voltadas à segmentação volumétrica e treinamento de modelos, apoiadas por etapas de Processamento Digital de Imagens (PDI) para tratamento dos exames e refinamento de resultados, além de serviços assíncronos em backend para execução das rotinas de inferência.',
        en: 'The solution uses Convolutional Neural Networks (CNNs) for volumetric segmentation and model training, supported by Digital Image Processing (DIP) stages for scan handling and output refinement, alongside asynchronous backend services for inference execution.',
      },
    },
    {
      id: 'confidentiality',
      order: 12,
      title: { 'pt-BR': 'Confidencialidade', en: 'Confidentiality' },
      content: {
        'pt-BR':
          'Em conformidade com a confidencialidade do projeto colaborativo, arquiteturas específicas, ferramentas internas, código-fonte e dados médicos não são divulgados.',
        en: 'In compliance with collaborative project confidentiality, specific architectures, internal tooling, source code, and medical data are not disclosed.',
      },
    },
  ],
};
