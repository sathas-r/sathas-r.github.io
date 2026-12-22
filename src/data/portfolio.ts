import type {
  EventPhoto,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  ServiceItem,
  SkillGroup,
} from '../types/portfolio';

/**
 * Single source of truth for all portfolio content.
 * Grounded directly in Sathas R's resume — update URLs, profile photo, or
 * project details here without touching any UI component.
 */
export const PROFILE: ProfileData = {
  name: 'Sathas R',
  initials: 'SR',
  // To display your real photo, place it in /public/images/profile.jpg and update the line below:
  profileImageUrl: '/images/profile-studio.jpg',
  professionalTitle:
    'Software Developer | .NET Full Stack | Client-Facing IT Sales & Solutions',
  shortRole: '.NET Backend & Full Stack Developer (ASP.NET Core Web API)',
  tagline:
    'I build practical, scalable software solutions that solve real-world business problems. Alongside ASP.NET Core Web APIs, ERP/POS desktop apps, and full-stack web apps, I work directly with clients on requirements, product demonstrations, issue resolution, and student outreach.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'sathasramachandran@gmail.com',
  phone: '+91 9345256331',
  resumePdfUrl: '/Sathas_R_Resume.pdf',
  resumeFileName: 'Sathas_R_Resume.pdf',
  availabilityText: 'Open to Full-Time Software Developer & IT Roles',
  socials: [
    // Uncomment and update when you want your GitHub profile link visible:
    // {
    //   label: 'GitHub',
    //   href: 'https://github.com/sathas-r',
    //   handle: 'github.com/sathas-r',
    //   icon: 'github',
    // },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sathas-r',
      handle: 'linkedin.com/in/sathas-r',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      href: 'mailto:sathasramachandran@gmail.com',
      handle: 'sathasramachandran@gmail.com',
      icon: 'mail',
    },
    {
      label: 'Phone',
      href: 'tel:+919345256331',
      handle: '+91 9345256331',
      icon: 'phone',
    },
  ],
  aboutParagraphs: [
    'I am a Software Developer with {EXP_TEXT} building ASP.NET Core Web APIs, Windows desktop ERP/POS systems, and database-driven web applications using C#, Entity Framework Core, LINQ, SQL Server, MySQL, and React.js.',
    'Beyond development, I bridge engineering and business directly — communicating with clients to gather requirements and resolve software issues, demonstrating and promoting software products to potential customers, conducting technology awareness sessions and student counselling, and participating in college outreach events across Tamil Nadu and Puducherry.',
  ],
  aboutHighlights: [
    {
      label: 'Experience',
      value: 'Auto-calculated',
      detail: 'Backend, Full Stack & Desktop Systems',
    },
    {
      label: 'Core Stack',
      value: '.NET 8 & SQL',
      detail: 'C#, ASP.NET Core, EF Core, SQL Server',
    },
    {
      label: 'Delivered Systems',
      value: '4 Projects',
      detail: 'E-Commerce, ERP/POS, Web API & Web',
    },
    {
      label: 'Base Location',
      value: 'Chennai, IN',
      detail: 'Tamil Nadu, India · Remote & On-site',
    },
  ],
  coreStrengths: [
    'ASP.NET Core Web APIs, JWT/RBAC & clean architecture',
    'SQL Server & MySQL design, stored procedures & indexing',
    'ERP/POS desktop billing, hardware & Twilio integrations',
    'Client requirement analysis & technical issue resolution',
    'Software product demonstrations & IT product promotion',
    'Student counselling, training sessions & college outreach',
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech), Information Technology',
    institution: 'KSR Institute for Engineering and Technology',
    location: 'Namakkal, Tamil Nadu, India',
    period: 'July 2016 – May 2020',
  },
  languages: [
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Tamil', level: 'Native / Fluent' },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend Engineering',
    description: 'Clean, maintainable server-side architectures and RESTful services.',
    icon: 'server',
    items: [
      'C#',
      'OOP',
      'ASP.NET Core (.NET 8)',
      'Web API',
      'RESTful APIs',
      'Entity Framework Core',
      'LINQ',
      'Dependency Injection',
      'Repository & Unit of Work',
      'ADO.NET',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Performance',
    description: 'Relational data modeling, query optimization, and reliable reporting data.',
    icon: 'database',
    items: [
      'Microsoft SQL Server',
      'MySQL',
      'Database Design',
      'SQL Queries',
      'Stored Procedures',
      'Views',
      'Index Tuning',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Responsive, modern web interfaces built for usability and clarity.',
    icon: 'layout',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6)',
      'Bootstrap',
      'React.js',
      'Tailwind CSS',
    ],
  },
  {
    id: 'security-integrations',
    title: 'Security & Integrations',
    description: 'API protection, automated messaging, payment workflows, and POS devices.',
    icon: 'shield',
    items: [
      'JWT Authentication',
      'RBAC',
      'Swagger / OpenAPI',
      'Twilio SMS Gateway',
      'Payment Workflows',
      'POS Hardware Integration',
      'Thermal Printers',
      'Barcode Scanners',
      'Cash Drawers',
    ],
  },
  {
    id: 'desktop-reporting',
    title: 'Desktop & Reporting',
    description: 'High-throughput business desktop applications and printable documents.',
    icon: 'monitor',
    items: [
      'Windows Forms (WinForms)',
      'RDLC Reports',
      'Tax Invoices',
      'Sales Receipts',
      'Barcode Labels',
    ],
  },
  {
    id: 'tools-cloud',
    title: 'Tools & Cloud',
    description: 'Version control, cloud document storage, and developer environments.',
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Azure Blob Storage', 'Visual Studio', 'VS Code'],
  },
];

export const PROFESSIONAL_SKILLS = [
  'Client Relationship Management',
  'Customer Communication',
  'IT Product Promotion',
  'Product Demonstration',
  'Customer Requirement Analysis',
  'Customer Issue Resolution',
  'Lead Generation (College Outreach)',
  'Student Counselling & Interaction',
  'Educational Marketing',
  'Presentation Skills',
  'Technical Product Knowledge',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-web-app',
    title: 'E-Commerce Web Application',
    subtitle: 'Full-Stack Storefront & Order Backend',
    category: 'Full Stack',
    image: '/images/project-ecommerce.jpg',
    company: 'MI Software Solutions',
    overview:
      'A responsive full-stack e-commerce web application powered by an ASP.NET Core 8 RESTful Web API backend and a React.js storefront, complete with warehouse stock synchronization and automated Twilio SMS alerts.',
    businessProblem:
      'Prevented overselling during peak traffic by keeping online storefront availability synchronized with warehouse stock while automating order, payment, and shipment notifications for customers.',
    technologies: [
      'C#',
      'ASP.NET Core 8',
      'Entity Framework Core',
      'SQL Server',
      'RESTful APIs',
      'React.js',
      'JavaScript',
      'Twilio',
    ],
    features: [
      'RESTful Web APIs for multi-step checkout, account workflows, and payment records',
      'Warehouse-to-storefront stock synchronization to maintain accurate availability',
      'Twilio SMS gateway integration for order, payment, and shipment delivery alerts',
      'Responsive storefront with catalog browsing, faceted filtering, user profiles, and persistent cart',
    ],
    responsibilities: [
      'Developed RESTful Web APIs using ASP.NET Core 8 and Entity Framework Core consumed by the React frontend.',
      'Implemented stock synchronization logic between warehouse inventory and the online store.',
      'Connected Twilio SMS gateway for automated transactional customer alerts.',
      'Built responsive storefront views in React.js and JavaScript covering catalog, filters, profiles, and cart.',
    ],
    note: 'Client-delivered production project. Public repository and live URL can be linked here when available.',
  },
  {
    id: 'erp-pos-system',
    title: 'ERP & POS Management System',
    subtitle: 'Windows Desktop Billing & Inventory Suite',
    category: 'Desktop / ERP',
    image: '/images/project-erp-pos.jpg',
    company: 'MI Software Solutions',
    overview:
      'A comprehensive Windows Forms ERP and Point-of-Sale desktop application for multi-counter GST billing, real-time inventory management across 1,000+ SKUs, vendor procurement, sales returns, and POS hardware integration.',
    businessProblem:
      'Streamlined fast, accurate counter checkout and warehouse stock tracking by combining GST-compliant billing, barcode lookup, split payments, and automated reporting inside one reliable desktop system.',
    technologies: [
      'C#',
      'Windows Forms (WinForms)',
      'SQL Server',
      'MySQL',
      'ADO.NET',
      'RDLC Reports',
      'Stored Procedures',
      'POS Hardware',
    ],
    features: [
      'Multi-counter GST billing across 5%, 12%, 18%, and 28% slabs with discounts and profit margin tracking',
      'RDLC Reports for tax invoices, sales receipts, and printable barcode labels',
      'Live stock levels, low-stock alerts, and warehouse movements across 1,000+ SKUs',
      'Vendor procurement tracking, customer billing, and sales returns with auto-restocking and credit adjustments',
      'Cash, Card, UPI, and split payments integrated with thermal receipt printers, barcode scanners, and cash drawers',
    ],
    responsibilities: [
      'Designed WinForms modules using OOP principles and ADO.NET against SQL Server and MySQL.',
      'Implemented GST billing workflows, RDLC invoice/receipt/barcode generation, and barcode scanner lookup.',
      'Integrated POS peripherals including thermal receipt printers and cash drawer triggers.',
      'Optimized frequently executed queries using stored procedures and database indexes.',
    ],
    note: 'Commercial desktop software. Demo video or screenshots can be linked here.',
  },
  {
    id: 'blu-trax-api',
    title: 'Blu Trax: Material Tracking System',
    subtitle: 'Enterprise ASP.NET Core Web API',
    category: 'Web API',
    image: '/images/project-blutrax-api.jpg',
    company: 'Blue Marble Smartware Pvt. Ltd.',
    overview:
      'An enterprise logistics and material tracking backend built with ASP.NET Core Web API, securing end-to-end consignment workflows with JWT authentication, 8-role RBAC, and Azure Blob Storage for digitized freight documentation.',
    businessProblem:
      'Improved operational visibility and reduced shipment status discrepancies across distribution hubs by centralizing transit tracking, role-governed approvals, and digital freight records.',
    technologies: [
      'C#',
      'ASP.NET Core Web API',
      'SQL Server',
      'Entity Framework Core',
      'LINQ',
      'JWT',
      'RBAC',
      'Azure Blob Storage',
    ],
    features: [
      'JWT authentication middleware with role-based access control for 8 roles (Admin, Transport Manager, Production Manager, Quality Manager, Accounts, Shunter Driver, Consignor, Consignee)',
      'Clean architecture using OOP, Dependency Injection, Repository, and Unit of Work patterns',
      'Modules for inbound material collection, vehicle dispatch logging, consignment audits, and quality checkpoints',
      'Real-time transit status tracking across distribution hubs',
      'Digitized freight documentation with e-delivery receipts, tax invoices, and digital-signature verification',
      'Azure Blob Storage for driver documents, weighbridge reports, and bills of consignment',
    ],
    responsibilities: [
      'Implemented JWT authentication middleware and fine-grained RBAC across 8 user roles.',
      'Wrote LINQ queries with Entity Framework Core using Repository and Unit of Work patterns.',
      'Built inbound, dispatch, audit, inspection, and real-time hub tracking API modules.',
      'Integrated Azure Blob Storage for secure document persistence and retrieval.',
    ],
    note: 'Enterprise backend platform developed during tenure at Blue Marble Smartware Pvt. Ltd.',
  },
  {
    id: 'hoqain-spears-website',
    title: 'Hoqain Spears Marketing Website',
    subtitle: 'Responsive Multi-Page Company Website',
    category: 'Website',
    image: '/images/project-hoqain.jpg',
    company: 'MI Software Solutions',
    overview:
      'A clean, responsive multi-page company marketing website featuring structured service presentation and a lead-capturing enquiry form built with core web technologies.',
    businessProblem:
      'Provided the business with a clear, accessible online presence across desktop and mobile devices to present services and capture prospective client enquiries.',
    technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
    features: [
      'Multi-page responsive corporate layout built with Bootstrap',
      'Structured navigation and mobile-friendly content sections',
      'Interactive enquiry form for visitor inquiries',
    ],
    responsibilities: [
      'Designed and developed responsive multi-page HTML5, CSS3, and Bootstrap layouts.',
      'Implemented client-side JavaScript behavior and enquiry form handling.',
    ],
    note: 'Add the live website URL in src/data/portfolio.ts if publicly accessible.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mi-software-solutions',
    role: 'Full Stack Engineer',
    company: 'MI Software Solutions',
    location: 'Chennai, India',
    startDate: '2025-08',
    period: 'August 2025 – Present',
    current: true,
    summary:
      'Delivering full-stack web applications, Windows desktop ERP/POS software, and responsive websites while coordinating directly with clients on enhancements and queries.',
    highlights: [
      'Built ASP.NET Core 8 RESTful APIs, stock synchronization, Twilio SMS alerts, and a React.js storefront for the E-Commerce Web Application.',
      'Engineered an ERP & POS Management System (WinForms) covering multi-counter GST billing, RDLC reporting, 1,000+ SKU inventory, sales returns, and POS hardware integration.',
      'Optimized frequently used database queries through stored procedures and index tuning across SQL Server and MySQL.',
      'Created the multi-page Hoqain Spears marketing website with an enquiry form using HTML5, CSS3, Bootstrap, and JavaScript.',
    ],
    clientSalesHighlights: [
      'Communicate directly with clients to understand requirements and business needs, resolve software-related issues, and recommend suitable solutions through clear technical explanations.',
      "Promote the company's software products to potential customers, explaining features, benefits, and functionality to show how each solution meets their business needs.",
      'Conduct introductory and awareness sessions on software technologies and training programs for junior and senior students, counselling interested students to support admissions into MI Software Solutions training programs.',
      'Participated in college outreach, educational marketing, and student engagement events across 5 institutions in Tamil Nadu & Puducherry.',
    ],
    outreachColleges: [
      'Immaculate College for Women (Viriyur)',
      'Chendhuran College of Engg. & Tech (Pudukkottai)',
      'Ananda College (Devakottai)',
      'Tagore Institute of Engg. & Tech (Salem)',
      'Sri Manakula Vinayagar Engg. College (Puducherry)',
    ],
    relatedProjects: [
      'E-Commerce Web Application',
      'ERP & POS Management System',
      'Hoqain Spears Marketing Website',
    ],
    tech: ['C#', 'ASP.NET Core 8', 'EF Core', 'WinForms', 'SQL Server', 'MySQL', 'React.js', 'Twilio'],
  },
  {
    id: 'blue-marble-smartware',
    role: 'Junior .NET Developer',
    company: 'Blue Marble Smartware Pvt. Ltd.',
    location: 'Chennai, India',
    startDate: '2024-07',
    endDate: '2025-07',
    period: 'July 2024 – July 2025',
    summary:
      'Engineered backend APIs for Blu Trax, an enterprise material tracking system built with ASP.NET Core Web API, Entity Framework Core, SQL Server, and Azure Blob Storage.',
    highlights: [
      'Implemented JWT authentication middleware and role-based access control (RBAC) for 8 operational roles.',
      'Applied OOP principles, Dependency Injection, and Repository & Unit of Work patterns across the API architecture.',
      'Built modules for inbound material collection, vehicle dispatch logging, consignment audits, quality checkpoints, and real-time transit tracking.',
      'Digitized freight documentation including e-delivery receipts, tax invoices, and digital-signature verification workflows.',
      'Integrated Azure Blob Storage for driver documents, weighbridge reports, and bills of consignment.',
    ],
    relatedProjects: ['Blu Trax: Material Tracking System'],
    tech: ['C#', 'ASP.NET Core Web API', 'EF Core', 'LINQ', 'SQL Server', 'JWT', 'Azure Blob Storage'],
  },
  {
    id: 'pearlsys',
    role: 'Software Engineer Intern',
    company: 'Pearlsys',
    location: 'Chennai, India',
    startDate: '2024-03',
    endDate: '2024-06',
    period: 'March 2024 – June 2024',
    isInternship: true,
    summary:
      'Contributed to enterprise .NET application development, SQL query tuning, defect resolution, and sprint feature validation.',
    highlights: [
      'Supported senior developers in building .NET enterprise features in C#.',
      'Wrote and tuned SQL Server and MySQL queries, views, and stored procedures.',
      'Debugged and isolated defects, executed manual test validation, and completed feature enhancements across sprint tasks.',
    ],
    tech: ['C#', '.NET', 'SQL Server', 'MySQL', 'Stored Procedures', 'Debugging'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description:
      'End-to-end business applications engineered around your exact workflows, reporting needs, and operational rules.',
    icon: 'code',
  },
  {
    id: 'web-apps',
    title: 'Web Application Development',
    description:
      'Responsive full-stack web apps and e-commerce platforms using ASP.NET Core, React.js, JavaScript, and relational databases.',
    icon: 'globe',
  },
  {
    id: 'desktop-apps',
    title: 'Desktop Application Development',
    description:
      'Reliable Windows Forms ERP, billing, GST invoicing, and inventory software with RDLC reports and POS hardware support.',
    icon: 'monitor',
  },
  {
    id: 'database-design',
    title: 'Database Design & Optimization',
    description:
      'Structured SQL Server and MySQL schemas, stored procedures, views, and index tuning for fast, dependable queries.',
    icon: 'database',
  },
  {
    id: 'api-development',
    title: 'API Development & Integration',
    description:
      'Clean ASP.NET Core RESTful APIs secured with JWT authentication, RBAC, Swagger/OpenAPI docs, and clean architecture patterns.',
    icon: 'plug',
  },
  {
    id: 'payment-integrations',
    title: 'Payment & Messaging Integrations',
    description:
      'Payment record workflows, split-payment handling, Twilio SMS alerts, and Azure Blob Storage document integrations.',
    icon: 'creditCard',
  },
  {
    id: 'technical-consultation',
    title: 'Technical Consultation & Support',
    description:
      'Requirement analysis, troubleshooting, defect isolation, and ongoing client issue resolution.',
    icon: 'messageSquare',
  },
  {
    id: 'product-demos-outreach',
    title: 'Product Demos & Training',
    description:
      'Software demonstrations, IT product promotion, student counselling, and technology awareness sessions.',
    icon: 'presentation',
  },
];

export const EVENT_PHOTOS: EventPhoto[] = [
  {
    id: 'smvec-stage',
    src: '/images/events/smvec-stage.jpg',
    college: 'Sri Manakula Vinayagar Engg. College (SMVEC)',
    location: 'Puducherry',
    eventTitle: 'Guest Lecture: Database Design & SQL',
    date: '10 July 2026',
    caption: 'Honored on stage during the Dept. of IT guest lecture on DBMS, ER modeling & SQL for modern software development.',
    featured: true,
  },
  {
    id: 'tagore-dais',
    src: '/images/events/tagore-dais.jpg',
    college: 'Tagore Institute of Engg. & Tech',
    location: 'Salem, Tamil Nadu',
    eventTitle: 'JARVIS 2K26 · Seminar on AI in Society',
    date: '16 July 2026',
    caption: 'On the dais for the CSE Department association inaugural and seminar on the impact of Artificial Intelligence.',
    featured: true,
  },
  {
    id: 'ananda-felicitation',
    src: '/images/events/ananda-felicitation.jpg',
    college: 'Ananda College',
    location: 'Devakottai, Tamil Nadu',
    eventTitle: 'Workshop: AI & Cloud Computing',
    caption: 'Felicitated by the PG Department of Computer Science during the workshop on Artificial Intelligence and Cloud Computing.',
    featured: true,
  },
  {
    id: 'smvec-lamp',
    src: '/images/events/smvec-lamp.jpg',
    college: 'Sri Manakula Vinayagar Engg. College (SMVEC)',
    location: 'Puducherry',
    eventTitle: 'Inaugural Lamp Lighting',
    date: '10 July 2026',
    caption: 'Lighting the inaugural lamp at the Mechanical Block Auditorium before the technical session.',
    featured: true,
  },
  {
    id: 'tagore-group',
    src: '/images/events/tagore-group.jpg',
    college: 'Tagore Institute of Engg. & Tech',
    location: 'Salem, Tamil Nadu',
    eventTitle: 'Faculty & Student Group Photo',
    date: '16 July 2026',
    caption: 'Group photograph with faculty members, guests, and students at Dr. A.P.J. Abdul Kalam Auditorium.',
    featured: true,
  },
  {
    id: 'koviloor-workshop',
    src: '/images/events/koviloor-workshop.jpg',
    college: 'Polytechnic College (IIC Workshop)',
    location: 'Koviloor, Tamil Nadu',
    eventTitle: 'Workshop: Impact of AI in Society',
    caption: 'Felicitated during the Institution’s Innovation Council workshop on Artificial Intelligence.',
    featured: true,
  },
  {
    id: 'smvec-felicitation',
    src: '/images/events/smvec-felicitation.jpg',
    college: 'Sri Manakula Vinayagar Engg. College (SMVEC)',
    location: 'Puducherry',
    eventTitle: 'SMVEC Memento Presentation',
    date: '10 July 2026',
    caption: 'Receiving the memento box from faculty during the Department of Information Technology guest lecture.',
  },
  {
    id: 'ananda-group',
    src: '/images/events/ananda-group.jpg',
    college: 'Ananda College',
    location: 'Devakottai, Tamil Nadu',
    eventTitle: 'Faculty & Outreach Team',
    caption: 'Team photograph alongside the Computer Science faculty at Ananda College, Devakottai.',
  },
  {
    id: 'koviloor-meeting',
    src: '/images/events/koviloor-meeting.jpg',
    college: 'Institutional Outreach Meeting',
    location: 'Koviloor, Tamil Nadu',
    eventTitle: 'Client & Institutional Discussion',
    date: '29 July 2026',
    caption: 'Participating in an institutional software discussion and outreach meeting alongside leadership.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
