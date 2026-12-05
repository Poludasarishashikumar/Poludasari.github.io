export const NAV_ITEMS = [
  { id: 'home', label: 'Home', railLabel: '00 // Home' },
  { id: 'about', label: 'About', railLabel: '01 // About' },
  { id: 'skills', label: 'Skills', railLabel: '02 // Skills' },
  { id: 'experience', label: 'Experience', railLabel: '03 // Experience' },
  { id: 'projects', label: 'Projects', railLabel: '04 // Projects' },
  { id: 'education', label: 'Education', railLabel: '05 // Education' },
  { id: 'contact', label: 'Contact', railLabel: '06 // Contact' },
];

export const HERO_ROLES = [
  'Ruby on Rails Apps',
  'Multi-Tenant B2B SaaS',
  'React & JS Frontends',
  'Scalable REST APIs',
  'Stripe & QuickBooks Sync',
];

export const METRICS = [
  { count: 2, suffix: '+ Yrs', label: 'Production Engineering Experience' },
  { count: 15, suffix: '+', label: 'B2B SaaS Functional Areas Delivered' },
  { count: 10, suffix: 'k+', label: 'Monthly Active Users Supported' },
  { count: 40, suffix: '%', label: 'Faster Content Creation via OpenAI' },
];

export const ABOUT_HIGHLIGHTS = [
  'Multi-Tenant Data Isolation',
  'Contract & Usage-Based Billing',
  'Stripe & QuickBooks Sync',
  'Passwordless SSO & Security',
  'Legacy to AC2 Modernization',
  'Agile Delivery & Code Reviews',
];

export const FUNCTIONAL_AREAS = [
  { num: '01', name: 'Contracts & Agreements' },
  { num: '02', name: 'Automated Invoicing' },
  { num: '03', name: 'Subscriptions Engine' },
  { num: '04', name: 'Custom Billing Terms' },
  { num: '05', name: 'Usage Metering Workflows' },
  { num: '06', name: 'Retainer & One-Time Pricing' },
  { num: '07', name: 'Stripe Payment Processing' },
  { num: '08', name: 'QuickBooks Accounting Sync' },
  { num: '09', name: 'Multi-Tenant Companies' },
  { num: '10', name: 'Products & Services Catalog' },
  { num: '11', name: 'Financial Transactions' },
  { num: '12', name: 'Account Management' },
  { num: '13', name: 'Users & Invitations' },
  { num: '14', name: 'Roles & Permissions (RBAC)' },
  { num: '15', name: 'Agency Workflows & AC2 Migration' },
];

export const SKILL_FILTERS = [
  { id: 'all', label: 'All Categories' },
  { id: 'backend', label: 'Backend & Languages' },
  { id: 'frontend', label: 'Frontend UI' },
  { id: 'database', label: 'Databases' },
  { id: 'integrations', label: 'Integrations & Engineering' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    category: 'backend',
    icon: '{ }',
    title: 'Languages',
    subtitle: 'Core Programming',
    bars: [
      { name: 'Ruby', percent: 95 },
      { name: 'JavaScript (ES6+)', percent: 92 },
      { name: 'SQL', percent: 90 },
    ],
    tags: ['Ruby', 'JavaScript', 'SQL', 'Python', 'Java'],
  },
  {
    id: 'backend-arch',
    category: 'backend',
    icon: '⚙️',
    title: 'Backend Architecture',
    subtitle: 'Server & API Systems',
    bars: [
      { name: 'Ruby on Rails', percent: 96 },
      { name: 'RESTful API Design', percent: 94 },
      { name: 'MVC & Object-Oriented Design', percent: 92 },
    ],
    tags: ['Ruby on Rails', 'REST APIs', 'MVC', 'OOP', 'Multi-Tenancy'],
  },
  {
    id: 'frontend-dev',
    category: 'frontend',
    icon: '⚛️',
    title: 'Frontend Development',
    subtitle: 'Interactive Web Interfaces',
    bars: [
      { name: 'React.js', percent: 90 },
      { name: 'HTML5 & Modern CSS3', percent: 92 },
      { name: 'Angular', percent: 82 },
    ],
    tags: ['React', 'JavaScript', 'Angular', 'HTML5', 'CSS3'],
  },
  {
    id: 'databases',
    category: 'database',
    icon: '🗄️',
    title: 'Databases & Storage',
    subtitle: 'Relational & NoSQL',
    bars: [
      { name: 'MySQL & Relational SQL', percent: 92 },
      { name: 'MongoDB', percent: 90 },
      { name: 'Schema Design & Migrations', percent: 91 },
    ],
    tags: ['MySQL', 'MongoDB', 'SQL', 'Schema Design', 'Tenant Isolation'],
  },
  {
    id: 'third-party',
    category: 'integrations',
    icon: '🔌',
    title: 'Third-Party Integrations',
    subtitle: 'Fintech, AI & Auth',
    bars: [
      { name: 'Stripe Payments API', percent: 94 },
      { name: 'QuickBooks Accounting Sync', percent: 90 },
      { name: 'OpenAI & REST Integrations', percent: 92 },
    ],
    tags: ['Stripe Payments', 'QuickBooks', 'OpenAI API', 'Passwordless SSO', 'Webhooks'],
  },
  {
    id: 'engineering',
    category: 'integrations',
    icon: '🚀',
    title: 'Engineering & Agile',
    subtitle: 'SDLC & Quality',
    bars: [
      { name: 'End-to-End Feature Development', percent: 95 },
      { name: 'Production Debugging & QA', percent: 93 },
      { name: 'Git, Jira, Code Reviews & Agile', percent: 94 },
    ],
    tags: ['API Design', 'Debugging', 'Git', 'Jira', 'Code Reviews', 'Agile Sprints'],
  },
];

export const EXPERIENCES = [
  {
    role: 'Software Engineer',
    company: 'Vyshnavi Information Technology',
    period: '01/2024 – 01/2026',
    location: 'Bangalore, India',
    bullets: [
      'Developed and maintained production applications using <strong>Ruby on Rails, JavaScript, and MongoDB</strong>, supporting <strong>10k+ monthly active users</strong>.',
      'Worked on <strong>Account Console</strong>, a centralized multi-tenant B2B SaaS platform for billing and account management across multiple customer companies and products/services.',
      'Delivered and supported <strong>15+ functional areas</strong>, including contracts, invoices, billing terms, companies, products/services, transactions, subscriptions, usage tracking, payments, users, roles/permissions, and invitations.',
      'Built and maintained <strong>REST APIs and Rails MVC/OOP components</strong>, including backend logic, database changes, and frontend integrations.',
      'Worked on <strong>contract-driven billing</strong> with retainer, usage-based, and one-time pricing, supporting automated invoice generation for complex customer agreements.',
      'Implemented and maintained <strong>usage metering workflows</strong> used to track service consumption for accurate billing.',
      'Integrated with <strong>Stripe</strong> for payment processing and <strong>QuickBooks</strong> for automated accounting synchronization.',
      'Contributed to <strong>multi-tenant workflows</strong> for tenant/customer companies and strict data isolation.',
      'Worked on account management, user invitations, agency workflows, and migration from legacy modules toward the newer company-based <strong>AC2 architecture</strong>.',
      'Collaborated with QA and product teams on testing, code reviews, Agile delivery, debugging, and production issue resolution.',
    ],
    tags: [
      'Ruby on Rails',
      'JavaScript',
      'MySQL',
      'MongoDB',
      'REST APIs',
      'Stripe API',
      'QuickBooks',
      'Multi-Tenant SaaS',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Vyshnavi Information Technology',
    period: '02/2023 – 05/2023',
    location: 'Bangalore, India',
    bullets: [
      'Built an end-to-end demo application using <strong>Ruby on Rails and Angular</strong>, implementing production-style features and REST API integrations.',
      'Assisted with bug fixes, testing, technical documentation, and feature enhancements while participating in Agile sprints.',
      'Contributed to <strong>3 feature rollouts in 12 weeks</strong> with high code quality.',
    ],
    tags: ['Ruby on Rails', 'Angular', 'REST APIs', 'Agile Sprints'],
  },
];

export const PROJECTS = [
  {
    category: 'B2B SaaS Billing Platform',
    badgeClass: 'badge-saas',
    impact: '10k+ MAU • 15+ Modules',
    title: 'Account Console',
    summary:
      'Centralized multi-tenant B2B SaaS billing and account management platform supporting complex customer agreements, automated invoicing, and financial synchronization.',
    features: [
      'Engineered end-to-end workflows for contracts, invoicing, subscriptions, usage metering, payments, products/services, and customer account management.',
      'Integrated with <strong>Stripe</strong> for automated payment processing and <strong>QuickBooks</strong> for real-time accounting synchronization.',
      'Led initiatives across <strong>AC2 modernization</strong> and legacy module migration to company-based multi-tenant architecture.',
    ],
    stack: ['Ruby on Rails', 'MySQL', 'MongoDB', 'Stripe', 'QuickBooks'],
    link: { href: '#experience', label: 'Case Study →', external: false },
  },
  {
    category: 'Identity & Access (IAM)',
    badgeClass: 'badge-security',
    impact: '~2× Faster Login',
    title: 'Centralized Authentication Platform',
    summary:
      'Unified Single Sign-On (SSO) and authentication analytics platform providing seamless identity management across multiple enterprise applications.',
    features: [
      'Engineered <strong>passwordless SSO</strong> authentication workflows, enabling approximately <strong>2× faster login</strong> times for end users.',
      'Built comprehensive <strong>admin analytics dashboards</strong> for monitoring login activity across authentication methods and connected applications.',
      'Resolved critical backend and frontend concurrency and state issues to significantly improve overall platform stability.',
    ],
    stack: ['React', 'JavaScript', 'REST APIs', 'Passwordless SSO', 'Analytics UI'],
    link: { href: '#contact', label: 'Inquire Details →', external: false },
  },
  {
    category: 'AI-Powered CMS',
    badgeClass: 'badge-ai',
    impact: '+40% Creation Speed',
    title: 'AI Content Management System',
    summary:
      'Multi-client Content Management System enhanced with generative AI workflows and modernized security dependencies.',
    features: [
      'Implemented <strong>OpenAI API integration</strong> directly into editorial workflows, improving content creation speed by approximately <strong>40%</strong> across multiple clients.',
      'Migrated deprecated and vulnerable dependencies to modern, secure <strong>Ruby gems</strong>, strengthening system security and runtime stability.',
      'Optimized MongoDB document queries and JavaScript frontend interactions for rapid publishing.',
    ],
    stack: ['Ruby on Rails', 'MongoDB', 'JavaScript', 'OpenAI API'],
    link: { href: '#contact', label: 'Inquire Details →', external: false },
  },
  {
    category: 'Computer Vision & ML',
    badgeClass: 'badge-ml',
    impact: 'Team Lead • Open Source',
    title: 'Sign Language Detection System',
    summary:
      'Assistive machine learning prototype designed to bridge non-verbal communication gaps by automatically detecting and translating hand gestures in real time.',
    features: [
      'Led a student engineering team to build a pattern and gesture recognition pipeline using Python and computer vision techniques.',
      'Enabled accessible, cost-effective two-way communication between speech/hearing-impaired individuals and the broader community.',
    ],
    stack: ['Python', 'Machine Learning', 'Computer Vision'],
    link: {
      href: 'https://github.com/Poludasarishashikumar/SignLanguage_Detection_Project',
      label: 'GitHub Repo ↗',
      external: true,
    },
  },
];
