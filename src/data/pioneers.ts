export interface PioneerSketchStyle {
  hair: 'bob' | 'parted' | 'curly' | 'bun' | 'short' | 'wavy' | 'wavesLong';
  glasses?: boolean;
  collar: 'blazer' | 'turtleneck' | 'shirt' | 'labcoat';
  motif:
    | 'code'
    | 'neural'
    | 'chart'
    | 'shield'
    | 'pen'
    | 'cloud'
    | 'gear'
    | 'medical'
    | 'arch'
    | 'ledger'
    | 'press'
    | 'leaf'
    | 'rocket'
    | 'scales'
    | 'mind'
    | 'book';
}

export interface FieldPioneer {
  id: string;
  name: string;
  roleTitle: string;
  era: string;
  contribution: string;
  sketch: PioneerSketchStyle;
}

export interface CareerFieldPioneers {
  careerId: string;
  inspiringJobs: string[];
  pioneers: FieldPioneer[];
}

export const FIELD_PIONEERS_BY_CAREER: Record<string, CareerFieldPioneers> = {
  'frontend-development': {
    careerId: 'frontend-development',
    inspiringJobs: ['Frontend Architect', 'Design Engineer', 'Web Accessibility Specialist'],
    pioneers: [
      {
        id: 'evan-you',
        name: 'Evan You',
        roleTitle: 'Creator of Vue.js & Vite',
        era: 'Modern Web Engineering',
        contribution: 'Designed fast, approachable frontend build tools and reactive component frameworks used worldwide.',
        sketch: { hair: 'short', glasses: true, collar: 'shirt', motif: 'code' },
      },
      {
        id: 'leonie-watson',
        name: 'Léonie Watson',
        roleTitle: 'Web Accessibility Director & W3C Chair',
        era: 'Inclusive Interface Craft',
        contribution: 'Championed accessible HTML/ARIA standards so interactive web software works smoothly with screen readers.',
        sketch: { hair: 'bob', glasses: false, collar: 'blazer', motif: 'code' },
      },
    ],
  },
  'ai-machine-learning': {
    careerId: 'ai-machine-learning',
    inspiringJobs: ['Machine Learning Engineer', 'AI Safety & Evaluation Lead', 'Applied Research Scientist'],
    pioneers: [
      {
        id: 'fei-fei-li',
        name: 'Fei-Fei Li',
        roleTitle: 'Computer Vision Pioneer & Stanford HAI Co-Director',
        era: 'Human-Centered AI',
        contribution: 'Created ImageNet, catalyzing modern deep learning while advocating for human-centered AI ethics.',
        sketch: { hair: 'wavesLong', glasses: false, collar: 'blazer', motif: 'neural' },
      },
      {
        id: 'demis-hassabis',
        name: 'Demis Hassabis',
        roleTitle: 'AI Scientist & AlphaFold Co-Creator',
        era: 'Scientific Discovery AI',
        contribution: 'Led breakthroughs applying deep neural networks and search to solve 3D protein structure prediction.',
        sketch: { hair: 'parted', glasses: false, collar: 'turtleneck', motif: 'neural' },
      },
    ],
  },
  'data-science': {
    careerId: 'data-science',
    inspiringJobs: ['Data Scientist', 'Decision Analytics Lead', 'Experimentation Strategist'],
    pioneers: [
      {
        id: 'florence-nightingale',
        name: 'Florence Nightingale',
        roleTitle: 'Statistical Visualization Pioneer',
        era: '19th-Century Public Health',
        contribution: 'Invented polar-area rose diagrams to turn hospital mortality records into persuasive policy action.',
        sketch: { hair: 'bun', glasses: false, collar: 'blazer', motif: 'chart' },
      },
      {
        id: 'hadley-wickham',
        name: 'Hadley Wickham',
        roleTitle: 'Chief Scientist & Tidyverse Creator',
        era: 'Modern Statistical Computing',
        contribution: 'Built expressive grammar-of-graphics and tidy data tools that standardized exploratory data workflows.',
        sketch: { hair: 'short', glasses: true, collar: 'shirt', motif: 'chart' },
      },
    ],
  },
  cybersecurity: {
    careerId: 'cybersecurity',
    inspiringJobs: ['Security Analyst', 'Application Security Engineer', 'Incident Response Lead'],
    pioneers: [
      {
        id: 'parisa-tabriz',
        name: 'Parisa Tabriz',
        roleTitle: 'Browser Security Engineering Leader',
        era: 'Modern Digital Defense',
        contribution: 'Led Chrome security engineering and built defensive teams protecting billions of everyday web users.',
        sketch: { hair: 'wavy', glasses: false, collar: 'blazer', motif: 'shield' },
      },
      {
        id: 'whitfield-diffie',
        name: 'Whitfield Diffie',
        roleTitle: 'Public-Key Cryptography Co-Inventor',
        era: 'Cryptographic Foundations',
        contribution: 'Co-authored public-key exchange, enabling secure private communication across open public networks.',
        sketch: { hair: 'wavesLong', glasses: true, collar: 'shirt', motif: 'shield' },
      },
    ],
  },
  'ui-ux-design': {
    careerId: 'ui-ux-design',
    inspiringJobs: ['Product Designer', 'UX Researcher', 'Design Systems Lead'],
    pioneers: [
      {
        id: 'susan-kare',
        name: 'Susan Kare',
        roleTitle: 'Digital Iconography & Interface Pioneer',
        era: 'Human-Computer Interaction',
        contribution: 'Crafted iconic pixel interfaces and intuitive visual metaphors that made personal computing welcoming.',
        sketch: { hair: 'bob', glasses: true, collar: 'turtleneck', motif: 'pen' },
      },
      {
        id: 'dieter-rams',
        name: 'Dieter Rams',
        roleTitle: 'Industrial & Functional Design Master',
        era: 'Ten Principles of Good Design',
        contribution: 'Defined timeless clarity, restraint, and usability principles that still guide digital product design.',
        sketch: { hair: 'parted', glasses: true, collar: 'turtleneck', motif: 'pen' },
      },
    ],
  },
  'cloud-computing': {
    careerId: 'cloud-computing',
    inspiringJobs: ['Cloud Solutions Architect', 'Platform Infrastructure Engineer', 'FinOps Strategist'],
    pioneers: [
      {
        id: 'werner-vogels',
        name: 'Werner Vogels',
        roleTitle: 'Distributed Systems Architect',
        era: 'Cloud Infrastructure',
        contribution: 'Advanced resilient eventual-consistency and event-driven architectures powering modern cloud platforms.',
        sketch: { hair: 'short', glasses: true, collar: 'shirt', motif: 'cloud' },
      },
      {
        id: 'radia-perlman',
        name: 'Radia Perlman',
        roleTitle: 'Network Protocol Inventor',
        era: 'Internet Routing Foundations',
        contribution: 'Invented Spanning Tree Protocol (STP), letting large Ethernet and cloud networks scale reliably.',
        sketch: { hair: 'curly', glasses: false, collar: 'blazer', motif: 'cloud' },
      },
    ],
  },
  'backend-engineering': {
    careerId: 'backend-engineering',
    inspiringJobs: ['Backend API Engineer', 'Distributed Systems Developer', 'Database Architect'],
    pioneers: [
      {
        id: 'barbara-liskov',
        name: 'Barbara Liskov',
        roleTitle: 'Turing Award Winner & Systems Architect',
        era: 'Software Abstraction',
        contribution: 'Pioneered data abstraction, modular programming, and fault-tolerant distributed consensus.',
        sketch: { hair: 'bob', glasses: true, collar: 'blazer', motif: 'code' },
      },
      {
        id: 'grace-hopper',
        name: 'Grace Hopper',
        roleTitle: 'Compiler & High-Level Language Pioneer',
        era: 'Foundations of Software',
        contribution: 'Built early compilers and helped shape readable programming languages for business and engineering.',
        sketch: { hair: 'bun', glasses: false, collar: 'blazer', motif: 'code' },
      },
    ],
  },
  'mobile-development': {
    careerId: 'mobile-development',
    inspiringJobs: ['iOS / Android Engineer', 'Mobile Accessibility Developer', 'Cross-Platform App Builder'],
    pioneers: [
      {
        id: 'andy-hertzfeld',
        name: 'Andy Hertzfeld',
        roleTitle: 'Personal Computing & Handheld UI Pioneer',
        era: 'Touch & Direct Manipulation',
        contribution: 'Engineered responsive windowing and tactile UI toolkits that inspired modern handheld experiences.',
        sketch: { hair: 'curly', glasses: true, collar: 'shirt', motif: 'code' },
      },
      {
        id: 'kathy-sierra',
        name: 'Kathy Sierra',
        roleTitle: 'Developer Educator & Cognitive UX Author',
        era: 'User-Centered App Craft',
        contribution: 'Taught generations of engineers to build tools centered on learner confidence and effortless flow.',
        sketch: { hair: 'wavy', glasses: false, collar: 'turtleneck', motif: 'pen' },
      },
    ],
  },
  'game-design': {
    careerId: 'game-design',
    inspiringJobs: ['Gameplay Systems Designer', 'Technical Graphics Artist', 'Interactive Simulation Engineer'],
    pioneers: [
      {
        id: 'shigeru-miyamoto',
        name: 'Shigeru Miyamoto',
        roleTitle: 'Interactive Play & Level Design Pioneer',
        era: 'Playful Mechanics',
        contribution: 'Turned intuitive exploration, clear environmental cues, and joyful physics into enduring world design.',
        sketch: { hair: 'parted', glasses: false, collar: 'shirt', motif: 'gear' },
      },
      {
        id: 'amy-hennig',
        name: 'Amy Hennig',
        roleTitle: 'Interactive Narrative & Game Director',
        era: 'Story-Driven Worlds',
        contribution: 'Blended real-time gameplay pacing with cinematic storytelling and collaborative character worlds.',
        sketch: { hair: 'wavesLong', glasses: false, collar: 'blazer', motif: 'pen' },
      },
    ],
  },
  'product-management': {
    careerId: 'product-management',
    inspiringJobs: ['Product Manager', 'Growth & Strategy Lead', 'Technical Program Strategist'],
    pioneers: [
      {
        id: 'marty-cagan',
        name: 'Marty Cagan',
        roleTitle: 'Empowered Product Teams Author',
        era: 'Modern Product Discovery',
        contribution: 'Codified rapid customer discovery and outcome-focused collaboration between design and engineering.',
        sketch: { hair: 'short', glasses: true, collar: 'blazer', motif: 'ledger' },
      },
      {
        id: 'indra-nooyi',
        name: 'Indra Nooyi',
        roleTitle: 'Global Strategy & Design-Led Executive',
        era: 'Purposeful Business Strategy',
        contribution: 'Integrated long-horizon sustainability, design thinking, and disciplined market execution.',
        sketch: { hair: 'bob', glasses: false, collar: 'blazer', motif: 'ledger' },
      },
    ],
  },
  'robotics-embedded': {
    careerId: 'robotics-embedded',
    inspiringJobs: ['Robotics Firmware Engineer', 'Mechatronics Builder', 'Autonomous Systems Integrator'],
    pioneers: [
      {
        id: 'rodney-brooks',
        name: 'Rodney Brooks',
        roleTitle: 'Autonomous Robotics Pioneer',
        era: 'Behavior-Based Robotics',
        contribution: 'Showed how tight sensor-to-actuator feedback loops allow robots to navigate real rooms safely.',
        sketch: { hair: 'short', glasses: false, collar: 'shirt', motif: 'gear' },
      },
      {
        id: 'ayanna-howard',
        name: 'Ayanna Howard',
        roleTitle: 'Roboticist & Assistive Technology Dean',
        era: 'Human-Centered Robotics',
        contribution: 'Built adaptive pediatric therapy robots and spacecraft autonomy systems focused on human well-being.',
        sketch: { hair: 'curly', glasses: true, collar: 'blazer', motif: 'gear' },
      },
    ],
  },
  'devops-sre': {
    careerId: 'devops-sre',
    inspiringJobs: ['Site Reliability Engineer', 'Release Automation Architect', 'Observability Engineer'],
    pioneers: [
      {
        id: 'kelsey-hightower',
        name: 'Kelsey Hightower',
        roleTitle: 'Cloud-Native Infrastructure Educator',
        era: 'Modern DevOps & Kubernetes',
        contribution: 'Demystified automated container orchestration, zero-downtime deploys, and clear operational tooling.',
        sketch: { hair: 'short', glasses: true, collar: 'turtleneck', motif: 'cloud' },
      },
      {
        id: 'charity-majors',
        name: 'Charity Majors',
        roleTitle: 'Observability & Production Reliability Pioneer',
        era: 'Systems Telemetry',
        contribution: 'Championed structured observability so engineering teams debug complex live systems calmly.',
        sketch: { hair: 'wavy', glasses: false, collar: 'blazer', motif: 'cloud' },
      },
    ],
  },
  'biomedical-engineering': {
    careerId: 'biomedical-engineering',
    inspiringJobs: ['Medical Device Engineer', 'Bioinstrumentation Specialist', 'Clinical R&D Designer'],
    pioneers: [
      {
        id: 'robert-langer',
        name: 'Robert Langer',
        roleTitle: 'Biomaterials & Drug-Delivery Pioneer',
        era: 'Translational Bioengineering',
        contribution: 'Engineered biocompatible polymers and targeted delivery platforms transforming modern patient care.',
        sketch: { hair: 'parted', glasses: true, collar: 'labcoat', motif: 'medical' },
      },
      {
        id: 'nina-tandon',
        name: 'Nina Tandon',
        roleTitle: 'Tissue Engineering & Bioelectronics Innovator',
        era: 'Living Biomaterials',
        contribution: 'Combined electrical stimulation and cell biology to grow custom tissue grafts for reconstruction.',
        sketch: { hair: 'wavesLong', glasses: false, collar: 'labcoat', motif: 'medical' },
      },
    ],
  },
  'architecture-urban-design': {
    careerId: 'architecture-urban-design',
    inspiringJobs: ['Architectural Designer', 'Urban Mobility Planner', 'Sustainable Building Specialist'],
    pioneers: [
      {
        id: 'zaha-hadid',
        name: 'Zaha Hadid',
        roleTitle: 'Pritzker Prize Architect',
        era: 'Fluid Spatial Geometry',
        contribution: 'Reimagined civic cultural centers with expressive structural curves and luminous public plazas.',
        sketch: { hair: 'bob', glasses: false, collar: 'turtleneck', motif: 'arch' },
      },
      {
        id: 'jane-jacobs',
        name: 'Jane Jacobs',
        roleTitle: 'Urbanist & Civic Neighborhood Theorist',
        era: 'Human-Scale Cities',
        contribution: 'Showed how walkable mixed-use streets and community life make cities vibrant, safe, and resilient.',
        sketch: { hair: 'bun', glasses: true, collar: 'blazer', motif: 'arch' },
      },
    ],
  },
  'financial-analysis': {
    careerId: 'financial-analysis',
    inspiringJobs: ['Financial Analyst', 'Public Budget Economist', 'ESG & Capital Researcher'],
    pioneers: [
      {
        id: 'janet-yellen',
        name: 'Janet Yellen',
        roleTitle: 'Labor Economist & Monetary Policymaker',
        era: 'Macroeconomics & Public Finance',
        contribution: 'Connected empirical labor-market data to clear institutional stewardship and economic stability.',
        sketch: { hair: 'bob', glasses: false, collar: 'blazer', motif: 'ledger' },
      },
      {
        id: 'benjamin-graham',
        name: 'Benjamin Graham',
        roleTitle: 'Founder of Fundamental Security Analysis',
        era: 'Disciplined Valuation',
        contribution: 'Established balance-sheet rigor and margin-of-safety reasoning based on primary financial statements.',
        sketch: { hair: 'parted', glasses: true, collar: 'blazer', motif: 'ledger' },
      },
    ],
  },
  'investigative-journalism': {
    careerId: 'investigative-journalism',
    inspiringJobs: ['Investigative Reporter', 'Data Journalist', 'Documentary Producer'],
    pioneers: [
      {
        id: 'ida-tarbell',
        name: 'Ida Tarbell',
        roleTitle: 'Pioneer of Investigative Reporting',
        era: 'Document-Driven Journalism',
        contribution: 'Analyzed thousands of public records and interviews to set the standard for evidence-based reporting.',
        sketch: { hair: 'bun', glasses: false, collar: 'blazer', motif: 'press' },
      },
      {
        id: 'maria-ressa',
        name: 'Maria Ressa',
        roleTitle: 'Nobel Peace Prize Journalist',
        era: 'Digital Press Integrity',
        contribution: 'Defended independent fact-checked reporting and civic transparency in the digital news era.',
        sketch: { hair: 'short', glasses: true, collar: 'blazer', motif: 'press' },
      },
    ],
  },
  'environmental-climate-science': {
    careerId: 'environmental-climate-science',
    inspiringJobs: ['Climate Data Scientist', 'GIS Watershed Analyst', 'Clean Energy Planner'],
    pioneers: [
      {
        id: 'rachel-carson',
        name: 'Rachel Carson',
        roleTitle: 'Marine Biologist & Conservation Author',
        era: 'Modern Environmental Science',
        contribution: 'Paired careful field science with vivid public writing that sparked global ecological stewardship.',
        sketch: { hair: 'bob', glasses: false, collar: 'shirt', motif: 'leaf' },
      },
      {
        id: 'wangari-maathai',
        name: 'Wangari Maathai',
        roleTitle: 'Biologist & Nobel Peace Prize Laureate',
        era: 'Community Reforestation',
        contribution: 'Founded the Green Belt Movement, linking watershed science with grassroots community restoration.',
        sketch: { hair: 'short', glasses: false, collar: 'blazer', motif: 'leaf' },
      },
    ],
  },
  'aerospace-mechanical': {
    careerId: 'aerospace-mechanical',
    inspiringJobs: ['Aerospace Structures Engineer', 'Propulsion Analyst', 'Mechanical CAD Designer'],
    pioneers: [
      {
        id: 'katherine-johnson',
        name: 'Katherine Johnson',
        roleTitle: 'NASA Orbital Mechanics Mathematician',
        era: 'Spaceflight Trajectories',
        contribution: 'Verified critical launch and orbital rendezvous trajectories with extraordinary mathematical precision.',
        sketch: { hair: 'bun', glasses: true, collar: 'blazer', motif: 'rocket' },
      },
      {
        id: 'kelly-johnson',
        name: 'Clarence "Kelly" Johnson',
        roleTitle: 'Aerospace Systems & Skunk Works Founder',
        era: 'Rapid Prototyping',
        contribution: 'Built small autonomous engineering teams that turned bold aerodynamic concepts into flying craft.',
        sketch: { hair: 'parted', glasses: false, collar: 'shirt', motif: 'rocket' },
      },
    ],
  },
  'law-public-policy': {
    careerId: 'law-public-policy',
    inspiringJobs: ['Public Policy Analyst', 'Constitutional & Tech Counsel', 'Civic Governance Advisor'],
    pioneers: [
      {
        id: 'ruth-bader-ginsburg',
        name: 'Ruth Bader Ginsburg',
        roleTitle: 'U.S. Supreme Court Justice & Legal Scholar',
        era: 'Equal Protection Jurisprudence',
        contribution: 'Used meticulous legal briefs and patient precedent-building to advance equal rights under the law.',
        sketch: { hair: 'bun', glasses: true, collar: 'blazer', motif: 'scales' },
      },
      {
        id: 'thurgood-marshall',
        name: 'Thurgood Marshall',
        roleTitle: 'Civil Rights Litigator & Supreme Court Justice',
        era: 'Constitutional Advocacy',
        contribution: 'Crafted landmark constitutional arguments dismantling segregation and expanding civic justice.',
        sketch: { hair: 'parted', glasses: false, collar: 'blazer', motif: 'scales' },
      },
    ],
  },
  'psychology-behavioral': {
    careerId: 'psychology-behavioral',
    inspiringJobs: ['Behavioral Researcher', 'UX & Human-Factors Scientist', 'Organizational Psychologist'],
    pioneers: [
      {
        id: 'eleanor-gibson',
        name: 'Eleanor J. Gibson',
        roleTitle: 'Developmental & Perceptual Psychologist',
        era: 'Perceptual Learning',
        contribution: 'Designed ingenious experiments revealing how humans learn to perceive depth, affordances, and risk.',
        sketch: { hair: 'bob', glasses: true, collar: 'shirt', motif: 'mind' },
      },
      {
        id: 'daniel-kahneman',
        name: 'Daniel Kahneman',
        roleTitle: 'Nobel Laureate in Behavioral Economics',
        era: 'Judgment & Decision Science',
        contribution: 'Mapped human cognitive heuristics and decision biases, reshaping psychology and public policy.',
        sketch: { hair: 'short', glasses: true, collar: 'blazer', motif: 'mind' },
      },
    ],
  },
  'education-learning-design': {
    careerId: 'education-learning-design',
    inspiringJobs: ['Learning Experience Designer', 'Curriculum Architect', 'STEM Workshop Educator'],
    pioneers: [
      {
        id: 'maria-montessori',
        name: 'Maria Montessori',
        roleTitle: 'Physician & Hands-On Education Pioneer',
        era: 'Self-Directed Learning',
        contribution: 'Designed tactile self-correcting learning environments empowering curiosity and independence.',
        sketch: { hair: 'bun', glasses: false, collar: 'blazer', motif: 'book' },
      },
      {
        id: 'salman-khan',
        name: 'Salman Khan',
        roleTitle: 'Educator & Khan Academy Founder',
        era: 'Accessible Mastery Learning',
        contribution: 'Built step-by-step mastery exercises helping millions of students learn at their own pace.',
        sketch: { hair: 'short', glasses: false, collar: 'shirt', motif: 'book' },
      },
    ],
  },
};
