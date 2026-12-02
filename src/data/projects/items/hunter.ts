import type { Project } from '@/domain/types/portfolio';

export const hunterProject: Project = {
  id: 'hunter',
  slug: 'hunter',
  title: {
    'pt-BR': 'Hunter',
    en: 'Hunter',
  },
  subtitle: {
    'pt-BR': 'Sistema de Gerenciamento de Fichas de RPG e Motor de Regras',
    en: 'RPG Character Sheet Management System & Rule Engine',
  },
  shortDescription: {
    'pt-BR':
      'Produto próprio voltado ao gerenciamento modular de fichas de RPG, modelagem de regras de negócio, motor de cálculos automáticos e armazenamento de ativos em Object Storage.',
    en: 'Own product for modular RPG character sheet management, business rule modeling, automated calculation engine, and Object Storage asset management.',
  },
  description: {
    'pt-BR':
      'O Hunter é um sistema de gerenciamento de fichas de personagens de RPG concebido e desenvolvido como produto próprio. O projeto concentra decisões de arquitetura de software, modelagem de regras de domínio altamente interdependentes, motor de cálculos automáticos, autenticação de usuários e armazenamento de imagens e arquivos em Object Storage.',
    en: 'Hunter is an RPG character sheet management system conceived and developed as a proprietary product. It combines software architecture decisions, interdependent domain rule modeling, an automated calculation engine, user authentication, and Object Storage for media and file persistence.',
  },
  categoryId: 'own-product',
  projectType: 'personal',
  status: 'completed',
  role: {
    'pt-BR': 'Proprietário, pesquisador e desenvolvedor principal',
    en: 'Owner, researcher, and lead developer',
  },
  ownership: {
    'pt-BR': 'Produto próprio — autoria e propriedade intelectual',
    en: 'Own product — authorship and intellectual ownership',
  },
  contribution: {
    'pt-BR': [
      'Concepção do produto, definição de escopo e modelagem das regras de negócio.',
      'Projeto da arquitetura modular para organizar atributos, perícias, recursos, armas, poderes e magias.',
      'Desenvolvimento do motor de regras e cálculos automáticos entre entidades da ficha.',
      'Implementação de fluxo de autenticação, persistência de dados e integração com Object Storage.',
      'Estruturação de infraestrutura, implantação e segurança da aplicação.',
    ],
    en: [
      'Product conception, scope definition, and domain rule modeling.',
      'Modular architecture design organizing attributes, skills, resources, weapons, powers, and spells.',
      'Development of the rule and automated calculation engine across character sheet entities.',
      'Implementation of authentication flows, data persistence, and Object Storage integration.',
      'Infrastructure, deployment, and application security structuring.',
    ],
  },
  technologies: [
    'Python',
    'PostgreSQL',
    'MinIO',
    'Docker',
    'Git',
    'FastAPI',
  ],
  areas: ['software-architecture'],
  features: [
    {
      title: {
        'pt-BR': 'Organização e categorização de fichas (atributos, perícias, recursos, armas, poderes e magias)',
        en: 'Sheet organization and categorization (attributes, skills, resources, weapons, powers, spells)',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Motor de regras e cálculos automáticos de modificadores e dependências',
        en: 'Rule engine and automated calculation of modifiers and dependencies',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Autenticação de usuários e persistência relacional de fichas',
        en: 'User authentication and relational sheet persistence',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Armazenamento de imagens e arquivos via Object Storage',
        en: 'Image and file storage via Object Storage',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Personalização de fichas e templates configuráveis',
        en: 'Sheet customization and configurable templates',
      },
      maturity: 'implemented',
    },
    {
      title: {
        'pt-BR': 'Estrutura de infraestrutura, implantação e segurança da aplicação',
        en: 'Infrastructure, deployment, and application security setup',
      },
      maturity: 'implemented',
    },
  ],
  repositoryVisibility: 'private',
  conceptualDiagramKey: 'hunter-architecture',
  featured: true,
  featuredPriority: 1,
  visibility: 'visible',
  sections: [
    {
      id: 'overview',
      order: 1,
      title: { 'pt-BR': 'Visão Geral', en: 'Overview' },
      content: {
        'pt-BR':
          'O Hunter nasceu da necessidade de criar uma plataforma estruturada para gerenciar fichas de RPG complexas sem depender de planilhas rígidas ou documentos estáticos. Como produto próprio, envolve desde a visão de produto até decisões de modelagem de dados, motor de cálculo e infraestrutura.',
        en: 'Hunter originated from the need for a structured platform to manage complex RPG character sheets without rigid spreadsheets or static documents. As an own product, it spans product vision, data modeling, calculation engine design, and infrastructure decisions.',
      },
    },
    {
      id: 'problem',
      order: 2,
      title: { 'pt-BR': 'Contexto e Problema', en: 'Context & Problem' },
      content: {
        'pt-BR':
          'Sistemas de RPG possuem regras interdependentes: alterações em um atributo base propagam efeitos sobre perícias, recursos derivados, bônus de armas, poderes e magias. Modelar essas dependências mantendo consistência de estado, personalização pelo usuário e baixa acoplagem entre módulos representa um desafio clássico de engenharia de software.',
        en: 'RPG rulesets have deeply interdependent rules: changes to a base attribute propagate across skills, derived resources, weapon bonuses, powers, and spells. Modeling these dependencies while preserving state consistency, user customization, and loose coupling is a rich software engineering challenge.',
      },
    },
    {
      id: 'objectives',
      order: 3,
      title: { 'pt-BR': 'Objetivos', en: 'Objectives' },
      content: {
        'pt-BR':
          'Construir um sistema modular e extensível onde regras e cálculos possam evoluir sem reescrita da interface ou do núcleo de persistência.',
        en: 'Build a modular, extensible system where rules and calculations can evolve without rewriting the interface or persistence core.',
      },
      items: {
        'pt-BR': [
          'Separar claramente domínio de regras, persistência e camada de apresentação.',
          'Garantir cálculos automáticos determinísticos e auditáveis.',
          'Suportar upload e gerenciamento seguro de retratos e anexos via Object Storage.',
          'Permitir evolução gradual para maior personalização de fichas.',
        ],
        en: [
          'Cleanly separate business rule domain, persistence, and presentation.',
          'Ensure deterministic and auditable automated calculations.',
          'Support secure upload and management of portraits and attachments via Object Storage.',
          'Enable progressive evolution toward deeper sheet customization.',
        ],
      },
    },
    {
      id: 'architecture',
      order: 5,
      title: { 'pt-BR': 'Arquitetura da Solução', en: 'Solution Architecture' },
      content: {
        'pt-BR':
          'A arquitetura segue organização modular separando entidades da ficha (atributos, perícias, recursos, equipamentos, poderes e magias), um motor de avaliação de regras para derivar valores automaticamente, camada de autenticação e persistência em banco relacional, além de Object Storage para ativos binários.',
        en: 'The architecture follows a modular layout separating sheet entities (attributes, skills, resources, equipment, powers, spells), a rule evaluation engine for derived values, authentication and relational persistence, and Object Storage for binary media assets.',
      },
    },
    {
      id: 'decisions',
      order: 8,
      title: { 'pt-BR': 'Decisões Técnicas e Desafios', en: 'Technical Decisions & Challenges' },
      content: {
        'pt-BR':
          'Principais frentes de decisão técnica envolveram: estruturar grafos de dependência de cálculos para evitar recálculos inconsistentes; desacoplar armazenamento de arquivos usando Object Storage compatível com S3 (MinIO); e avaliar práticas de segurança e implantação antes da abertura pública.',
        en: 'Key technical decisions centered on structuring calculation dependency graphs to avoid inconsistent recalculations, decoupling file storage with S3-compatible Object Storage (MinIO), and evaluating security and deployment practices prior to any public release.',
      },
    },
    {
      id: 'architecture-outcomes',
      order: 12,
      title: { 'pt-BR': 'Consolidação e Extensibilidade', en: 'Consolidation & Extensibility' },
      content: {
        'pt-BR':
          'A estrutura modular adotada permite expandir categorias de fichas, regras de cálculo e integrações de armazenamento mantendo a separação clara entre domínio, persistência e apresentação.',
        en: 'The modular structure enables expanding sheet categories, calculation rules, and storage integrations while keeping a clear separation between domain, persistence, and presentation.',
      },
    },
  ],
};
