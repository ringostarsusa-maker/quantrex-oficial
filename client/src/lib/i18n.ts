// Quantrex LLC - Sistema de Internacionalização (PT/EN/ES)
// Design: Corporate Futurism - Azul primário, tipografia Inter, hierarquia forte

export type Language = 'pt' | 'en' | 'es';

export const translations = {
  pt: {
    // Navigation
    nav: {
      features: 'Recursos',
      solutions: 'Soluções',
      caseStudies: 'Casos de Sucesso',
      contact: 'Contato',
      signIn: 'Entrar',
      bookDemo: 'Agendar Demonstração',
      pricing: 'Preços',
      saasAppsWebsites: 'SaaS, Apps & Websites',
      dashboard: 'Dashboard',
      sandbox: '🎯 Modo Simulação',
      sandboxBadge: 'GRÁTIS',
    },
    // Hero Section
    hero: {
      title: 'Encontre seu gargalo de',
      titleHighlight: 'crescimento.',
      subtitle: 'A Quantrex integra todos os seus dados, mostra o que corrigir e ajuda você a',
      subtitleHighlight: 'liderar sua equipe como um CEO',
      subtitleEnd: '— para que o trabalho realmente seja feito.',
      badge: 'Fale com Oliver',
      assistantSubtitle: 'Um assistente inteligente que processa milhões de dados em tempo real — ',
      assistantSubtitleHighlight: 'enquanto você foca no que importa',
      rotatingTexts: [
        'Estou gerando leads suficientes?',
        'Qual é meu ROI de marketing?',
        'Onde está meu gargalo operacional?',
        'Como otimizar minha cadeia de suprimentos?',
      ],
      cta: 'Agendar Sessão Gratuita',
      secondaryCta: 'Avaliação de Métricas Grátis',
    },
    // Process Section
    process: {
      title: 'Do caos de dados à clareza de crescimento',
      titleHighlight: 'em quatro semanas.',
      subtitle: 'Veja como encontramos e',
      subtitleHighlight: 'corrigimos o que está realmente quebrado no seu negócio.',
      steps: [
        {
          icon: 'link',
          title: 'Conecte Seus Dados',
          description: 'Integre todas as suas ferramentas em um piscar de olhos. CRM, contabilidade, marketing, analytics — a Quantrex unifica tudo em uma única fonte de verdade. Sem código necessário.',
        },
        {
          icon: 'chart',
          title: 'Construa Seu Scorecard',
          description: 'Nossa automação inteligente analisa seus dados unificados para identificar as métricas que realmente preveem crescimento. Pare de se afogar em dashboards. Foque no que move a agulha.',
        },
        {
          icon: 'target',
          title: 'Encontre Sua Restrição',
          description: 'Usando a Teoria das Restrições e melhores práticas de milhares de empresas, a Quantrex identifica o único gargalo que limita seu crescimento. A maioria dos CEOs nunca o encontra.',
        },
        {
          icon: 'calendar',
          title: 'Vença a Semana',
          badge: 'Em Breve',
          description: 'Transforme atualizações dispersas em reuniões de liderança focadas nas segundas-feiras. Cada métrica, proprietário e ação em uma única visualização. Acompanhe responsabilidade e velocidade dispararem.',
        },
      ],
    },
    // Dashboard Labels
    dashboard: {
      weeklyScore: 'Pontuação Semanal de Performance',
      weeklyTrend: 'TENDÊNCIA SEMANAL',
      aboveTarget: 'ACIMA DA META',
      performance: 'Desempenho',
      analysisComplete: 'ANÁLISE COMPLETA',
      excellentPerformance: 'Desempenho excelente esta semana com 87% de pontuação geral nos benchmarks de eficiência.',
      marketing: 'MARKETING',
      websiteVisitors: 'Visitantes do Site',
      leadConversion: 'Conversão de Leads',
      campaignROI: 'ROI de Campanha',
      pipelineVelocity: 'Velocidade do Pipeline',
      products: 'PRODUTOS',
      featureAdoption: 'Adoção de Recursos',
      sprintVelocity: 'Velocidade do Sprint',
      operations: 'OPERAÇÕES',
      systemUptime: 'Uptime do Sistema',
      finance: 'FINANÇAS',
      burnRate: 'Taxa de Queima',
      ofGoal: 'da meta',
    },
    // Single Source Section
    singleSource: {
      title: 'A única fonte de verdade que você sempre quis.',
      subtitle: 'Finalmente. Todas as suas ferramentas, métricas e dados em',
      subtitleHighlight: 'um sistema inteligente.',
    },
    // Scorecard Section
    scorecard: {
      title: 'Seu Scorecard de Precisão: Medimos o que realmente importa',
      highlight: 'Pare de se afogar em métricas de vaidade.',
      description: 'Analisamos todo o seu negócio para revelar os 12-15 KPIs que realmente preveem crescimento. Sempre visíveis, sempre atualizados.',
      features: [
        {
          icon: 'ai',
          title: 'Análise Inteligente',
          description: 'Nossa automação inteligente analisa todos os seus dados internamente — para que você possa se manter focado nos 12-15 números de alto nível que realmente importam.',
        },
        {
          icon: 'indicators',
          title: 'Indicadores Antecedentes',
          description: 'Medir receita é como dirigir olhando pelo retrovisor. Olhamos para os indicadores antecedentes para ajudá-lo a resolver problemas antes que aconteçam.',
        },
        {
          icon: 'insights',
          title: 'Insights Claros e Acionáveis',
          description: 'Pare de brigar com planilhas do inferno. Codificamos tudo por cores e dizemos exatamente onde procurar para seu próximo movimento.',
        },
      ],
    },
    // Metrics Section
    metrics: {
      title: 'Métricas que contam uma história',
      subtitle: 'Selecione sua indústria para ver as métricas que mais importam para seu negócio:',
      industries: ['SaaS', 'E-commerce', 'Manufatura', 'Serviços', 'Varejo'],
    },
    // Technology Section
    technology: {
      title: 'Infraestrutura tecnológica que redefine possibilidades',
      features: [
        {
          title: 'Modelagem Preditiva Avançada',
          description: 'Algoritmos proprietários de aprendizado profundo treinados em décadas de dados corporativos globais, capazes de prever tendências de mercado com 94% de precisão.',
        },
        {
          title: 'Monitoramento Dinâmico em Tempo Real',
          description: 'Dashboards executivos alimentados por streaming de dados ao vivo, com alertas automáticos para anomalias e oportunidades emergentes.',
        },
        {
          title: 'Blockchain para Contratos Seguros',
          description: 'Todos os contratos e transações são registrados em blockchain privado, garantindo imutabilidade e transparência auditável.',
        },
        {
          title: 'Automação Avançada de Processos',
          description: 'RPA de próxima geração elimina tarefas repetitivas, libera capital humano para funções criativas e reduz erros operacionais a zero.',
        },
      ],
    },
    // CTA Section
    cta: {
      title: 'Você lidera o futuro.',
      subtitle: 'Nós gerenciamos o presente.',
      button: 'Comece Agora',
      secondaryButton: 'Fale Conosco',
    },
    // Footer
    footer: {
      description: 'Gestão Executiva Inteligente para a Nova Era Corporativa. Transformando dados em decisões com precisão e automação avançada.',
      product: 'Produto',
      company: 'Empresa',
      resources: 'Recursos',
      legal: 'Legal',
      links: {
        features: 'Recursos',
        pricing: 'Preços',
        integrations: 'Integrações',
        about: 'Sobre Nós',
        careers: 'Carreiras',
        contact: 'Contato',
        blog: 'Blog',
        documentation: 'Documentação',
        support: 'Suporte',
        privacy: 'Privacidade',
        terms: 'Termos de Uso',
      },
      copyright: '© 2024 Quantrex LLC. Todos os direitos reservados.',
    },
    // About Page
    about: {
      hero: {
        title: 'Sobre a',
        titleHighlight: 'Quantrex',
        subtitle: 'Transformando a gestão executiva através de automação inteligente e tecnologia avançada.',
      },
      mission: {
        title: 'Nossa Missão',
        description: 'Capacitar líderes empresariais com ferramentas de gestão inteligente que transformam dados complexos em decisões estratégicas claras, permitindo que CEOs e executivos foquem no que realmente importa: liderar suas equipes rumo ao crescimento sustentável.',
        vision: 'Nossa Visão',
        visionText: 'Ser a plataforma líder mundial em gestão executiva inteligente, redefinindo como empresas tomam decisões e alcançam seus objetivos.',
        values: 'Nossos Valores',
        valuesList: [
          { title: 'Inovação', description: 'Buscamos constantemente novas formas de resolver problemas complexos.' },
          { title: 'Transparência', description: 'Acreditamos em dados claros e comunicação honesta.' },
          { title: 'Excelência', description: 'Comprometidos com a qualidade em tudo que fazemos.' },
          { title: 'Parceria', description: 'O sucesso dos nossos clientes é o nosso sucesso.' },
        ],
      },
      story: {
        title: 'Nossa História',
        paragraphs: [
          'A Quantrex nasceu da frustração de executivos que passavam mais tempo coletando dados do que tomando decisões estratégicas. Fundada em 2020, nossa empresa surgiu com uma missão clara: eliminar o caos de dados e trazer clareza para a gestão executiva.',
          'Começamos como uma pequena equipe de engenheiros e estrategistas de negócios, unidos pela visão de criar uma plataforma que pudesse integrar todas as ferramentas de uma empresa em uma única fonte de verdade.',
          'Hoje, a Quantrex atende empresas em mais de 15 países, ajudando líderes a identificar gargalos de crescimento e tomar decisões baseadas em dados com precisão sobre-humana.',
        ],
        stats: [
          { value: '500+', label: 'Empresas Atendidas' },
          { value: '15+', label: 'Países' },
          { value: '94%', label: 'Taxa de Satisfação' },
          { value: '3.2x', label: 'ROI Médio' },
        ],
      },
      team: {
        title: 'Nossa Equipe',
        subtitle: 'Conheça os especialistas por trás da Quantrex',
        members: [
          { name: 'Carlos Silva', role: 'CEO & Fundador', bio: 'Ex-executivo com 20 anos de experiência em transformação digital e estratégia corporativa.' },
          { name: 'Ana Martinez', role: 'CTO', bio: 'Especialista em automação inteligente e machine learning, liderando nossa inovação tecnológica.' },
          { name: 'Roberto Chen', role: 'COO', bio: 'Responsável por operações globais e sucesso do cliente.' },
          { name: 'Maria Santos', role: 'VP de Produto', bio: 'Focada em criar experiências que transformam a gestão executiva.' },
        ],
      },
      cta: {
        title: 'Pronto para transformar sua gestão?',
        subtitle: 'Junte-se a centenas de empresas que já descobriram o poder da gestão inteligente.',
        button: 'Agende uma Demonstração',
      },
    },
    saas: {
      title: 'Muito além de website estático.',
      subtitle: 'Construímos plataformas vivas: SaaS, apps e sites que trabalham inteligentemente com você.',
      cta: 'Quero meu SaaS',
    },
    chaos: {
      title: 'Caos vs Quantrex',
    },
    faq: {
      title: 'Perguntas Frequentes',
    },
    contact: {
      whatsapp: 'WhatsApp',
      email: 'Email',
    },
    qualify: {
      title: 'Vamos Qualificar Seu Negócio',
      subtitle: 'Responda algumas perguntas para entendermos melhor suas dores e desafios',
      step: 'Etapa',
      of: 'de',
      name: 'Nome',
      email: 'Email',
      company: 'Empresa',
      industry: 'Segmento/Indústria',
      selectIndustry: 'Selecione...',
      industries: {
        saas: 'SaaS',
        ecommerce: 'E-commerce',
        agency: 'Agência',
        consulting: 'Consultoria',
        services: 'Serviços',
        other: 'Outro',
      },
      mainChallenge: 'Qual é seu principal desafio?',
      timeWasted: 'Quanto tempo você perde com tarefas repetitivas?',
      moneyLost: 'Quanto dinheiro você perde por mês com ineficiência?',
      employeeCount: 'Quantos funcionários você tem?',
      wantReduceHeadcount: 'Você gostaria de reduzir custos com pessoal?',
      yes: 'Sim',
      no: 'Não',
      next: 'Próximo',
      submit: 'Enviar',
      success: 'Lead qualificado com sucesso!',
      error: 'Erro ao qualificar lead',
    },
    notFound: {
      title: 'Página Não Encontrada',
      description: 'Desculpe, a página que você está procurando não existe.',
      descriptionLine2: 'Pode ter sido movida ou excluída.',
      goHome: 'Voltar ao Início',
    },
    sandbox: {
      badge: 'Simulador Interativo',
      title: 'TESTE NOSSO SIMULADOR',
      subtitle: 'Explore um ambiente ficticio completo sem conectar dados reais.',
      whenYouEnter: 'Quando voce entrar no Sandbox:',
      feature1: 'Veja Oliver (nossa IA) operando seu negocio em tempo real',
      feature2: 'Atenda ligacoes, envie emails, feche vendas - tudo simulado',
      feature3: 'Explore 7 dias de operacao em 5 minutos',
      feature4: 'Faca todos os testes que quiser - dados 100% ficticios',
      feature5: 'Entenda o poder da automacao na SUA empresa',
      importantTitle: 'IMPORTANTE',
      importantText: 'Nao conecte dados reais ainda.',
      importantDescription: 'Use o sandbox para aprender primeiro. Experimente todas as funcoes, entenda como funciona, e depois conecte seus dados de verdade.',
      tipLabel: 'Dica importante',
      tipContent: 'Voce pode voltar aos dados reais a qualquer momento. O sandbox e apenas para aprendizado seguro.',
      button: 'Entrar no Sandbox Agora',
      buttonTooltip: 'Clique para comecar a exploracao segura',
      secureBadge: '100% Seguro - Dados Ficticios',
      companiesCounter: 'empresas testaram hoje',
    },
  },
  en: {
    // Navigation
    nav: {
      features: 'Features',
      solutions: 'Solutions',
      caseStudies: 'Success Stories',
      contact: 'Contact',
      signIn: 'Sign In',
      bookDemo: 'Book Demo',
      pricing: 'Pricing',
      saasAppsWebsites: 'SaaS, Apps & Websites',
      dashboard: 'Dashboard',
      sandbox: '🎯 Simulation Mode',
      sandboxBadge: 'FREE',
    },
    // Hero Section
    hero: {
      title: 'Find your growth',
      titleHighlight: 'bottleneck.',
      subtitle: 'Quantrex pulls in all your data, shows you what to fix, and helps you',
      subtitleHighlight: 'lead your team like a CEO',
      subtitleEnd: '— so the work actually gets done.',
      badge: 'Chat with Oliver',
      assistantSubtitle: 'An intelligent assistant that processes millions of data in real time — ',
      assistantSubtitleHighlight: 'while you focus on what matters',
      rotatingTexts: [
        'Am I getting enough leads?',
        'What is my marketing ROI?',
        'Where is my operational bottleneck?',
        'How to optimize my supply chain?',
      ],
      cta: 'Book Free Growth Session',
      secondaryCta: 'Free Metrics Assessment',
    },
    // Process Section
    process: {
      title: 'From data chaos to growth clarity',
      titleHighlight: 'in four weeks.',
      subtitle: "Here's how we find and",
      subtitleHighlight: "fix what's actually broken in your business.",
      steps: [
        {
          icon: 'link',
          title: 'Connect Your Data',
          description: 'Link all your tools in the blink of an eye. CRM, accounting, marketing, analytics — Quantrex unifies everything into a single source of truth. No code required.',
        },
        {
          icon: 'chart',
          title: 'Build Your Scorecard',
          description: 'Our AI analyzes your unified data to identify the metrics that actually predict growth. Stop drowning in dashboards. Focus on what moves the needle.',
        },
        {
          icon: 'target',
          title: 'Find Your Constraint',
          description: 'Using the Theory of Constraints and best practices from thousands of companies, Quantrex pinpoints the single bottleneck limiting your growth. Most CEOs never find it.',
        },
        {
          icon: 'calendar',
          title: 'Win the Week',
          badge: 'Coming Soon',
          description: 'Transform scattered updates into focused Monday leadership meetings. Every metric, owner, and action in one view. Watch accountability and velocity skyrocket.',
        },
      ],
    },
    // Dashboard Labels
    dashboard: {
      weeklyScore: 'Weekly Performance Score',
      weeklyTrend: 'WEEKLY TREND',
      aboveTarget: 'ABOVE TARGET',
      performance: 'Performance',
      analysisComplete: 'ANALYSIS COMPLETE',
      excellentPerformance: 'Excellent performance this week with 87% overall score placing us in the efficiency benchmarks.',
      marketing: 'MARKETING',
      websiteVisitors: 'Website Visitors',
      leadConversion: 'Lead Conversion',
      campaignROI: 'Campaign ROI',
      pipelineVelocity: 'Pipeline Velocity',
      products: 'PRODUCTS',
      featureAdoption: 'Feature Adoption',
      sprintVelocity: 'Sprint Velocity',
      operations: 'OPERATIONS',
      systemUptime: 'System Uptime',
      finance: 'FINANCE',
      burnRate: 'Burn Rate',
      ofGoal: 'of goal',
    },
    // Single Source Section
    singleSource: {
      title: "The single source of truth you've always wanted.",
      subtitle: 'Finally. All your tools, metrics, and data in',
      subtitleHighlight: 'one intelligent system.',
    },
    // Scorecard Section
    scorecard: {
      title: 'Your Precision Scorecard: We measure what actually matters',
      highlight: 'Stop drowning in vanity metrics.',
      description: 'We analyze your entire business to surface the 12-15 KPIs that actually predict growth. Always visible, always up to date.',
      features: [
        {
          icon: 'ai',
          title: 'AI-Powered Analysis',
          description: 'Our AI looks through all your data under the hood — so you can stay focused on the 12-15 high level numbers that actually matter.',
        },
        {
          icon: 'indicators',
          title: 'Leading Indicators',
          description: "Measuring revenue is like driving in the rear view mirror. We look at the leading indicators to help you fix problems before they happen.",
        },
        {
          icon: 'insights',
          title: 'Clear And Actionable Insights',
          description: 'Stop fighting with the spreadsheet from hell. We color code everything and tell you exactly where to look for your next move.',
        },
      ],
    },
    // Metrics Section
    metrics: {
      title: 'Metrics that tell a story',
      subtitle: 'Select your industry to see the metrics that matter most for your business:',
      industries: ['SaaS', 'E-commerce', 'Manufacturing', 'Services', 'Retail'],
    },
    // Technology Section
    technology: {
      title: 'Technological infrastructure that redefines possibilities',
      features: [
        {
          title: 'Advanced Predictive Modeling',
          description: 'Proprietary deep learning algorithms trained on decades of global corporate data, capable of predicting market trends with 94% accuracy.',
        },
        {
          title: 'Real-Time Dynamic Monitoring',
          description: 'Executive dashboards powered by live data streaming, with automatic alerts for anomalies and emerging opportunities.',
        },
        {
          title: 'Blockchain for Secure Contracts',
          description: 'All contracts and transactions are recorded on private blockchain, ensuring immutability and auditable transparency.',
        },
        {
          title: 'Advanced Process Automation',
          description: 'Next-generation RPA eliminates repetitive tasks, frees human capital for creative functions, and reduces operational errors to zero.',
        },
      ],
    },
    // CTA Section
    cta: {
      title: 'You lead the future.',
      subtitle: 'We manage the present.',
      button: 'Get Started',
      secondaryButton: 'Contact Us',
    },
    // Footer
    footer: {
      description: 'Intelligent Executive Management for the New Corporate Era. Transforming data into decisions with precision and advanced automation.',
      product: 'Product',
      company: 'Company',
      resources: 'Resources',
      legal: 'Legal',
      links: {
        features: 'Features',
        pricing: 'Pricing',
        integrations: 'Integrations',
        about: 'About Us',
        careers: 'Careers',
        contact: 'Contact',
        blog: 'Blog',
        documentation: 'Documentation',
        support: 'Support',
        privacy: 'Privacy',
        terms: 'Terms of Service',
      },
      copyright: '© 2024 Quantrex LLC. All rights reserved.',
    },
    // About Page
    about: {
      hero: {
        title: 'About',
        titleHighlight: 'Quantrex',
        subtitle: 'Transforming executive management through intelligent automation and advanced technology.',
      },
      mission: {
        title: 'Our Mission',
        description: 'Empower business leaders with intelligent management tools that transform complex data into clear strategic decisions, allowing CEOs and executives to focus on what really matters: leading their teams towards sustainable growth.',
        vision: 'Our Vision',
        visionText: 'To be the world\'s leading platform in intelligent executive management, redefining how companies make decisions and achieve their goals.',
        values: 'Our Values',
        valuesList: [
          { title: 'Innovation', description: 'We constantly seek new ways to solve complex problems.' },
          { title: 'Transparency', description: 'We believe in clear data and honest communication.' },
          { title: 'Excellence', description: 'Committed to quality in everything we do.' },
          { title: 'Partnership', description: 'Our clients\' success is our success.' },
        ],
      },
      story: {
        title: 'Our Story',
        paragraphs: [
          'Quantrex was born from the frustration of executives who spent more time collecting data than making strategic decisions. Founded in 2020, our company emerged with a clear mission: eliminate data chaos and bring clarity to executive management.',
          'We started as a small team of engineers and business strategists, united by the vision of creating a platform that could integrate all of a company\'s tools into a single source of truth.',
          'Today, Quantrex serves companies in more than 15 countries, helping leaders identify growth bottlenecks and make data-driven decisions with superhuman precision.',
        ],
        stats: [
          { value: '500+', label: 'Companies Served' },
          { value: '15+', label: 'Countries' },
          { value: '94%', label: 'Satisfaction Rate' },
          { value: '3.2x', label: 'Average ROI' },
        ],
      },
      team: {
        title: 'Our Team',
        subtitle: 'Meet the experts behind Quantrex',
        members: [
          { name: 'Carlos Silva', role: 'CEO & Founder', bio: 'Former executive with 20 years of experience in digital transformation and corporate strategy.' },
          { name: 'Ana Martinez', role: 'CTO', bio: 'AI and machine learning specialist, leading our technological innovation.' },
          { name: 'Roberto Chen', role: 'COO', bio: 'Responsible for global operations and customer success.' },
          { name: 'Maria Santos', role: 'VP of Product', bio: 'Focused on creating experiences that transform executive management.' },
        ],
      },
      cta: {
        title: 'Ready to transform your management?',
        subtitle: 'Join hundreds of companies that have already discovered the power of intelligent management.',
        button: 'Schedule a Demo',
      },
    },
    saas: {
      title: 'Much more than a static website.',
      subtitle: 'We build living platforms: SaaS, apps and sites that think with you.',
      cta: 'I want my SaaS',
    },
    chaos: {
      title: 'Chaos vs Quantrex',
    },
    faq: {
      title: 'Frequently Asked Questions',
    },
    contact: {
      whatsapp: 'WhatsApp',
      email: 'Email',
    },
    qualify: {
      title: 'Let\'s Qualify Your Business',
      subtitle: 'Answer a few questions so we can better understand your pain points and challenges',
      step: 'Step',
      of: 'of',
      name: 'Name',
      email: 'Email',
      company: 'Company',
      industry: 'Segment/Industry',
      selectIndustry: 'Select...',
      industries: {
        saas: 'SaaS',
        ecommerce: 'E-commerce',
        agency: 'Agency',
        consulting: 'Consulting',
        services: 'Services',
        other: 'Other',
      },
      mainChallenge: 'What is your main challenge?',
      timeWasted: 'How much time do you waste on repetitive tasks?',
      moneyLost: 'How much money do you lose per month due to inefficiency?',
      employeeCount: 'How many employees do you have?',
      wantReduceHeadcount: 'Would you like to reduce personnel costs?',
      yes: 'Yes',
      no: 'No',
      next: 'Next',
      submit: 'Submit',
      success: 'Lead qualified successfully!',
      error: 'Error qualifying lead',
    },
    notFound: {
      title: 'Page Not Found',
      description: 'Sorry, the page you are looking for doesn\'t exist.',
      descriptionLine2: 'It may have been moved or deleted.',
      goHome: 'Go Home',
    },
    sandbox: {
      badge: 'Interactive Simulator',
      title: 'TRY OUR SIMULATOR',
      subtitle: 'Explore a complete fictional environment without connecting real data.',
      whenYouEnter: 'When you enter the Sandbox:',
      feature1: 'See Oliver (our AI) running your business in real time',
      feature2: 'Answer calls, send emails, close sales - all simulated',
      feature3: 'Explore 7 days of operation in 5 minutes',
      feature4: 'Do all the tests you want - 100% fictional data',
      feature5: 'Understand the power of automation in YOUR company',
      importantTitle: 'IMPORTANT',
      importantText: 'Don\'t connect real data yet.',
      importantDescription: 'Use the sandbox to learn first. Try all the features, understand how it works, then connect your real data.',
      tipLabel: 'Important tip',
      tipContent: 'You can return to real data at any time. The sandbox is just for safe learning.',
      button: 'Enter Sandbox Now',
      buttonTooltip: 'Click to start the safe exploration',
      secureBadge: '100% Safe - Fictional Data',
      companiesCounter: 'companies tested today',
    },
  },
  es: {
    // Navigation
    nav: {
      features: 'Características',
      solutions: 'Soluciones',
      caseStudies: 'Casos de Éxito',
      contact: 'Contacto',
      signIn: 'Iniciar Sesión',
      bookDemo: 'Agendar Demo',
      pricing: 'Precios',
      saasAppsWebsites: 'SaaS, Apps y Sitios Web',
      dashboard: 'Panel de Control',
      sandbox: '🎯 Modo Simulación',
      sandboxBadge: 'GRATIS',
    },
    // Hero Section
    hero: {
      title: 'Encuentra tu cuello de botella de',
      titleHighlight: 'crecimiento.',
      subtitle: 'Quantrex integra todos tus datos, te muestra qué arreglar y te ayuda a',
      subtitleHighlight: 'liderar tu equipo como un CEO',
      subtitleEnd: '— para que el trabajo realmente se haga.',
      badge: 'Habla con Oliver',
      assistantSubtitle: 'Un asistente inteligente que procesa millones de datos en tiempo real — ',
      assistantSubtitleHighlight: 'mientras te enfocas en lo que importa',
      rotatingTexts: [
        '¿Estoy generando suficientes leads?',
        '¿Cuál es mi ROI de marketing?',
        '¿Dónde está mi cuello de botella operacional?',
        '¿Cómo optimizar mi cadena de suministro?',
      ],
      cta: 'Agendar Sesión Gratuita',
      secondaryCta: 'Evaluación de Métricas Gratis',
    },
    // Process Section
    process: {
      title: 'Del caos de datos a la claridad de crecimiento',
      titleHighlight: 'en cuatro semanas.',
      subtitle: 'Así es como encontramos y',
      subtitleHighlight: 'arreglamos lo que realmente está roto en tu negocio.',
      steps: [
        {
          icon: 'link',
          title: 'Conecta Tus Datos',
          description: 'Integra todas tus herramientas en un abrir y cerrar de ojos. CRM, contabilidad, marketing, analytics — Quantrex unifica todo en una única fuente de verdad. Sin código requerido.',
        },
        {
          icon: 'chart',
          title: 'Construye Tu Scorecard',
          description: 'Nuestra IA analiza tus datos unificados para identificar las métricas que realmente predicen crecimiento. Deja de ahogarte en dashboards. Enfócate en lo que mueve la aguja.',
        },
        {
          icon: 'target',
          title: 'Encuentra Tu Restricción',
          description: 'Usando la Teoría de las Restricciones y mejores prácticas de miles de empresas, Quantrex identifica el único cuello de botella que limita tu crecimiento. La mayoría de los CEOs nunca lo encuentran.',
        },
        {
          icon: 'calendar',
          title: 'Gana la Semana',
          badge: 'Próximamente',
          description: 'Transforma actualizaciones dispersas en reuniones de liderazgo enfocadas los lunes. Cada métrica, propietario y acción en una sola vista. Observa cómo la responsabilidad y velocidad se disparan.',
        },
      ],
    },
    // Dashboard Labels
    dashboard: {
      weeklyScore: 'Puntuación Semanal de Rendimiento',
      weeklyTrend: 'TENDENCIA SEMANAL',
      aboveTarget: 'SOBRE LA META',
      performance: 'Rendimiento',
      analysisComplete: 'ANÁLISIS COMPLETO',
      excellentPerformance: 'Excelente rendimiento esta semana con 87% de puntuación general en los benchmarks de eficiencia.',
      marketing: 'MARKETING',
      websiteVisitors: 'Visitantes del Sitio',
      leadConversion: 'Conversión de Leads',
      campaignROI: 'ROI de Campaña',
      pipelineVelocity: 'Velocidad del Pipeline',
      products: 'PRODUCTOS',
      featureAdoption: 'Adopción de Funciones',
      sprintVelocity: 'Velocidad del Sprint',
      operations: 'OPERACIONES',
      systemUptime: 'Uptime del Sistema',
      finance: 'FINANZAS',
      burnRate: 'Tasa de Quema',
      ofGoal: 'de la meta',
    },
    // Single Source Section
    singleSource: {
      title: 'La única fuente de verdad que siempre quisiste.',
      subtitle: 'Finalmente. Todas tus herramientas, métricas y datos en',
      subtitleHighlight: 'un sistema inteligente.',
    },
    // Scorecard Section
    scorecard: {
      title: 'Tu Scorecard de Precisión: Medimos lo que realmente importa',
      highlight: 'Deja de ahogarte en métricas de vanidad.',
      description: 'Analizamos todo tu negocio para revelar los 12-15 KPIs que realmente predicen crecimiento. Siempre visibles, siempre actualizados.',
      features: [
        {
          icon: 'ai',
          title: 'Análisis Inteligente',
          description: 'Nuestra automatización inteligente analiza todos tus datos internamente — para que puedas mantenerte enfocado en los 12-15 números de alto nivel que realmente importan.',
        },
        {
          icon: 'indicators',
          title: 'Indicadores Adelantados',
          description: 'Medir ingresos es como conducir mirando por el espejo retrovisor. Miramos los indicadores adelantados para ayudarte a resolver problemas antes de que ocurran.',
        },
        {
          icon: 'insights',
          title: 'Insights Claros y Accionables',
          description: 'Deja de pelear con hojas de cálculo del infierno. Codificamos todo por colores y te decimos exactamente dónde buscar para tu próximo movimiento.',
        },
      ],
    },
    // Metrics Section
    metrics: {
      title: 'Métricas que cuentan una historia',
      subtitle: 'Selecciona tu industria para ver las métricas que más importan para tu negocio:',
      industries: ['SaaS', 'E-commerce', 'Manufactura', 'Servicios', 'Retail'],
    },
    // Technology Section
    technology: {
      title: 'Infraestructura tecnológica que redefine posibilidades',
      features: [
        {
          title: 'Modelado Predictivo Avanzado',
          description: 'Algoritmos propietarios de aprendizaje profundo entrenados en décadas de datos corporativos globales, capaces de predecir tendencias de mercado con 94% de precisión.',
        },
        {
          title: 'Monitoreo Dinámico en Tiempo Real',
          description: 'Dashboards ejecutivos alimentados por streaming de datos en vivo, con alertas automáticas para anomalías y oportunidades emergentes.',
        },
        {
          title: 'Blockchain para Contratos Seguros',
          description: 'Todos los contratos y transacciones se registran en blockchain privado, garantizando inmutabilidad y transparencia auditable.',
        },
        {
          title: 'Automatización Avanzada de Procesos',
          description: 'RPA de próxima generación elimina tareas repetitivas, libera capital humano para funciones creativas y reduce errores operacionales a cero.',
        },
      ],
    },
    // CTA Section
    cta: {
      title: 'Tú lideras el futuro.',
      subtitle: 'Nosotros gestionamos el presente.',
      button: 'Comenzar Ahora',
      secondaryButton: 'Contáctanos',
    },
    // Footer
    footer: {
      description: 'Gestión Ejecutiva Inteligente para la Nueva Era Corporativa. Transformando datos en decisiones con precisión y automatización avanzada.',
      product: 'Producto',
      company: 'Empresa',
      resources: 'Recursos',
      legal: 'Legal',
      links: {
        features: 'Características',
        pricing: 'Precios',
        integrations: 'Integraciones',
        about: 'Sobre Nosotros',
        careers: 'Carreras',
        contact: 'Contacto',
        blog: 'Blog',
        documentation: 'Documentación',
        support: 'Soporte',
        privacy: 'Privacidad',
        terms: 'Términos de Servicio',
      },
      copyright: '© 2024 Quantrex LLC. Todos los derechos reservados.',
    },
    // About Page
    about: {
      hero: {
        title: 'Sobre',
        titleHighlight: 'Quantrex',
        subtitle: 'Transformando la gestión ejecutiva a través de automatización inteligente y tecnología avanzada.',
      },
      mission: {
        title: 'Nuestra Misión',
        description: 'Capacitar a los líderes empresariales con herramientas de gestión inteligente que transforman datos complejos en decisiones estratégicas claras, permitiendo que CEOs y ejecutivos se enfoquen en lo que realmente importa: liderar sus equipos hacia el crecimiento sostenible.',
        vision: 'Nuestra Visión',
        visionText: 'Ser la plataforma líder mundial en gestión ejecutiva inteligente, redefiniendo cómo las empresas toman decisiones y alcanzan sus objetivos.',
        values: 'Nuestros Valores',
        valuesList: [
          { title: 'Innovación', description: 'Buscamos constantemente nuevas formas de resolver problemas complejos.' },
          { title: 'Transparencia', description: 'Creemos en datos claros y comunicación honesta.' },
          { title: 'Excelencia', description: 'Comprometidos con la calidad en todo lo que hacemos.' },
          { title: 'Asociación', description: 'El éxito de nuestros clientes es nuestro éxito.' },
        ],
      },
      story: {
        title: 'Nuestra Historia',
        paragraphs: [
          'Quantrex nació de la frustración de ejecutivos que pasaban más tiempo recolectando datos que tomando decisiones estratégicas. Fundada en 2020, nuestra empresa surgió con una misión clara: eliminar el caos de datos y traer claridad a la gestión ejecutiva.',
          'Comenzamos como un pequeño equipo de ingenieros y estrategas de negocios, unidos por la visión de crear una plataforma que pudiera integrar todas las herramientas de una empresa en una única fuente de verdad.',
          'Hoy, Quantrex atiende empresas en más de 15 países, ayudando a líderes a identificar cuellos de botella de crecimiento y tomar decisiones basadas en datos con precisión sobrehumana.',
        ],
        stats: [
          { value: '500+', label: 'Empresas Atendidas' },
          { value: '15+', label: 'Países' },
          { value: '94%', label: 'Tasa de Satisfacción' },
          { value: '3.2x', label: 'ROI Promedio' },
        ],
      },
      team: {
        title: 'Nuestro Equipo',
        subtitle: 'Conoce a los expertos detrás de Quantrex',
        members: [
          { name: 'Carlos Silva', role: 'CEO y Fundador', bio: 'Ex-ejecutivo con 20 años de experiencia en transformación digital y estrategia corporativa.' },
          { name: 'Ana Martinez', role: 'CTO', bio: 'Especialista en IA y machine learning, liderando nuestra innovación tecnológica.' },
          { name: 'Roberto Chen', role: 'COO', bio: 'Responsable de operaciones globales y éxito del cliente.' },
          { name: 'Maria Santos', role: 'VP de Producto', bio: 'Enfocada en crear experiencias que transforman la gestión ejecutiva.' },
        ],
      },
      cta: {
        title: '¿Listo para transformar tu gestión?',
        subtitle: 'Únete a cientos de empresas que ya descubrieron el poder de la gestión inteligente.',
        button: 'Agenda una Demostración',
      },
    },
    saas: {
      title: 'Mucho más que un sitio web estático.',
      subtitle: 'Construimos plataformas vivas: SaaS, aplicaciones y sitios que piensan contigo.',
      cta: 'Quiero mi SaaS',
    },
    chaos: {
      title: 'Caos vs Quantrex',
    },
    faq: {
      title: 'Preguntas Frecuentes',
    },
    contact: {
      whatsapp: 'WhatsApp',
      email: 'Correo Electrónico',
    },
    qualify: {
      title: 'Vamos Calificar Tu Negocio',
      subtitle: 'Responde algunas preguntas para que entendamos mejor tus puntos de dolor y desafíos',
      step: 'Paso',
      of: 'de',
      name: 'Nombre',
      email: 'Correo',
      company: 'Empresa',
      industry: 'Segmento/Industria',
      selectIndustry: 'Selecciona...',
      industries: {
        saas: 'SaaS',
        ecommerce: 'E-commerce',
        agency: 'Agencia',
        consulting: 'Consultoría',
        services: 'Servicios',
        other: 'Otro',
      },
      mainChallenge: '¿Cuál es tu principal desafío?',
      timeWasted: '¿Cuánto tiempo pierdes en tareas repetitivas?',
      moneyLost: '¿Cuánto dinero pierdes al mes por ineficiencia?',
      employeeCount: '¿Cuántos empleados tienes?',
      wantReduceHeadcount: '¿Te gustaría reducir costos de personal?',
      yes: 'Sí',
      no: 'No',
      next: 'Siguiente',
      submit: 'Enviar',
      success: '¡Lead calificado exitosamente!',
      error: 'Error al calificar lead',
    },
    notFound: {
      title: 'Página No Encontrada',
      description: 'Lo sentimos, la página que buscas no existe.',
      descriptionLine2: 'Puede haber sido movida o eliminada.',
      goHome: 'Volver al Inicio',
    },
    sandbox: {
      badge: 'Simulador Interactivo',
      title: 'PRUEBA NUESTRO SIMULADOR',
      subtitle: 'Explora un ambiente ficticio completo sin conectar datos reales.',
      whenYouEnter: 'Cuando entres al Sandbox:',
      feature1: 'Ve a Oliver (nuestra IA) operando tu negocio en tiempo real',
      feature2: 'Responde llamadas, envia emails, cierra ventas - todo simulado',
      feature3: 'Explora 7 dias de operacion en 5 minutos',
      feature4: 'Haz todas las pruebas que quieras - datos 100% ficticios',
      feature5: 'Entiende el poder de la automatizacion en TU empresa',
      importantTitle: 'IMPORTANTE',
      importantText: 'No conectes datos reales todavia.',
      importantDescription: 'Usa el sandbox para aprender primero. Prueba todas las funciones, entiende como funciona, y luego conecta tus datos reales.',
      tipLabel: 'Consejo importante',
      tipContent: 'Puedes volver a los datos reales en cualquier momento. El sandbox es solo para aprendizaje seguro.',
      button: 'Entrar al Sandbox Ahora',
      buttonTooltip: 'Haz clic para comenzar la exploracion segura',
      secureBadge: '100% Seguro - Datos Ficticios',
      companiesCounter: 'empresas probaron hoy',
    },
  },
};

export type Translations = typeof translations.pt;

export const getTranslation = (lang: Language): Translations => {
  return translations[lang];
};

export const languageNames: Record<Language, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export const languageFlags: Record<Language, string> = {
  pt: '🇧🇷',
  en: '🇺🇸',
  es: '🇪🇸',
};
