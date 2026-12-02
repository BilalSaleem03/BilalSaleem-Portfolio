export const PROFILE = {
  name: 'Muhammad Bilal Saleem',
  shortName: 'Bilal Saleem',
  monogram: '<bs/>',
  role: 'Full Stack & AI Engineer',
  email: 'mr.bilalsaleem2003@gmail.com',
  phone: '+92 3220656582',
  phoneHref: 'tel:+923220656582',
  location: 'Islamabad, Pakistan',
  university: 'COMSATS University Islamabad',
  degree: 'Bachelor of Computer Sciences',
  graduationPeriod: '2023 - 2026',
  cgpa: '3.90 / 4.00',
  githubUrl: 'https://github.com/BilalSaleem03',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-bilal-saleem-a175412a4/',
  resumePath: '/resume.pdf',
  resumeFilename: 'Muhammad_Bilal_Saleem_Resume.pdf',
  summaryParagraphs: [
    'Result-oriented Computer Science undergraduate specializing in full-stack web development and AI-driven automation.',
    'Proficient in designing scalable backend architectures, robust frontend interfaces, and implementing secure authentication pipelines.',
    'Adept at leveraging modern frameworks to engineer clean, maintainable, and highly efficient software solutions.',
  ],
}

export function downloadResume() {
  const link = document.createElement('a')
  link.href = PROFILE.resumePath
  link.download = PROFILE.resumeFilename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export const SKILL_GROUPS = [
  {
    step: '01 · Core',
    title: 'Languages & Frontend',
    description:
      'Strong typed foundations and responsive UI engineering across modern React and Next.js ecosystems.',
    items: [
      'JavaScript',
      'TypeScript',
      'Python',
      'SQL (PostgreSQL)',
      'React',
      'Next.js',
      'Redux',
      'HTML5 / CSS3',
      'Bootstrap',
      'Material UI',
    ],
    accentNodes: [
      { label: 'TypeScript', bg: '#C0F864', color: '#000000' },
      { label: 'Next.js', bg: '#6BD6F7', color: '#000000' },
      { label: 'Python', bg: '#F176FA', color: '#000000' },
    ],
  },
  {
    step: '02 · Server & Data',
    title: 'Backend, Databases & ORMs',
    description:
      'Scalable REST APIs, asynchronous queues, real-time messaging, and optimized relational & document schemas.',
    items: [
      'Node.js',
      'Nest.js',
      'Express.js',
      'FastAPI',
      'REST APIs',
      'JWT & OAuth',
      'BullMQ',
      'Socket.IO',
      'Kafka',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'SQLite',
      'TypeORM',
      'Mongoose',
    ],
    accentNodes: [
      { label: 'Nest.js', bg: '#C0F864', color: '#000000' },
      { label: 'PostgreSQL', bg: '#6BD6F7', color: '#000000' },
      { label: 'Redis / Kafka', bg: '#F176FA', color: '#000000' },
    ],
  },
  {
    step: '03 · Intelligence',
    title: 'AI, RAG & Automation',
    description:
      'Autonomous multi-turn agent workflows, Retrieval-Augmented Generation, tool-calling, and predictive ML pipelines.',
    items: [
      'Agentic AI',
      'n8n Workflows',
      'LangGraph',
      'RAG Pipelines',
      'pgvector',
      'OpenAI APIs',
      'Streamlit',
      'Scikit-learn',
      'TensorFlow',
      'NumPy',
      'Pandas',
    ],
    accentNodes: [
      { label: 'LangGraph', bg: '#C0F864', color: '#000000' },
      { label: 'RAG + pgvector', bg: '#6BD6F7', color: '#000000' },
      { label: 'TensorFlow', bg: '#F176FA', color: '#000000' },
    ],
  },
  {
    step: '04 · Ship & Scale',
    title: 'Cloud, DevOps & Integrations',
    description:
      'Containerized deployments, CI/CD automation, multi-provider OAuth, payments, and collaborative delivery.',
    items: [
      'Docker',
      'AWS EC2',
      'CI/CD',
      'Jenkins',
      'Kubernetes',
      'Stripe',
      'Google OAuth',
      'GitHub OAuth',
      'Facebook OAuth',
      'Google Calendar API',
      'Gmail API',
      'Google Sheets / Docs / Tasks',
      'Webhooks & SerpApi',
      'Cloudinary',
      'Git & Postman',
      'Swagger & Linux',
    ],
    accentNodes: [
      { label: 'Docker & K8s', bg: '#C0F864', color: '#000000' },
      { label: 'AWS EC2', bg: '#6BD6F7', color: '#000000' },
      { label: 'Stripe & OAuth', bg: '#F176FA', color: '#000000' },
    ],
  },
]

export const SOFT_SKILLS = [
  'Problem Solving',
  'Teamwork',
  'Communication',
  'Leadership',
  'Critical Thinking',
  'Adaptability',
  'Time Management',
]

export const EXPERIENCES = [
  {
    index: '01',
    role: 'Full Stack Developer',
    company: 'Splenify',
    period: 'May 2026 - Present',
    location: 'Pakistan',
    summary:
      'Developing and maintaining multiple production-ready full-stack web applications with Nest.js, PostgreSQL, React, and TypeScript.',
    highlights: [
      'Develop and maintain multiple production-ready full-stack web applications using Nest.js, PostgreSQL, React, and TypeScript.',
      'Design and implement backend services, REST APIs, database schemas, authentication flows, and business logic using Nest.js and PostgreSQL.',
      'Integrate OpenAI, Stripe, Redis, Docker, JWT, OAuth, BullMQ, and Socket.IO where required.',
    ],
    tags: ['Nest.js', 'PostgreSQL', 'React', 'TypeScript', 'OpenAI', 'Stripe', 'Redis', 'Docker', 'BullMQ', 'Socket.IO'],
  },
  {
    index: '02',
    role: 'Intern',
    company: 'CitrusBits',
    period: 'July 2025 - Aug 2025',
    location: 'Islamabad, Pakistan',
    summary:
      'Built backend APIs and integrated machine learning pipelines with production-ready PostgreSQL schemas.',
    highlights: [
      'Architected scalable RESTful APIs utilizing Nest.js and PostgreSQL to support core backend service features.',
      'Engineered predictive data models using Scikit-learn and TensorFlow, integrating machine learning pipelines with backend endpoints.',
      'Optimized database queries and schema designs in PostgreSQL, improving data retrieval efficiency during development cycles.',
    ],
    tags: ['Nest.js', 'PostgreSQL', 'Scikit-learn', 'TensorFlow', 'REST APIs'],
  },
  {
    index: '03',
    role: 'Operations Manager',
    company: 'IEEE CS CUI',
    period: 'Nov 2024 - Jan 2026',
    location: 'COMSATS University Islamabad',
    summary:
      'Led large-scale technical competitions, volunteer operations, and sponsor coordination for flagship university events.',
    highlights: [
      "Directed execution operations for COMPETE'24 and COMSATS Tech Summit (CTS), national-level hackathons attracting 500+ participants.",
      'Coordinated cross-functional teams handling logistics, technical platform setup, and sponsor relations to ensure seamless event delivery.',
    ],
    tags: ['Operations Leadership', '500+ Participants', 'Cross-Functional Teams', 'Event Platform Setup'],
  },
]

export const PROJECTS = [
  {
    index: '01',
    title: 'Clinical Appointment System',
    niche: 'Healthcare Backend',
    stackLabel: 'Nest.js · PostgreSQL',
    architecture: 'OAuth 2.0 & Queues',
    availability: 'Open Source',
    description:
      'Designed a secure backend system handling clinical scheduling, patient records, and doctor workflows with real-time calendar synchronization and automated email queues.',
    technologies: ['Nest.js', 'PostgreSQL', 'TypeScript', 'OAuth 2.0', 'Google Calendar API', 'Node.js Queues'],
    githubLink: 'https://github.com/BilalSaleem03/Clinical-System-NEST-JS',
    highlights: [
      { title: 'Clinical Scheduling', detail: 'Role-aware workflows for patients, doctors, and admins.' },
      { title: 'Google Calendar Sync', detail: 'OAuth 2.0 integration minimizing scheduling conflicts in real time.' },
      { title: 'Automated Notifications', detail: 'Node.js backend queues triggering timely patient emails.' },
      { title: 'Relational Integrity', detail: 'Strongly typed Nest.js & PostgreSQL schema architecture.' },
    ],
  },
  {
    index: '02',
    title: 'Car Dealership Platform',
    niche: 'Automotive Marketplace',
    stackLabel: 'React · Node · MongoDB',
    architecture: 'Verified Agent Tiers',
    availability: 'Live & Source',
    description:
      'Built a full-stack e-commerce marketplace allowing users to securely list, browse, and purchase vehicles via verified agent tiers with scalable inventory management.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Redux'],
    githubLink: 'https://github.com/BilalSaleem03/Car-Dealership-MongoDB',
    liveLink: 'https://autonexus-nu.vercel.app/',
    highlights: [
      { title: 'Verified Agent Tiers', detail: 'Structured listing, browsing, and purchase flows.' },
      { title: 'JWT Authentication', detail: 'Robust user & agent session security across protected routes.' },
      { title: 'Scalable CRUD APIs', detail: 'Dynamic vehicle inventory management with Express & MongoDB.' },
      { title: 'Responsive Storefront', detail: 'Interactive search, filtering, and Redux state management.' },
    ],
  },
  {
    index: '03',
    title: 'Resorts Web Application',
    niche: 'Hospitality & Travel',
    stackLabel: 'Node · Express · MongoDB',
    architecture: 'REST + External APIs',
    availability: 'Live & Source',
    description:
      'Architected a responsive full-stack listing platform enabling users to browse dynamic resort properties, read detailed reviews, and submit verified user feedback.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Bootstrap', 'Third-Party APIs'],
    githubLink: 'https://github.com/BilalSaleem03/WanderLust',
    liveLink: 'https://wanderlust-s7r9.onrender.com/listing',
    highlights: [
      { title: 'Dynamic Resort Listings', detail: 'Responsive property browsing across desktop and mobile.' },
      { title: 'Verified Reviews', detail: 'Authenticated user feedback linked to resort entries.' },
      { title: 'Real-Time External Data', detail: 'Third-party API integrations for localization and pricing.' },
      { title: 'Structured MongoDB Model', detail: 'Relational-like schemas for accounts, reviews, and inventory.' },
    ],
  },
  {
    index: '04',
    title: 'Agentic AI Knowledge Chatbot',
    niche: 'Autonomous AI Agent',
    stackLabel: 'LangGraph · RAG · Python',
    architecture: 'Stateful Tool-Calling',
    availability: 'Open Source',
    description:
      'Architected an autonomous AI Agent using LangGraph to manage complex, multi-turn conversations with robust state management, RAG grounding, and dynamic tool calling.',
    technologies: ['LangGraph', 'Python', 'RAG', 'OpenAI', 'Streamlit'],
    githubLink: 'https://github.com/BilalSaleem03/LangGraph-Practical/tree/main/ChatBot_with_UI',
    highlights: [
      { title: 'LangGraph State Routing', detail: 'Multi-turn conversation memory with reliable fallback routing.' },
      { title: 'Custom Vector RAG', detail: 'Anchors LLM responses in indexed knowledge to cut hallucinations.' },
      { title: 'Dynamic Tool Calling', detail: 'Agent decides autonomously between local utilities and APIs.' },
      { title: 'Interactive UI', detail: 'Multiple independent conversation threads in Streamlit.' },
    ],
  },
  {
    index: '05',
    title: 'Real-Time Collaborative Chat Application',
    niche: 'Real-Time Messaging',
    stackLabel: 'React · Express · MongoDB',
    architecture: 'Google OAuth + Sockets',
    availability: 'Open Source',
    description:
      'Developed a secure chat application supporting standard email/password authentication alongside Google OAuth 2.0, indexed chat histories, and instant multi-user state syncing.',
    technologies: ['React', 'Express.js', 'MongoDB', 'Google OAuth 2.0', 'Socket.IO'],
    githubLink: 'https://github.com/BilalSaleem03/Chat-App-Frontend',
    highlights: [
      { title: 'Dual Authentication', detail: 'Email/password auth paired with seamless Google OAuth 2.0.' },
      { title: 'Indexed History', detail: 'MongoDB schemas tuned for high-throughput chat & room metadata.' },
      { title: 'Instant Sync', detail: 'Responsive React modules handling heavy multi-user traffic.' },
      { title: 'Room Management', detail: 'Create and collaborate inside dedicated real-time channels.' },
    ],
  },
  {
    index: '06',
    title: 'Autonomous AI Personal Assistant (n8n)',
    niche: 'AI Workflow Automation',
    stackLabel: 'n8n · OpenAI · Streamlit',
    architecture: 'Webhook + 17-Tool Agent',
    availability: 'Open Source',
    description:
      'Engineered an executive AI personal assistant workflow in n8n backed by a Streamlit chat interface and webhook API. Powered by OpenAI (gpt-5-mini) with a 15-turn conversation memory window, the autonomous agent orchestrates 17 native tools across Google Workspace, expense tracking, and live web search from natural-language prompts.',
    technologies: [
      'n8n',
      'OpenAI (gpt-5-mini)',
      'Python',
      'Streamlit',
      'Webhooks',
      'Google Calendar API',
      'Gmail API',
      'Google Sheets',
      'Google Docs',
      'Google Tasks',
      'SerpApi',
    ],
    githubLink: 'https://github.com/BilalSaleem03/n8n/tree/main/personal_assistant',
    highlights: [
      {
        title: 'Webhook & Streamlit UI',
        detail: 'Connects a Streamlit conversational frontend (app.py) to an n8n Webhook/Response pipeline for multi-turn interaction.',
      },
      {
        title: 'Google Workspace Automation',
        detail: 'Automates Gmail messaging, Google Calendar scheduling, Google Docs note-taking, and Google Tasks CRUD via natural language.',
      },
      {
        title: 'Expense Tracker & Calculator',
        detail: 'Logs and queries categorized expenses in Google Sheets while using a Calculator tool for budget summaries.',
      },
      {
        title: 'Memory & Live Search',
        detail: 'Retains a 15-message buffer memory window and queries SerpApi for real-time external information.',
      },
    ],
  },
]

export const HONORS = [
  {
    category: 'Academic Excellence',
    metric: 'Top 3 · 3.90 CGPA',
    description:
      'Ranked 2nd in Computer Science batch (CGPA: 3.90/4.00); consistently in the Top 3 across university; secured 2nd position in Intermediate college exams.',
  },
  {
    category: 'IEEE Leadership & Event Management',
    metric: 'COMSICON & COMPETE',
    description:
      'Served as Operations Manager for IEEE Computer Society (COMSATS), Web Lead for COMSICON 2025, and Lead Organizer for COMPETE 2025, directing volunteer teams and technical competitions.',
  },
  {
    category: 'Hackathons & Competitions',
    metric: 'SoftTech & NESCON 2025',
    description:
      'Developed time-constrained, full-stack solutions at SoftTech 2025 and NESCON 2025 (LMS web application).',
  },
  {
    category: 'Industry Impact',
    metric: 'Splenify',
    description:
      'Delivered production-grade software features during tenure at Splenify.',
  },
]
