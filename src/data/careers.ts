import type {
  CareerPath,
  CareerRecommendation,
  CareerSurvey,
  CareerWeekTemplate,
  CustomRoadmapTask,
  RoadmapRecord,
} from '../types/gazette';

export const HERO_COVER_IMAGE = '/src/assets/images/cover_editorial_hero_1796794638592.jpg';

export const CAREER_TICKER_TITLES: string[] = [
  'Biomedical Engineer',
  'Urban & Architectural Designer',
  'AI Ethics Specialist',
  'Financial & Economic Analyst',
  'Investigative Journalist',
  'Climate Systems Scientist',
  'Aerospace Propulsion Engineer',
  'Constitutional & Policy Analyst',
  'Behavioral & Cognitive Researcher',
  'Curriculum & Learning Designer',
  'Accessibility Frontend Engineer',
  'Cloud Security Analyst',
  'Robotics Software Developer',
  'Site Reliability Engineer',
];

export const INTEREST_OPTIONS: { id: string; label: string; description: string }[] = [
  { id: 'Coding', label: 'Coding & Software', description: 'Writing applications, websites, and interactive tools' },
  { id: 'AI', label: 'Artificial Intelligence', description: 'Intelligent systems, language models, and automation' },
  { id: 'Design', label: 'Visual & Product Design', description: 'Visual craft, typography, and human-centered interfaces' },
  { id: 'Data', label: 'Data & Patterns', description: 'Uncovering meaning from numbers and experiments' },
  { id: 'Medicine', label: 'Medicine & Biohealth', description: 'Medical devices, biology, diagnostics, and patient care' },
  { id: 'Architecture', label: 'Architecture & Spatial Craft', description: 'Buildings, urban public spaces, and sustainable form' },
  { id: 'Finance', label: 'Finance & Economics', description: 'Markets, public budgets, forecasting, and valuation' },
  { id: 'Media', label: 'Journalism & Digital Media', description: 'Reporting, documentary craft, and public storytelling' },
  { id: 'Climate', label: 'Climate & Earth Science', description: 'Ecosystems, clean energy, hydrology, and sustainability' },
  { id: 'Law', label: 'Law & Public Policy', description: 'Civic governance, ethics, advocacy, and legal reasoning' },
  { id: 'Psychology', label: 'Psychology & Behavior', description: 'Cognition, decision science, and human well-being' },
  { id: 'Education', label: 'Education & Teaching', description: 'Curriculum design, mentorship, and learning science' },
  { id: 'Business', label: 'Product & Strategy', description: 'How organizations solve problems and deliver value' },
  { id: 'Engineering', label: 'Engineering & Systems', description: 'Mechanical, aerospace, electrical, and cloud architecture' },
  { id: 'Cybersecurity', label: 'Cybersecurity', description: 'Protecting systems, privacy, and digital trust' },
  { id: 'Hardware', label: 'Robotics & Hardware', description: 'Sensors, physical computing, and autonomous machines' },
  { id: 'Gaming', label: 'Interactive Media & Games', description: 'Worlds, real-time graphics, and playful simulations' },
  { id: 'Research', label: 'Research & Writing', description: 'Deep inquiry, synthesis, and clear communication' },
];

export const HOBBY_OPTIONS: { id: string; label: string; description: string }[] = [
  { id: 'Gaming', label: 'Gaming', description: 'Exploring worlds, mechanics, and interactive logic' },
  { id: 'Drawing', label: 'Drawing & Sketching', description: 'Visualizing architectural, product, or artistic ideas' },
  { id: 'Writing', label: 'Writing & Journalism', description: 'Reporting, essays, journals, and explaining ideas' },
  { id: 'Building things', label: 'Building Things', description: 'DIY engineering, models, hardware, or side projects' },
  { id: 'Problem-solving', label: 'Puzzles & Logic', description: 'Breaking down riddles, chess, proofs, or math challenges' },
  { id: 'Photography', label: 'Photography & Film', description: 'Framing composition, light, and visual narratives' },
  { id: 'Reading', label: 'Reading & Inquiry', description: 'Diving deep into books, history, science, and essays' },
  { id: 'Teaching', label: 'Helping & Mentoring', description: 'Tutoring peers and simplifying tricky concepts' },
  { id: 'Volunteering', label: 'Civic & Community Care', description: 'Organizing clubs, sustainability drives, or peer support' },
  { id: 'Outdoors', label: 'Fieldwork & Nature', description: 'Mapping trails, observing habitats, and weather science' },
];

export const SUBJECT_OPTIONS: string[] = [
  'Computer Science',
  'Mathematics',
  'Art & Design',
  'Physics',
  'Biology & Chemistry',
  'Economics',
  'History & Civics',
  'Environmental Science',
  'Literature & Journalism',
  'Business Studies',
  'English & Communication',
  'Statistics',
  'Psychology',
];

export const SKILL_OPTIONS: string[] = [
  'HTML & CSS',
  'JavaScript or TypeScript',
  'Python',
  'SQL & Databases',
  'Design Tools (Figma)',
  'Analytical Thinking',
  'Clear Writing & Communication',
  'Spreadsheet & Data Literacy',
  'Logical Debugging',
  'C++ or Hardware Tinkering',
  'Public Speaking',
  'Creative Storytelling',
  'Lab & Experimental Method',
  'Financial Modeling',
  'CAD & Spatial Drafting',
  'Policy & Legal Writing',
  'Interviewing & Reporting',
];

export const EXPERIENCE_LEVELS: { id: string; label: string; detail: string }[] = [
  { id: 'Just Starting', label: 'Just Starting Out', detail: 'Curious to learn from fundamentals with zero prior projects' },
  { id: 'Beginner Builder', label: 'Beginner Builder', detail: 'Tried a few tutorials, school classes, or small scripts' },
  { id: 'Intermediate Explorer', label: 'Intermediate Explorer', detail: 'Built personal projects and ready to deepen structure' },
];

export const DREAM_CAREER_SUGGESTIONS: string[] = [
  'Frontend Engineer',
  'AI / Machine Learning Engineer',
  'Data Scientist',
  'Product & UI/UX Designer',
  'Biomedical Engineer',
  'Architect & Urban Designer',
  'Financial & Economic Analyst',
  'Investigative Journalist',
  'Environmental & Climate Scientist',
  'Aerospace & Mechanical Engineer',
  'Lawyer & Public Policy Analyst',
  'Behavioral & Cognitive Psychologist',
  'Learning Experience Designer',
  'Backend & API Engineer',
  'Cybersecurity Analyst',
  'Still Exploring',
];

export const WORK_PREFERENCE_OPTIONS: { id: string; label: string; detail: string }[] = [
  { id: 'Technology', label: 'Building with Technology', detail: 'Writing code, configuring systems, and shipping tools' },
  { id: 'Creativity', label: 'Creative & Visual Craft', detail: 'Shaping layouts, interactions, and human experiences' },
  { id: 'Data', label: 'Working with Data', detail: 'Testing hypotheses, modeling metrics, and finding signals' },
  { id: 'People', label: 'Collaborating with People', detail: 'User interviews, teamwork, and clear communication' },
  { id: 'Research', label: 'Deep Research & Analysis', detail: 'Investigating hard problems methodically' },
  { id: 'Independent', label: 'Independent Deep Focus', detail: 'Autonomous projects with quiet concentration' },
];

export const LEARNING_STYLES: { id: string; label: string; detail: string }[] = [
  { id: 'Hands-on Projects', label: 'Hands-on Projects', detail: 'Learn fastest by building small tangible artifacts' },
  { id: 'Structured Reading', label: 'Structured Reading', detail: 'Clear written guides, documentation, and notes' },
  { id: 'Visual Walkthroughs', label: 'Visual Walkthroughs', detail: 'Diagrams, interactive demos, and step-by-step videos' },
  { id: 'Guided Challenges', label: 'Guided Challenges', detail: 'Short exercises with immediate feedback' },
];

export const CAREER_PATHS: CareerPath[] = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    sectionLabel: 'Section I · Interactive Web Craft',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_frontend_etching_1796794637096.jpg',
    imageCaption: 'Plate I — Browser grid architecture, responsive layout frames, and typographic proportion.',
    summary:
      'Bridge visual craft and engineering by building the interactive websites and web applications people touch every day.',
    overview:
      'Frontend developers translate ideas, editorial layouts, and product workflows into accessible, fast, responsive software inside the browser. If you enjoy seeing immediate visual results from your code, sweating typographic details, and solving interactive state puzzles, this path blends engineering rigor with visible craft.',
    typicalAreas: [
      'Interactive web applications and user interfaces',
      'Design systems and reusable component libraries',
      'Web accessibility and keyboard/screen-reader usability',
      'Frontend performance optimization and animations',
    ],
    relevantInterests: ['Coding', 'Design', 'Engineering'],
    relevantHobbies: ['Drawing', 'Building things', 'Gaming', 'Photography'],
    relevantSubjects: ['Computer Science', 'Art & Design', 'Mathematics'],
    relevantWorkPreferences: ['Technology', 'Creativity', 'People'],
    starterSkills: ['HTML & CSS', 'JavaScript or TypeScript', 'Design Tools (Figma)', 'Logical Debugging'],
    skillsToExploreNext: [
      'Semantic HTML & ARIA accessibility',
      'Responsive CSS Grid & Flexbox systems',
      'React component state & routing',
      'Fetching & handling API data cleanly',
    ],
    toolsAndTech: ['HTML5 & CSS3', 'TypeScript', 'React', 'Tailwind CSS', 'Git & GitHub', 'Browser DevTools'],
    learningRequirements:
      'Consistent weekly practice building small interactive pages, inspecting layout behavior, and reading documentation.',
    beginnerProjects: [
      {
        title: 'Personal Editorial Portfolio Page',
        description: 'Build a responsive multi-section layout with clean typography, semantic landmarks, and keyboard focus states.',
      },
      {
        title: 'Interactive Habit & Reading Tracker',
        description: 'Create a React interface with stateful filters, form validation, and saved reading lists.',
      },
      {
        title: 'Accessible Component Specimen Sheet',
        description: 'Design and code a reusable set of buttons, tabs, and modal dialogs tested with keyboard-only navigation.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Foundations of Semantic Structure & Editorial Layout',
        objective: 'Learn how HTML document structure and CSS Grid/Flexbox create clear, responsive pages.',
        studyTip: 'Use the Tab key instead of your mouse to test every layout you build this week—good keyboard flow catches structural bugs early.',
        tasks: [
          {
            id: 'fe-w1-1',
            title: 'Map a classic newspaper column layout using semantic HTML landmarks',
            description: 'Practice header, nav, main, article, and footer structure without div soup.',
            estimatedMinutes: 90,
          },
          {
            id: 'fe-w1-2',
            title: 'Build a responsive two-column grid with CSS Grid & Flexbox',
            description: 'Ensure smooth adaptation from 375px mobile screens to 1440px desktop viewports.',
            estimatedMinutes: 120,
          },
          {
            id: 'fe-w1-3',
            title: 'Audit typography contrast and keyboard focus outlines',
            description: 'Verify WCAG AA contrast ratios and tab through every interactive control.',
            estimatedMinutes: 60,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'JavaScript Interactivity & Component Thinking',
        objective: 'Move from static pages to interactive components powered by state and events.',
        studyTip: 'Before creating a new state variable, ask whether the value can be calculated directly from existing props or state.',
        tasks: [
          {
            id: 'fe-w2-1',
            title: 'Practice DOM events, array transformations, and clean TypeScript types',
            description: 'Write small utility functions for filtering and sorting article lists.',
            estimatedMinutes: 120,
          },
          {
            id: 'fe-w2-2',
            title: 'Build your first stateful React component with search and category filters',
            description: 'Keep state minimal and derive filtered views cleanly.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Working with Real Data & Client-Side Routing',
        objective: 'Connect multi-page navigation and handle loading, empty, and error states gracefully.',
        studyTip: 'Always design the empty and error views first—if those states feel calm and clear, the rest of the page falls into place.',
        tasks: [
          {
            id: 'fe-w3-1',
            title: 'Add multi-route navigation for list and detail views',
            description: 'Structure clean URL parameters and back-navigation flows.',
            estimatedMinutes: 90,
          },
          {
            id: 'fe-w3-2',
            title: 'Fetch JSON data with explicit loading and error recovery UI',
            description: 'Ensure users never see blank screens or unhandled promise errors.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Capstone Mini-Edition & Code Review',
        objective: 'Ship a small, polished frontend project and document what you learned.',
        studyTip: 'Keep your final README short: three screenshots, the hardest bug you fixed, and one thing you would improve next.',
        tasks: [
          {
            id: 'fe-w4-1',
            title: 'Assemble a 3-page interactive mini-site combining layout, state, and persistence',
            description: 'Use clean modular components and verify zero console errors.',
            estimatedMinutes: 180,
          },
          {
            id: 'fe-w4-2',
            title: 'Write a short README reflecting on layout decisions and next skills to explore',
            description: 'Practice communicating engineering choices clearly.',
            estimatedMinutes: 60,
          },
        ],
      },
    ],
  },
  {
    id: 'ai-machine-learning',
    title: 'AI / Machine Learning',
    sectionLabel: 'Section II · Intelligent Systems',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_ai_ml_sketch_1796801797747.jpg',
    imageCaption: 'Plate II — Layered neural network nodes, decision trees, and gradient descent curves.',
    summary:
      'Design, evaluate, and integrate models that learn patterns from language, images, and structured information.',
    overview:
      'AI and Machine Learning practitioners build systems that classify, summarize, reason, and generate useful outputs—while carefully testing where models succeed or fail. This field rewards mathematical curiosity, Python fluency, experimental rigor, and thoughtful attention to safety and evaluation.',
    typicalAreas: [
      'Applied LLM & prompt evaluation workflows',
      'Supervised machine learning & classification models',
      'Retrieval-augmented generation (RAG) and search',
      'Model evaluation, bias auditing, and reliability engineering',
    ],
    relevantInterests: ['AI', 'Coding', 'Data', 'Research'],
    relevantHobbies: ['Problem-solving', 'Building things', 'Reading', 'Gaming'],
    relevantSubjects: ['Mathematics', 'Computer Science', 'Statistics', 'Physics'],
    relevantWorkPreferences: ['Technology', 'Research', 'Data', 'Independent'],
    starterSkills: ['Python', 'Analytical Thinking', 'Logical Debugging', 'Spreadsheet & Data Literacy'],
    skillsToExploreNext: [
      'Python data structures & NumPy fundamentals',
      'Linear algebra intuition & probability basics',
      'Train/validation/test evaluation splits',
      'Structured prompting & API integration',
    ],
    toolsAndTech: ['Python', 'Jupyter Notebooks', 'scikit-learn', 'PyTorch (intro)', 'Gemini API', 'Evaluation Datasets'],
    learningRequirements:
      'Comfort balancing foundational math concepts with hands-on Python notebooks and careful result inspection.',
    beginnerProjects: [
      {
        title: 'Study-Notes Topic Classifier',
        description: 'Train a simple scikit-learn text classifier on labeled study notes and inspect its confusion matrix.',
      },
      {
        title: 'Structured Rubric Grader Prototype',
        description: 'Use an AI API with strict JSON schema output to give formative feedback on short practice answers.',
      },
      {
        title: 'Model Failure Case Journal',
        description: 'Test a small model on 20 edge cases and document patterns where predictions break down.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Python Foundations & How Models Learn Patterns',
        objective: 'Set up clean Python notebooks and grasp the core difference between rules and learned models.',
        studyTip: 'Print shapes (`len(rows)`, column types, first 5 values) after every single transformation so silent shape bugs never hide.',
        tasks: [
          {
            id: 'ai-w1-1',
            title: 'Review Python lists, dictionaries, and functions for data manipulation',
            description: 'Write a small script that cleans and summarizes a sample CSV table.',
            estimatedMinutes: 120,
          },
          {
            id: 'ai-w1-2',
            title: 'Explore features, labels, and train/test splits conceptually',
            description: 'Understand why evaluating on unseen examples prevents memorization.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Your First Classical Machine Learning Model',
        objective: 'Train, test, and interpret a simple baseline classifier using scikit-learn.',
        studyTip: 'Always read 5 mistakes your model made with your own eyes—error inspection teaches faster than changing hyperparameters blindly.',
        tasks: [
          {
            id: 'ai-w2-1',
            title: 'Train a baseline decision tree or logistic regression on a clean sample dataset',
            description: 'Focus on reading precision, recall, and error examples rather than chasing scores.',
            estimatedMinutes: 150,
          },
          {
            id: 'ai-w2-2',
            title: 'Compare two feature choices and document what changed',
            description: 'Learn how input representation shapes model accuracy.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Exploring Language Models & Structured Outputs',
        objective: 'Learn how modern generative APIs work reliably inside applications.',
        studyTip: 'Write down your 10 test inputs before tweaking the prompt; otherwise you only notice the one example you are looking at.',
        tasks: [
          {
            id: 'ai-w3-1',
            title: 'Design a focused system prompt with clear constraints and failure boundaries',
            description: 'Test how specific instructions reduce ambiguity and hallucinations.',
            estimatedMinutes: 90,
          },
          {
            id: 'ai-w3-2',
            title: 'Build a small evaluation checklist of 10 test prompts',
            description: 'Inspect outputs systematically for accuracy and tone.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Responsible AI & Mini Capstone Notebook',
        objective: 'Package a reproducible experiment with clear assumptions and limitations.',
        studyTip: 'Restart your notebook kernel and Run All top-to-bottom once before finishing—reproducibility separates real research from lucky runs.',
        tasks: [
          {
            id: 'ai-w4-1',
            title: 'Publish an annotated notebook explaining dataset, method, and limitations',
            description: 'Emphasize clarity, reproducibility, and honest error analysis.',
            estimatedMinutes: 180,
          },
        ],
      },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    sectionLabel: 'Section III · Empirical Inquiry',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_data_science_sketch_1796801797939.jpg',
    imageCaption: 'Plate III — Scatter regression plots, Gaussian bell curves, histograms, and SQL schemas.',
    summary:
      'Turn messy real-world records into clear visual stories, careful experiments, and grounded decisions.',
    overview:
      'Data scientists investigate questions by cleaning datasets, exploring statistical relationships, running A/B comparisons, and communicating findings clearly to non-technical teammates. It is an ideal path for students who love both mathematics and storytelling.',
    typicalAreas: [
      'Exploratory data analysis and visual journalism',
      'SQL querying and clean dataset modeling',
      'Experiment design and hypothesis testing',
      'Decision support dashboards and forecasting',
    ],
    relevantInterests: ['Data', 'Research', 'Business', 'AI'],
    relevantHobbies: ['Problem-solving', 'Reading', 'Writing'],
    relevantSubjects: ['Statistics', 'Mathematics', 'Business Studies', 'Computer Science'],
    relevantWorkPreferences: ['Data', 'Research', 'People', 'Independent'],
    starterSkills: ['Spreadsheet & Data Literacy', 'Analytical Thinking', 'Python', 'SQL & Databases'],
    skillsToExploreNext: [
      'SQL joins, grouping, and filtering',
      'Pandas data cleaning & missing-value strategy',
      'Statistical distributions & correlation vs. causation',
      'Clear chart design without misleading axes',
    ],
    toolsAndTech: ['SQL', 'Python (pandas)', 'Spreadsheets', 'Matplotlib / Seaborn', 'Jupyter', 'Data Notebooks'],
    learningRequirements:
      'Steady curiosity for asking sharp questions of messy tables and verifying assumptions before drawing conclusions.',
    beginnerProjects: [
      {
        title: 'Local Library or Campus Transit Exploration',
        description: 'Clean a public CSV dataset, summarize seasonal patterns, and write a 1-page visual brief.',
      },
      {
        title: 'SQL Detective Query Collection',
        description: 'Write 12 SQL queries answering real product questions using aggregations and joins.',
      },
      {
        title: 'Chart Critique & Redesign Notebook',
        description: 'Take three cluttered charts and redesign them with clear titles, units, and honest baselines.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Asking Sharp Questions & Cleaning Messy Tables',
        objective: 'Learn how to inspect data quality, missing rows, and units before plotting.',
        studyTip: 'Check units and date timezones before trusting any average—one column in cents vs. dollars changes every conclusion.',
        tasks: [
          {
            id: 'ds-w1-1',
            title: 'Inspect a sample CSV for duplicates, missing values, and inconsistent categories',
            description: 'Document every cleaning decision like a lab notebook.',
            estimatedMinutes: 120,
          },
          {
            id: 'ds-w1-2',
            title: 'Compute summary statistics (median, IQR, mean) and compare when each misleads',
            description: 'Understand skew and outliers with real numbers.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'SQL Foundations for Real-World Inquiry',
        objective: 'Query multi-table datasets confidently using SELECT, WHERE, GROUP BY, and JOIN.',
        studyTip: 'Run `SELECT COUNT(*)` before and after every JOIN so unexpected duplicate rows never inflate your totals silently.',
        tasks: [
          {
            id: 'ds-w2-1',
            title: 'Practice filtering, sorting, and grouping records in SQL',
            description: 'Answer five concrete questions from a sample bookstore database.',
            estimatedMinutes: 150,
          },
          {
            id: 'ds-w2-2',
            title: 'Combine two tables with LEFT JOIN and verify row counts',
            description: 'Catch accidental duplicate-row joins early.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Visual Storytelling & Honest Chart Craft',
        objective: 'Choose the right visual encoding to communicate insight without distortion.',
        studyTip: 'Write your chart headline as the takeaway sentence itself ("Delays peak on rainy Mondays"), not just "Delay Chart".',
        tasks: [
          {
            id: 'ds-w3-1',
            title: 'Create 3 complementary charts (trend, comparison, distribution) in Python',
            description: 'Label axes, units, and data caveats directly inside the figure.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Editorial Data Brief Capstone',
        objective: 'Synthesize code, charts, and prose into a readable short report.',
        studyTip: 'Add a short "What this data cannot prove" box at the end—honest caveats earn far more trust than certainty.',
        tasks: [
          {
            id: 'ds-w4-1',
            title: 'Write a 500-word data story backed by your cleaned tables and charts',
            description: 'Explicitly include limitations and unanswered questions.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    sectionLabel: 'Section IV · Digital Defense',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_cybersecurity_sketch_1796801798025.jpg',
    imageCaption: 'Plate IV — Engraved brass padlock, cipher wheel, firewall shield, and packet inspection.',
    summary:
      'Protect people, applications, and networks by understanding how systems fail and designing resilient defenses.',
    overview:
      'Cybersecurity specialists think like careful detectives and architects. From securing web authentication flows to analyzing network logs and threat models, this discipline rewards methodical curiosity, attention to detail, and ethical responsibility.',
    typicalAreas: [
      'Application security & secure code review',
      'Security operations & log investigation',
      'Identity, access control, and cryptography fundamentals',
      'Threat modeling and risk communication',
    ],
    relevantInterests: ['Cybersecurity', 'Engineering', 'Coding', 'Research'],
    relevantHobbies: ['Problem-solving', 'Building things', 'Reading', 'Gaming'],
    relevantSubjects: ['Computer Science', 'Physics', 'Mathematics'],
    relevantWorkPreferences: ['Research', 'Technology', 'Independent'],
    starterSkills: ['Logical Debugging', 'Analytical Thinking', 'Clear Writing & Communication'],
    skillsToExploreNext: [
      'Networking basics (DNS, HTTP, TLS, ports)',
      'Linux command line & file permissions',
      'OWASP Top 10 web vulnerability mechanics',
      'Principle of least privilege & threat modeling',
    ],
    toolsAndTech: ['Linux CLI', 'Wireshark (intro)', 'Browser Network Inspector', 'Git', 'OWASP Guides'],
    learningRequirements:
      'Patient, systematic study of how operating systems, networks, and web requests actually work under the hood.',
    beginnerProjects: [
      {
        title: 'HTTP Request & Header Inspector Lab',
        description: 'Trace how cookies, CORS, and TLS certificates behave during a real web sign-in flow.',
      },
      {
        title: 'Personal App Threat Model Brief',
        description: 'Diagram a simple note-taking app, identify 5 potential risks, and propose concrete mitigations.',
      },
      {
        title: 'Linux Permissions & Log Triage Drill',
        description: 'Practice inspecting simulated authentication logs to spot unusual patterns.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'How the Web & Networks Actually Talk',
        objective: 'Demystify IP addresses, DNS, HTTP headers, and encrypted TLS connections.',
        studyTip: 'Practice only on your own local projects or sanctioned sandboxes—curiosity paired with strict ethics is a core security rule.',
        tasks: [
          {
            id: 'sec-w1-1',
            title: 'Trace a web request step-by-step from DNS lookup to HTTPS response',
            description: 'Use browser DevTools Network tab to inspect headers and status codes.',
            estimatedMinutes: 90,
          },
          {
            id: 'sec-w1-2',
            title: 'Learn core Linux terminal navigation, users, and file permission bits',
            description: 'Understand chmod, ownership, and why least privilege matters.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Authentication, Sessions & Common Web Flaws',
        objective: 'Understand how common application bugs happen so you can prevent them.',
        studyTip: 'Notice the boundary between authentication ("who are you?") and authorization ("are you allowed to view THIS record?").',
        tasks: [
          {
            id: 'sec-w2-1',
            title: 'Study Cross-Site Scripting (XSS) and injection concepts ethically in safe sandboxes',
            description: 'Learn why output escaping and parameterized queries stop whole classes of bugs.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Threat Modeling & Access Rules',
        objective: 'Practice thinking through attacker assumptions before writing software.',
        studyTip: 'Draw trust boundaries as red dashed lines on paper first—every line crossed needs input validation and auth checks.',
        tasks: [
          {
            id: 'sec-w3-1',
            title: 'Write a 1-page threat model for a student web app',
            description: 'Map assets, trust boundaries, and authorization checks.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Security Audit Report & Next Steps',
        objective: 'Practice clear, constructive security communication.',
        studyTip: 'Write every finding with two parts: exact risk impact in plain English, plus the concrete one-step fix.',
        tasks: [
          {
            id: 'sec-w4-1',
            title: 'Compile a clean security checklist covering auth, secrets, and input validation',
            description: 'Focus on actionable fixes developers can apply immediately.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    sectionLabel: 'Section V · Human-Centered Craft',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_design_etching_1796794638075.jpg',
    imageCaption: 'Plate V — Drafting table, golden-ratio grids, fountain ink, and wireframe studies.',
    summary:
      'Shape digital products around real human behavior through research, information architecture, typography, and prototyping.',
    overview:
      'UI/UX designers investigate what confuses or delights people, organize complex workflows into calm clarity, and craft visual systems with strong hierarchy and accessibility. It brings together visual arts, psychology, and structured problem-solving.',
    typicalAreas: [
      'User research, interviews, and usability testing',
      'Information architecture & user journey mapping',
      'Visual interface design, grids, and typography',
      'Interactive prototyping and design system documentation',
    ],
    relevantInterests: ['Design', 'Research', 'Business', 'Coding'],
    relevantHobbies: ['Drawing', 'Photography', 'Writing', 'Teaching'],
    relevantSubjects: ['Art & Design', 'Psychology', 'English & Communication', 'Business Studies'],
    relevantWorkPreferences: ['Creativity', 'People', 'Research'],
    starterSkills: ['Design Tools (Figma)', 'Clear Writing & Communication', 'Creative Storytelling'],
    skillsToExploreNext: [
      'Visual hierarchy, spacing grids & typographic scale',
      'Conducting non-leading usability interviews',
      'Wireframing low-fidelity flows before polishing',
      'Accessible color contrast & state design',
    ],
    toolsAndTech: ['Figma', 'Paper Sketchbooks', 'Usability Scripts', 'WCAG Contrast Checkers', 'Design Tokens'],
    learningRequirements:
      'Observing how everyday people use software, sketching iterations rapidly, and welcoming honest feedback.',
    beginnerProjects: [
      {
        title: 'Campus Course Planner Redesign',
        description: 'Interview 3 peers about picking classes, sketch 2 wireframe concepts, and build a clickable Figma flow.',
      },
      {
        title: 'Editorial Typographic Style Guide',
        description: 'Define a complete type scale, spacing grid, and accessible color palette for a fictional publication.',
      },
      {
        title: '5-Minute Usability Test Journal',
        description: 'Run a short think-aloud test on an existing public website and write clear improvement notes.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Seeing Through Users’ Eyes & Sketching Flows',
        objective: 'Start with real user tasks and paper wireframes before touching visual polish.',
        studyTip: 'Keep your Week 1 wireframes strictly monochrome on paper—blocking out colors early keeps you focused on clarity and flow.',
        tasks: [
          {
            id: 'ux-w1-1',
            title: 'Deconstruct a favorite app flow into step-by-step user decisions',
            description: 'Note moments of friction, unclear labels, or missing feedback.',
            estimatedMinutes: 90,
          },
          {
            id: 'ux-w1-2',
            title: 'Sketch 3 alternative screen layouts on paper in 20 minutes',
            description: 'Explore multiple structures before committing to one direction.',
            estimatedMinutes: 60,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Typography, Grids & Visual Hierarchy',
        objective: 'Use spacing, alignment, and contrast to guide attention effortlessly.',
        studyTip: 'Squint at your screen from arm’s length—if the primary action and headline do not pop out immediately, tighten your contrast.',
        tasks: [
          {
            id: 'ux-w2-1',
            title: 'Build a reusable 8px spacing and type scale frame in Figma',
            description: 'Practice pairing display and body typefaces with clear contrast.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Interactive Prototyping & Component States',
        objective: 'Design hover, focus, loading, empty, and error states—not just the happy path.',
        studyTip: 'Check button copy aloud: "Save Study Plan" beats "Submit" every time because users know what happens next.',
        tasks: [
          {
            id: 'ux-w3-1',
            title: 'Wire an interactive 4-screen prototype including error and empty states',
            description: 'Ensure buttons and form feedback use plain, helpful language.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Usability Testing & Case Study Narrative',
        objective: 'Test your prototype with 2–3 peers and write a concise design case study.',
        studyTip: 'During a usability test, stay quiet for 10 seconds when your friend pauses—watching how they recover reveals the real insight.',
        tasks: [
          {
            id: 'ux-w4-1',
            title: 'Run two 15-minute usability sessions and revise one confusing step',
            description: 'Summarize what changed and why in a structured portfolio page.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    sectionLabel: 'Section VI · Resilient Infrastructure',
    byline: 'Curated Sample Career Dossier',
    svgMotif: 'cloud',
    imageCaption: 'Plate VI — Distributed cloud regions, container nodes, and automated routing bridges.',
    summary:
      'Architect and automate the global server, storage, and deployment foundations that keep modern software reliable.',
    overview:
      'Cloud engineers design how applications are packaged, deployed, scaled, and monitored across distributed infrastructure. If you enjoy understanding how software runs reliably behind the scenes, automating repetitive tasks, and designing fault-tolerant systems, cloud computing offers deep engineering leverage.',
    typicalAreas: [
      'Cloud architecture & managed hosting',
      'Containers, CI/CD automation, and deployment pipelines',
      'Infrastructure as Code (IaC) & environment reproducibility',
      'Observability, logging, and reliability engineering',
    ],
    relevantInterests: ['Engineering', 'Coding', 'Cybersecurity', 'Data'],
    relevantHobbies: ['Building things', 'Problem-solving', 'Gaming'],
    relevantSubjects: ['Computer Science', 'Physics', 'Mathematics'],
    relevantWorkPreferences: ['Technology', 'Independent', 'Research'],
    starterSkills: ['Logical Debugging', 'Analytical Thinking', 'Python', 'JavaScript or TypeScript'],
    skillsToExploreNext: [
      'Linux shell scripting & environment variables',
      'Containers with Docker fundamentals',
      'Serverless vs. virtual machine trade-offs',
      'Automated build & deployment pipelines',
    ],
    toolsAndTech: ['Linux CLI', 'Docker', 'GitHub Actions', 'Google Cloud / Firebase', 'YAML & JSON', 'HTTP APIs'],
    learningRequirements:
      'Hands-on comfort working in the terminal, reading configuration errors calmly, and breaking systems down into layers.',
    beginnerProjects: [
      {
        title: 'Containerized Static & API Microservice',
        description: 'Package a tiny Express + static frontend app in a clean Dockerfile and run it locally.',
      },
      {
        title: 'Automated Build & Lint Pipeline',
        description: 'Set up a GitHub Actions workflow that runs TypeScript checks and builds on every push.',
      },
      {
        title: 'Architecture & Failure-Mode Diagram',
        description: 'Draw how browser, CDN, API server, and database communicate and what happens if one layer slows down.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Servers, Ports, Processes & Environment Variables',
        objective: 'Understand what actually happens when an application runs on a remote machine.',
        studyTip: 'Keep a personal `.env.example` checklist habit—never paste real keys into scripts or terminals you share.',
        tasks: [
          {
            id: 'cc-w1-1',
            title: 'Run a local Node/Express server and inspect ports, logs, and environment config',
            description: 'Practice separating secrets from source code with .env patterns.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Packaging Apps with Containers',
        objective: 'Learn why containers eliminate "works on my machine" surprises.',
        studyTip: 'Place dependency install steps above source-code copies in your Dockerfile so rebuilds reuse cached layers.',
        tasks: [
          {
            id: 'cc-w2-1',
            title: 'Write a clean Dockerfile for a simple web service and inspect image layers',
            description: 'Compare development vs. production build steps.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Automation & Continuous Integration',
        objective: 'Automate testing, building, and safe rollouts.',
        studyTip: 'Run the exact same commands locally that your CI YAML runs—there should never be secret "CI-only" magic.',
        tasks: [
          {
            id: 'cc-w3-1',
            title: 'Draft a CI workflow YAML that checks lint and build before deployment',
            description: 'See how repeatable automation reduces human deployment errors.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Cloud Architecture & Reliability Review',
        objective: 'Map storage, compute, caching, and monitoring for a real student project.',
        studyTip: 'Set free-tier budget alerts first whenever exploring cloud dashboards—cost hygiene is part of good engineering.',
        tasks: [
          {
            id: 'cc-w4-1',
            title: 'Create an architectural blueprint diagram with clear scaling & cost considerations',
            description: 'Focus on simplicity, observability, and clean boundaries.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'backend-engineering',
    title: 'Backend & API Engineering',
    sectionLabel: 'Section VII · Core Systems & Data',
    byline: 'Curated Sample Career Dossier',
    svgMotif: 'backend',
    imageCaption: 'Plate VII — Request pipelines, database schemas, and structured server endpoints.',
    summary:
      'Design the databases, business logic, and fast APIs that power apps reliably behind every interface.',
    overview:
      'Backend engineers build the server-side engines that authenticate users, validate inputs, query databases cleanly, and expose dependable APIs. If you love clean data modeling, logical architecture, and making complex operations fast and safe, backend engineering is deeply satisfying.',
    typicalAreas: [
      'REST & GraphQL API architecture',
      'Relational & document database modeling',
      'Authentication, permissions, and input validation',
      'Caching, background jobs, and error handling',
    ],
    relevantInterests: ['Coding', 'Engineering', 'Data', 'Cybersecurity'],
    relevantHobbies: ['Problem-solving', 'Building things', 'Reading'],
    relevantSubjects: ['Computer Science', 'Mathematics', 'Statistics'],
    relevantWorkPreferences: ['Technology', 'Independent', 'Data'],
    starterSkills: ['JavaScript or TypeScript', 'Python', 'SQL & Databases', 'Logical Debugging'],
    skillsToExploreNext: [
      'HTTP status codes, RESTful routes & JSON contracts',
      'Relational tables, indexes & query optimization',
      'Server-side validation & structured error responses',
      'Automated API integration testing',
    ],
    toolsAndTech: ['Node.js / Express', 'Python (FastAPI)', 'PostgreSQL / SQLite', 'Firestore', 'Postman / curl', 'Git'],
    learningRequirements:
      'Clear logical thinking, comfort tracing data from request to database and back, and disciplined edge-case testing.',
    beginnerProjects: [
      {
        title: 'Reading Club REST API',
        description: 'Build an Express API with endpoints to add books, validate fields, and filter reviews.',
      },
      {
        title: 'Normalized SQL Schema Lab',
        description: 'Design tables for students, courses, and enrollments with clean foreign keys and queries.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'HTTP Anatomy & Your First Express Route',
        objective: 'Understand methods, status codes, headers, and JSON request bodies.',
        studyTip: 'Keep one terminal open with `curl` commands saved in a text file—replaying requests in 1 second saves hours.',
        tasks: [
          {
            id: 'be-w1-1',
            title: 'Build GET and POST endpoints with clear 400 validation errors',
            description: 'Practice returning helpful structured JSON errors when inputs are invalid.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Database Modeling & Safe Queries',
        objective: 'Store and retrieve structured records without injection risks or redundant schemas.',
        studyTip: 'Sketch your tables and foreign keys on a single index card before writing SQL migrations.',
        tasks: [
          {
            id: 'be-w2-1',
            title: 'Connect a persistent database and write parameterized CRUD queries',
            description: 'Verify reads and writes survive server restarts.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Authentication & Access Boundaries',
        objective: 'Protect user-specific endpoints using verified tokens and ownership checks.',
        studyTip: 'Always derive `userId` from the verified token on the server—never trust an ID sent in the request body.',
        tasks: [
          {
            id: 'be-w3-1',
            title: 'Add middleware that rejects unauthorized requests with 401/403 status codes',
            description: 'Test accessing another user’s record to prove isolation works.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'API Documentation & Reliability Polish',
        objective: 'Write clear endpoint docs and smoke tests for your service.',
        studyTip: 'Test every error path deliberately (missing field, wrong owner, invalid ID) so clients receive predictable JSON.',
        tasks: [
          {
            id: 'be-w4-1',
            title: 'Document all routes, request shapes, and error codes in a clean README',
            description: 'Make your API effortless for frontend teammates to integrate.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    sectionLabel: 'Section VIII · Pocket Computing',
    byline: 'Curated Sample Career Dossier',
    svgMotif: 'mobile',
    imageCaption: 'Plate VIII — Touch ergonomics, gesture choreography, and offline-first pocket screens.',
    summary:
      'Craft responsive, tactile mobile applications designed around touch gestures, small screens, and everyday utility.',
    overview:
      'Mobile developers build software people carry everywhere—from campus planners and audio notebooks to fitness trackers. You work closely with touch ergonomics, smooth transitions, device storage, and responsive layouts that feel effortless in one hand.',
    typicalAreas: [
      'Cross-platform apps with React Native or Flutter',
      'Native iOS (SwiftUI) and Android (Kotlin) interfaces',
      'Offline storage & background synchronization',
      'Mobile accessibility & thumb-friendly navigation',
    ],
    relevantInterests: ['Coding', 'Design', 'Engineering'],
    relevantHobbies: ['Building things', 'Photography', 'Gaming', 'Drawing'],
    relevantSubjects: ['Computer Science', 'Art & Design', 'Psychology'],
    relevantWorkPreferences: ['Technology', 'Creativity', 'People'],
    starterSkills: ['JavaScript or TypeScript', 'HTML & CSS', 'Design Tools (Figma)', 'Logical Debugging'],
    skillsToExploreNext: [
      'Stack & tab navigation patterns on small screens',
      'Touch target sizing & gesture responsiveness',
      'Local persistence & offline-ready state',
      'Device APIs (camera, location permissions, notifications)',
    ],
    toolsAndTech: ['React Native / Expo', 'TypeScript', 'SwiftUI / Kotlin (intro)', 'Mobile Simulators', 'Figma'],
    learningRequirements:
      'Attention to tactile responsiveness, concise copy on compact screens, and testing on real or simulated devices.',
    beginnerProjects: [
      {
        title: 'Pocket Flashcard & Study Timer',
        description: 'Build a clean two-tab mobile app with local persistence and swipe-friendly cards.',
      },
      {
        title: 'Campus Field-Notes Journal',
        description: 'Create a quick-capture notebook mobile prototype with search and offline saving.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Mobile Layout & Thumb-Zone Ergonomics',
        objective: 'Design compact screens where primary actions sit naturally within thumb reach.',
        studyTip: 'Hold your phone in one hand and trace where your thumb lands comfortably—put key buttons right there.',
        tasks: [
          {
            id: 'mob-w1-1',
            title: 'Sketch a 3-screen mobile flow and inspect 44px touch target rules',
            description: 'Keep labels concise so controls never wrap onto two lines.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Navigation Stacks & Interactive Lists',
        objective: 'Build smooth list-to-detail transitions with React Native or mobile web views.',
        studyTip: 'Test your lists with both 0 items and 50 items early to catch layout clipping and awkward scroll behavior.',
        tasks: [
          {
            id: 'mob-w2-1',
            title: 'Implement a bottom tab bar and searchable list screen',
            description: 'Handle empty search results cleanly.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Offline Storage & State Persistence',
        objective: 'Save user entries locally so the app stays useful without connectivity.',
        studyTip: 'Turn on Airplane Mode in your simulator or phone during testing—great mobile apps stay calm offline.',
        tasks: [
          {
            id: 'mob-w3-1',
            title: 'Persist tasks locally and restore them on app relaunch',
            description: 'Test closing and reopening the simulator to confirm state survives.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Usability Polish & Demo Walkthrough',
        objective: 'Test your app with one friend and refine rough edges.',
        studyTip: 'Watch a friend tap without giving hints—any pause over 3 seconds points straight to a label or spacing fix.',
        tasks: [
          {
            id: 'mob-w4-1',
            title: 'Record a 60-second walkthrough highlighting one UX improvement from testing',
            description: 'Practice presenting your work clearly.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'game-design',
    title: 'Game Design & Interactive Media',
    sectionLabel: 'Section IX · Playable Worlds',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_gamedev_sketch_1796801800729.jpg',
    imageCaption: 'Plate IX — Isometric level blueprints, controller schematics, wireframe meshes, and storyboards.',
    summary:
      'Combine storytelling, mathematics, visual art, and real-time code to craft memorable games and interactive simulations.',
    overview:
      'Game developers and designers choreograph rules, physics, sound, art, and player feedback so every interaction feels alive. Whether you lean toward gameplay programming, level pacing, or stylized graphics, building tiny playable prototypes teaches systems thinking fast.',
    typicalAreas: [
      'Gameplay mechanics & player feel',
      '2D/3D engines, physics & collision loops',
      'Interactive narrative & puzzle architecture',
      'Technical art, shaders, and UI feedback',
    ],
    relevantInterests: ['Gaming', 'Coding', 'Design', 'Engineering'],
    relevantHobbies: ['Gaming', 'Drawing', 'Writing', 'Building things', 'Problem-solving'],
    relevantSubjects: ['Computer Science', 'Mathematics', 'Physics', 'Art & Design'],
    relevantWorkPreferences: ['Creativity', 'Technology', 'People'],
    starterSkills: ['JavaScript or TypeScript', 'Creative Storytelling', 'Logical Debugging', 'Design Tools (Figma)'],
    skillsToExploreNext: [
      'Game loop timing (delta time & frame updates)',
      '2D vector math, collisions & state machines',
      'Playtesting & tuning difficulty curves',
      'Audio cues & crisp visual juice',
    ],
    toolsAndTech: ['HTML5 Canvas / Three.js', 'Godot or Unity', 'TypeScript / C#', 'Aseprite / Figma'],
    learningRequirements:
      'Scope discipline—starting with tiny 1-mechanic prototypes and playtesting early with real players.',
    beginnerProjects: [
      {
        title: 'One-Screen Arcade Physics Toy',
        description: 'Build a tight 2D game loop with keyboard controls, collision detection, and instant restart.',
      },
      {
        title: 'Branching Newspaper Mystery Game',
        description: 'Create a choice-driven detective story tracking clues and dialogue state.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Core Mechanic & The Update/Render Loop',
        objective: 'Get a controllable character or object moving smoothly in 60fps Canvas or Godot.',
        studyTip: 'Use simple colored rectangles ("grayboxing") all week—fun movement feels fun even before you draw sprites.',
        tasks: [
          {
            id: 'gd-w1-1',
            title: 'Implement smooth movement with delta-time clamping and keyboard input',
            description: 'Make movement feel responsive before adding any menus.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Rules, Collisions & Win/Loss States',
        objective: 'Turn movement into an actual playable challenge with clear feedback.',
        studyTip: 'Make the restart button instant (one key press)—zero friction keeps playtesters engaged.',
        tasks: [
          {
            id: 'gd-w2-1',
            title: 'Add collision checks, score tracking, and a crisp restart loop',
            description: 'Keep rounds fast so restarting feels effortless.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Game Feel, Pacing & Level Design',
        objective: 'Design 3 short escalating levels that teach mechanics without text walls.',
        studyTip: 'Put a safe single-obstacle moment right at the start of Level 1 so players learn by doing in 5 seconds.',
        tasks: [
          {
            id: 'gd-w3-1',
            title: 'Craft three progressive stages and add visual feedback on collisions',
            description: 'Use subtle motion and contrast to clarify what happened.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Playtest & Iterate',
        objective: 'Watch two people play silently and fix the #1 moment of confusion.',
        studyTip: 'Resist explaining controls during playtests—every question a player asks is a visual cue you can make clearer.',
        tasks: [
          {
            id: 'gd-w4-1',
            title: 'Run two silent playtests and write a 1-page postmortem on what you tuned',
            description: 'Notice where players hesitate rather than explaining aloud.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'product-management',
    title: 'Product Management',
    sectionLabel: 'Section X · Strategy & Direction',
    byline: 'Curated Sample Career Dossier',
    svgMotif: 'product',
    imageCaption: 'Plate X — Editorial roadmaps, user interview briefs, and prioritization matrices.',
    summary:
      'Connect user empathy, clear writing, data reasoning, and engineering trade-offs to decide what a team should build next.',
    overview:
      'Product managers sit at the crossroads of design, engineering, and user research. You frame messy user problems clearly, prioritize what matters most when time is limited, and keep everyone aligned around real outcomes.',
    typicalAreas: [
      'User discovery & problem framing',
      'Feature prioritization & product roadmapping',
      'Writing crisp product specs & acceptance criteria',
      'Collaborating across engineering, design, and stakeholders',
    ],
    relevantInterests: ['Business', 'Design', 'Data', 'Research'],
    relevantHobbies: ['Writing', 'Reading', 'Teaching', 'Problem-solving'],
    relevantSubjects: ['Business Studies', 'Psychology', 'English & Communication', 'Statistics'],
    relevantWorkPreferences: ['People', 'Research', 'Data', 'Creativity'],
    starterSkills: ['Clear Writing & Communication', 'Analytical Thinking', 'Spreadsheet & Data Literacy', 'Public Speaking'],
    skillsToExploreNext: [
      'Writing one-page Problem & Scope briefs',
      'Conducting unbiased user discovery interviews',
      'Evaluating feature trade-offs (impact vs. effort)',
      'Reading product analytics without vanity metrics',
    ],
    toolsAndTech: ['Notion / Docs', 'Figma', 'Spreadsheets', 'SQL (intro)', 'User Interview Guides'],
    learningRequirements:
      'Sharp listening, concise structured writing, and genuine curiosity about both user psychology and technical constraints.',
    beginnerProjects: [
      {
        title: 'Product Teardown Dispatch',
        description: 'Pick an app you use daily, analyze its core user loop, and propose one focused improvement.',
      },
      {
        title: 'Student Club Tool PRD (1-Pager)',
        description: 'Interview 3 peers, write a crisp 1-page product spec, and sketch basic wireframes.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Falling in Love with the Problem, Not the Feature',
        objective: 'Practice separating real user pain points from premature feature ideas.',
        studyTip: 'Replace "Would you use X?" with "Walk me through the last time you tried to solve this"—facts beat polite guesses.',
        tasks: [
          {
            id: 'pm-w1-1',
            title: 'Conduct three 15-minute discovery interviews about a student workflow',
            description: 'Ask about past behavior ("Tell me about the last time...") instead of hypotheticals.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Writing a Crisp One-Page Product Brief',
        objective: 'Communicate problem, target user, constraints, and non-goals on one page.',
        studyTip: 'Write your "Out of Scope" section with as much care as your feature list—clear trade-offs build team trust.',
        tasks: [
          {
            id: 'pm-w2-1',
            title: 'Draft a 1-page PRD with explicit "Out of Scope" boundaries',
            description: 'Learn why saying no protects quality and focus.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Prioritization & Measuring Real Outcomes',
        objective: 'Distinguish meaningful user success signals from superficial clicks.',
        studyTip: 'Pair every speed or growth goal with one guardrail metric (like error rate or trust) so quality never drops quietly.',
        tasks: [
          {
            id: 'pm-w3-1',
            title: 'Define 3 clear success metrics and 1 guardrail metric for your concept',
            description: 'Think through unintended side effects early.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Pitching Your Roadmap Narrative',
        objective: 'Present your product brief clearly in 5 structured slides or pages.',
        studyTip: 'Open your narrative with one concrete quote from your user interviews—grounded stories stick.',
        tasks: [
          {
            id: 'pm-w4-1',
            title: 'Assemble a clean portfolio teardown + roadmap proposal',
            description: 'Emphasize evidence gathered from real conversations.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'robotics-embedded',
    title: 'Robotics & Embedded Systems',
    sectionLabel: 'Section XI · Physical Computing',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_robotics_sketch_1796801798888.jpg',
    imageCaption: 'Plate XI — Articulated robotic arm, servo gear train, microcontroller pinouts, and sensor waves.',
    summary:
      'Write software that senses and moves the physical world—from microcontrollers and sensors to autonomous navigation.',
    overview:
      'Robotics and embedded engineers bridge physics, electronics, and software. Every line of code interacts with real-world sensors, motors, latency constraints, and noisy environments—making debugging tangible and rewarding.',
    typicalAreas: [
      'Microcontroller firmware & sensor integration',
      'Control loops (PID), kinematics & motion planning',
      'Computer vision & perception on edge devices',
      'Simulation & hardware-in-the-loop testing',
    ],
    relevantInterests: ['Hardware', 'Engineering', 'AI', 'Coding'],
    relevantHobbies: ['Building things', 'Problem-solving', 'Gaming'],
    relevantSubjects: ['Physics', 'Mathematics', 'Computer Science'],
    relevantWorkPreferences: ['Technology', 'Research', 'Independent'],
    starterSkills: ['C++ or Hardware Tinkering', 'Python', 'Logical Debugging', 'Analytical Thinking'],
    skillsToExploreNext: [
      'Digital I/O, PWM signals & serial communication',
      'Feedback control loops & sensor filtering',
      'C/C++ memory & timing discipline',
      '2D kinematics & basic robot simulation',
    ],
    toolsAndTech: ['Arduino / ESP32 / Raspberry Pi', 'C / C++', 'Python', 'Wokwi Simulator', 'ROS 2 (intro)'],
    learningRequirements:
      'Patience testing hardware and software step-by-step, plus comfort with physics and math basics.',
    beginnerProjects: [
      {
        title: 'Simulated Temperature & Servo Controller',
        description: 'Use a free online Arduino/ESP32 simulator to read sensor values and drive a smooth response.',
      },
      {
        title: '2D Line-Follower Logic Simulation',
        description: 'Code a simple steering controller in Python and visualize how gain tuning affects oscillation.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Inputs, Outputs & Simulated Microcontrollers',
        objective: 'Blink LEDs, read simulated sensor values, and print clean serial telemetry.',
        studyTip: 'Log raw sensor values alongside units and timestamps—real sensors always jitter more than textbook examples.',
        tasks: [
          {
            id: 'rob-w1-1',
            title: 'Build a simulated sensor-to-actuator circuit in Wokwi or local Python',
            description: 'Observe how noisy inputs affect output behavior.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'State Machines & Non-Blocking Timing',
        objective: 'Replace blocking delays with clean event-driven timing loops.',
        studyTip: 'Draw circles and arrows for every system state (IDLE, ACTIVE, FAULT) before writing timer code.',
        tasks: [
          {
            id: 'rob-w2-1',
            title: 'Refactor a simple controller to use millis()-style state transitions',
            description: 'Keep buttons and sensors responsive concurrently.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Feedback Control Intuition',
        objective: 'Explore proportional control so movement settles smoothly without overshooting.',
        studyTip: 'Tune one control constant at a time and save each plot—small controlled adjustments reveal system behavior cleanly.',
        tasks: [
          {
            id: 'rob-w3-1',
            title: 'Test three proportional gains in a 2D target-tracking script',
            description: 'Plot error over time to visualize damping.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Hardware Lab Notebook & Demo',
        objective: 'Document your circuit schematic, control logic, and test observations.',
        studyTip: 'Note voltage limits and failure safeguards explicitly in every schematic summary.',
        tasks: [
          {
            id: 'rob-w4-1',
            title: 'Write a concise engineering log detailing constraints and next physical build steps',
            description: 'Build the habit of reproducible hardware notes.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'devops-sre',
    title: 'DevOps & Site Reliability',
    sectionLabel: 'Section XII · Automation & Uptime',
    byline: 'Curated Sample Career Dossier',
    svgMotif: 'devops',
    imageCaption: 'Plate XII — Automated release pipelines, health-check gauges, and resilient topologies.',
    summary:
      'Keep software fast, observable, and stress-free to ship by automating builds, testing, monitoring, and recovery.',
    overview:
      'DevOps and Site Reliability Engineers (SREs) empower software teams to ship confidently without late-night deployment surprises. You combine scripting, Linux, CI/CD automation, and calm systems debugging.',
    typicalAreas: [
      'Continuous Integration & Deployment (CI/CD)',
      'Application monitoring, alerts & structured logging',
      'Release safety (rollbacks, health checks, feature flags)',
      'Developer tooling & reproducible environments',
    ],
    relevantInterests: ['Engineering', 'Coding', 'Cybersecurity'],
    relevantHobbies: ['Building things', 'Problem-solving'],
    relevantSubjects: ['Computer Science', 'Mathematics', 'Physics'],
    relevantWorkPreferences: ['Technology', 'People', 'Independent'],
    starterSkills: ['Logical Debugging', 'Python', 'JavaScript or TypeScript', 'Clear Writing & Communication'],
    skillsToExploreNext: [
      'Bash / shell scripting & exit codes',
      'Git branching & automated CI checks',
      'Structured JSON logging & health endpoints',
      'Blameless incident postmortems',
    ],
    toolsAndTech: ['Linux Shell', 'Git & GitHub Actions', 'Docker', 'Node / Python scripts', 'Health Checks'],
    learningRequirements:
      'Calm analytical troubleshooting under pressure and strong enthusiasm for automating repetitive manual steps.',
    beginnerProjects: [
      {
        title: 'Automated Link & Build Checker',
        description: 'Write a shell/CI script that verifies lint, build, and `/api/health` status automatically.',
      },
      {
        title: 'Blameless Incident Playbook',
        description: 'Simulate a misconfigured environment variable and write a clear runbook to diagnose and fix it.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Shell Scripting & Process Diagnostics',
        objective: 'Inspect running processes, ports, logs, and exit codes confidently.',
        studyTip: 'Always double-quote shell variables (`"$PORT"`) and start scripts with `set -euo pipefail` to catch hidden failures.',
        tasks: [
          {
            id: 'sre-w1-1',
            title: 'Write a small bash health-check script that verifies a local web server',
            description: 'Return non-zero exit codes cleanly on failure.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Repeatable Builds with GitHub Actions',
        objective: 'Automate linting and builds on every code change.',
        studyTip: 'Aim for a fast under-2-minute feedback check first—developers actually fix checks that run quickly.',
        tasks: [
          {
            id: 'sre-w2-1',
            title: 'Configure a sample CI workflow file with cached dependencies',
            description: 'See how fast automated feedback catches broken commits early.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Observability & Structured Logging',
        objective: 'Make server errors easy to trace without leaking private secrets.',
        studyTip: 'Log request ID, route, status code, and latency in milliseconds—never tokens, cookies, or passwords.',
        tasks: [
          {
            id: 'sre-w3-1',
            title: 'Add clean request timing logs and a `/health` endpoint to a sample server',
            description: 'Verify zero sensitive keys ever appear in logs.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Runbook & Postmortem Practice',
        objective: 'Document how to recover from failures calmly and prevent repeats.',
        studyTip: 'In a postmortem, replace "someone forgot" with "what system check could catch this automatically next time?"',
        tasks: [
          {
            id: 'sre-w4-1',
            title: 'Draft a 1-page blameless postmortem template and sample troubleshooting guide',
            description: 'Focus on system improvements rather than blaming individuals.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'biomedical-engineering',
    title: 'Biomedical Engineering',
    sectionLabel: 'Section XIII · Medicine & Biohealth',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_biomedical_etching_1796799115921.jpg',
    imageCaption: 'Plate XIII — Anatomical caliper studies, diagnostic waveform traces, and prosthetics schematics.',
    summary:
      'Combine biology, medical physics, and engineering design to create diagnostics, prosthetics, and life-saving instruments.',
    overview:
      'Biomedical engineers bridge clinical healthcare and technical engineering—designing everything from wearable heart-rate monitors and lab diagnostics to surgical tools and rehabilitation prosthetics. It rewards patience, quantitative discipline, and deep empathy for patients and clinicians.',
    typicalAreas: [
      'Medical instrumentation & biosignal processing (ECG/EEG)',
      'Biomaterials, implants, and rehabilitation prosthetics',
      'Clinical diagnostics & laboratory automation',
      'Regulatory safety testing & human-factors design',
    ],
    relevantInterests: ['Medicine', 'Engineering', 'Research', 'Hardware'],
    relevantHobbies: ['Building things', 'Problem-solving', 'Reading', 'Volunteering'],
    relevantSubjects: ['Biology & Chemistry', 'Physics', 'Mathematics', 'Statistics'],
    relevantWorkPreferences: ['Research', 'People', 'Technology'],
    starterSkills: ['Lab & Experimental Method', 'Analytical Thinking', 'Python', 'Clear Writing & Communication'],
    skillsToExploreNext: [
      'Physiology & biosignal filtering basics',
      'Biocompatible materials & mechanical load analysis',
      'Medical device safety standards & verification logs',
      'Statistical error analysis in clinical measurements',
    ],
    toolsAndTech: ['Python / MATLAB', 'CAD Software', 'Signal Plotters', 'Microcontrollers', 'Lab Protocols'],
    learningRequirements:
      'Strong foundations in biology, chemistry, physics, and calculus paired with rigorous lab documentation habits.',
    beginnerProjects: [
      {
        title: 'Heartbeat Peak Detector Script',
        description: 'Write a short Python notebook that smooths noisy sample pulse waveform data and estimates beats per minute.',
      },
      {
        title: 'Assistive Grip Ergonomic Study',
        description: 'Observe everyday utensil or bottle-opening challenges and sketch an accessible low-cost lever adaptation.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Physiology Meets Measurement Engineering',
        objective: 'Understand how biological signals (pulse, motion, temperature) become clean numbers.',
        studyTip: 'Always sketch the physical sensor placement on paper first—signal noise starts at the skin-sensor boundary.',
        tasks: [
          {
            id: 'bme-w1-1',
            title: 'Inspect a sample pulse waveform dataset and identify motion artifacts',
            description: 'Compare raw readings against a 5-point moving average filter.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Human Factors & Clinical Ergonomics',
        objective: 'Learn why usability and fail-safe design protect real patients.',
        studyTip: 'Study how medical connectors and labels prevent accidental mix-ups under stressful hospital lighting.',
        tasks: [
          {
            id: 'bme-w2-1',
            title: 'Write a 1-page human-factors critique of a home thermometer or glucose meter',
            description: 'Examine readability, button spacing, and clear error states.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Biomaterials & Mechanical Trade-offs',
        objective: 'Explore stiffness, fatigue life, and biocompatibility constraints.',
        studyTip: 'Compare materials using a simple 3-row table: weight, durability over 1M cycles, and sterilization safety.',
        tasks: [
          {
            id: 'bme-w3-1',
            title: 'Compare silicone, titanium, and medical-grade polymers across 3 use cases',
            description: 'Document why one material cannot fit every implant or external brace.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Capstone Verification Brief',
        objective: 'Summarize a medical-device concept with explicit safety tests.',
        studyTip: 'Frame your brief around testable verification questions ("Does it hold 2x load?") rather than vague claims.',
        tasks: [
          {
            id: 'bme-w4-1',
            title: 'Assemble an illustrated assistive-tool dossier with test criteria',
            description: 'Include failure modes, materials, and clinical user notes.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'architecture-urban-design',
    title: 'Architecture & Urban Design',
    sectionLabel: 'Section XIV · Spatial Craft',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_architecture_etching_1796799115556.jpg',
    imageCaption: 'Plate XIV — Classical elevations, urban street section grids, and drafting compasses.',
    summary:
      'Design humane buildings, daylight-filled interiors, and walkable neighborhoods that balance beauty, climate, and structure.',
    overview:
      'Architects and urban designers shape how communities gather, move, study, and live—combining spatial drawing, structural logic, material craft, and environmental responsiveness. You constantly move between big-picture civic empathy and millimeter-accurate technical plans.',
    typicalAreas: [
      'Architectural drafting, sections & elevation studies',
      'Sustainable daylighting & passive thermal design',
      'Walkable streetscapes & public transit plazas',
      'Adaptive reuse of historic buildings',
    ],
    relevantInterests: ['Architecture', 'Design', 'Climate', 'Engineering'],
    relevantHobbies: ['Drawing', 'Photography', 'Building things', 'Outdoors'],
    relevantSubjects: ['Art & Design', 'Physics', 'Mathematics', 'Environmental Science'],
    relevantWorkPreferences: ['Creativity', 'People', 'Research'],
    starterSkills: ['CAD & Spatial Drafting', 'Clear Writing & Communication', 'Design Tools (Figma)', 'Analytical Thinking'],
    skillsToExploreNext: [
      'Orthographic plan, section & elevation conventions',
      'Sun-path geometry & passive ventilation principles',
      'Pedestrian-scale street proportions',
      'Scale physical model making & CAD detailing',
    ],
    toolsAndTech: ['Pencil & Trace Paper', 'AutoCAD / Rhino (intro)', 'SketchUp', 'Scale Ruler', 'Sun-Path Diagrams'],
    learningRequirements:
      'Habitual observational sketching of real rooms and streets, spatial geometry comfort, and iterative critique.',
    beginnerProjects: [
      {
        title: 'Measured Bedroom or Studio Plan',
        description: 'Measure an existing room to scale and draw two alternative furniture & daylight layouts.',
      },
      {
        title: 'Neighborhood Intersection Redesign',
        description: 'Photograph a busy street corner and sketch curb extensions, shade trees, and safer crosswalk sightlines.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Observing Space Through Plan & Section',
        objective: 'Read and draw spaces from above (plan) and sliced vertically (section).',
        studyTip: 'Always include a human silhouette (about 1.7m tall) in section drawings—immediate human scale makes proportions obvious.',
        tasks: [
          {
            id: 'arch-w1-1',
            title: 'Measure your study space and draft a 1:50 floor plan and ceiling section',
            description: 'Mark doors, window heights, and furniture clearances accurately.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Daylight, Climate & Material Restraint',
        objective: 'Understand how window orientation and overhangs regulate glare and heat.',
        studyTip: 'Check which direction faces south or west in your drawing before placing large glass openings.',
        tasks: [
          {
            id: 'arch-w2-1',
            title: 'Map morning vs. afternoon sunlight across a building facade sketch',
            description: 'Propose shading louvers or courtyard trees based on real angles.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Public Space & Circulation Flow',
        objective: 'Design entrances, plazas, and stairs that feel welcoming and step-free.',
        studyTip: 'Trace every wheelchair and stroller path continuously from sidewalk to desk to verify zero dead-end steps.',
        tasks: [
          {
            id: 'arch-w3-1',
            title: 'Design a compact community reading pavilion on a 12m x 12m corner lot',
            description: 'Include ramps, rain shelter, and shaded seating.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Editorial Pin-Up Presentation Board',
        objective: 'Arrange plan, section, perspective, and concept notes on one disciplined sheet.',
        studyTip: 'Leave generous margins around your drawings on a pin-up board—white space gives architectural ink room to breathe.',
        tasks: [
          {
            id: 'arch-w4-1',
            title: 'Compile your pavilion concept into a clean 1-page visual dossier',
            description: 'Include scale bar, north arrow, and a 100-word site rationale.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'financial-analysis',
    title: 'Finance & Economic Analysis',
    sectionLabel: 'Section XV · Markets & Stewardship',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_finance_etching_1796799114973.jpg',
    imageCaption: 'Plate XV — Ledger folios, balance-sheet columns, and economic cycle curves.',
    summary:
      'Analyze cash flows, public budgets, and economic incentives to guide disciplined, evidence-based stewardship.',
    overview:
      'Financial and economic analysts examine how organizations, municipalities, and markets allocate scarce resources over time. By reading financial statements critically and building transparent sensitivity models, you turn noisy spreadsheets into grounded decisions.',
    typicalAreas: [
      'Financial statement reading & cash-flow modeling',
      'Public finance & civic budget analysis',
      'Macroeconomic indicators & inflation research',
      'Scenario & sensitivity stress-testing',
    ],
    relevantInterests: ['Finance', 'Data', 'Business', 'Research'],
    relevantHobbies: ['Problem-solving', 'Reading', 'Writing'],
    relevantSubjects: ['Economics', 'Mathematics', 'Statistics', 'Business Studies'],
    relevantWorkPreferences: ['Data', 'Research', 'Independent'],
    starterSkills: ['Financial Modeling', 'Spreadsheet & Data Literacy', 'Analytical Thinking', 'Clear Writing & Communication'],
    skillsToExploreNext: [
      'Income statement, balance sheet & cash-flow links',
      'Time value of money & compounding fundamentals',
      'Sensitivity tables (base, upside, downside cases)',
      'Writing crisp 1-page investment or budget memos',
    ],
    toolsAndTech: ['Excel / Google Sheets', 'Python (pandas)', 'FRED Economic Data', 'Public 10-K Filings', 'Financial Memos'],
    learningRequirements:
      'Precision with units and assumptions, comfort reading primary filings, and skepticism toward overly rosy projections.',
    beginnerProjects: [
      {
        title: 'City Library Budget Breakdown',
        description: 'Download a local municipal budget PDF and chart revenue sources alongside operating expenses.',
      },
      {
        title: 'Coffee Stand 12-Month Cash-Flow Sheet',
        description: 'Model startup equipment, seasonal sales swings, and break-even month with explicit assumptions.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Reading Balance Sheets Without Jargon',
        objective: 'Separate revenue, profit, and actual cash in bank accounts.',
        studyTip: 'Never hardcode numbers inside formulas—keep all assumptions in one clearly shaded input column so scenarios update cleanly.',
        tasks: [
          {
            id: 'fin-w1-1',
            title: 'Trace one real public company report from revenue down to free cash flow',
            description: 'Highlight where non-cash expenses differ from real cash movements.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Time Value & Unit Economics',
        objective: 'Understand discounting, compounding, and break-even math.',
        studyTip: 'Check your signs (`+` inflows vs `-` outflows) twice in every cash-flow model before interpreting totals.',
        tasks: [
          {
            id: 'fin-w2-1',
            title: 'Build a clean 12-month campus project budget with fixed vs. variable costs',
            description: 'Calculate exact break-even volume per week.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Stress-Testing Scenarios',
        objective: 'Ask "what breaks if demand drops 20% or costs rise 15%?"',
        studyTip: 'Label your downside assumptions clearly first—resilient plans survive bad quarters without surprise debt.',
        tasks: [
          {
            id: 'fin-w3-1',
            title: 'Add Base, Conservative, and Optimistic toggles to your spreadsheet model',
            description: 'Summarize which two variables swing outcomes the most.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'One-Page Executive Memo',
        objective: 'Translate spreadsheet models into plain, accountable prose.',
        studyTip: 'Lead with your recommendation in sentence one, then support it with three verifiable numbers.',
        tasks: [
          {
            id: 'fin-w4-1',
            title: 'Write a 1-page analysis memo citing primary sources and downside risks',
            description: 'Avoid hype; document exact data sources and dates.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'investigative-journalism',
    title: 'Journalism & Digital Media',
    sectionLabel: 'Section XVI · Reporting & Editorial',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_journalism_sketch_1796801797704.jpg',
    imageCaption: 'Plate XVI — Cast-iron cylinder press, reporter notebook, fountain pen, and 50mm lens.',
    summary:
      'Investigate public questions, interview primary voices, verify facts rigorously, and tell compelling stories.',
    overview:
      'Journalists and digital media producers act as the curious eyes of the public—tracking down primary records, interviewing eyewitnesses and experts, fact-checking every claim, and shaping crisp written, audio, or visual dispatches.',
    typicalAreas: [
      'Investigative reporting & primary-document verification',
      'Data journalism & public-records analysis',
      'Editorial interviewing & narrative feature writing',
      'Audio podcasts, documentary video, and multimedia packages',
    ],
    relevantInterests: ['Media', 'Research', 'Law', 'Design'],
    relevantHobbies: ['Writing', 'Photography', 'Reading', 'Volunteering'],
    relevantSubjects: ['Literature & Journalism', 'English & Communication', 'History & Civics', 'Statistics'],
    relevantWorkPreferences: ['People', 'Research', 'Creativity'],
    starterSkills: ['Interviewing & Reporting', 'Clear Writing & Communication', 'Creative Storytelling', 'Public Speaking'],
    skillsToExploreNext: [
      'Structuring a sharp editorial lede & nut graf',
      'Two-source verification & attribution discipline',
      'Active-listening interview preparation',
      'Audio/visual pacing & clean copyediting',
    ],
    toolsAndTech: ['Field Notebooks', 'Audio Recorder', 'Spreadsheets', 'FOIA / Public Records', 'Digital Layout Tools'],
    learningRequirements:
      'Relentless curiosity, respect for primary evidence, fearless editing to cut fluff, and fairness across viewpoints.',
    beginnerProjects: [
      {
        title: 'Local Campus or Neighborhood Feature',
        description: 'Interview three people affected by a local transit, housing, or park change and file a 700-word reported feature.',
      },
      {
        title: 'Fact-Check Annotation Audit',
        description: 'Take a public policy claim, trace it back to its original study or dataset, and write a clear source verification note.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Pitching & Primary Source Verification',
        objective: 'Turn broad topics ("campus food waste") into focused, reportable questions.',
        studyTip: 'Before writing a single paragraph, list the three human perspectives and two official documents your story cannot stand without.',
        tasks: [
          {
            id: 'jour-w1-1',
            title: 'Write 3 sharp story pitches with specific interviewees and primary documents',
            description: 'Keep each pitch to 4 crisp sentences answering "why now?"',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'The Craft of the Interview',
        objective: 'Prepare open questions that invite specific stories rather than canned answers.',
        studyTip: 'Leave a 2-second silence after someone finishes answering—people almost always share the truest detail right in that pause.',
        tasks: [
          {
            id: 'jour-w2-1',
            title: 'Conduct two 20-minute recorded interviews and transcribe key exact quotes',
            description: 'Verify spelling, titles, and context carefully.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Structure, Ledes & Tight Prose',
        objective: 'Hook readers honestly in paragraph one and verify every factual detail.',
        studyTip: 'Read your first draft out loud—every sentence where you run out of breath needs splitting in two.',
        tasks: [
          {
            id: 'jour-w3-1',
            title: 'Draft a 750-word feature with annotated line-by-line fact checks',
            description: 'Link every statistic or date to its original primary source.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Copyediting & Broadsheet Layout',
        objective: 'Cut word count by 15% without losing meaning, then package with headline and captions.',
        studyTip: 'Write five candidate headlines before choosing one—strong headlines carry a verb and zero clickbait.',
        tasks: [
          {
            id: 'jour-w4-1',
            title: 'Edit your feature tightly, add photo/chart captions, and publish a clean dispatch',
            description: 'Apply consistent style for dates, numbers, and attributions.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'environmental-climate-science',
    title: 'Environmental & Climate Science',
    sectionLabel: 'Section XVII · Earth Systems',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_climate_etching_1796799117770.jpg',
    imageCaption: 'Plate XVII — Topographic contour maps, meteorological wind vanes, and botanical field plates.',
    summary:
      'Study ecosystems, watersheds, clean-energy transitions, and climate data to steward resilient habitats and cities.',
    overview:
      'Environmental and climate scientists measure how water, atmosphere, soil, energy grids, and ecosystems respond to human and natural pressures. Mixing outdoor fieldwork with spatial mapping and laboratory or statistical analysis, this path turns earth science into tangible community action.',
    typicalAreas: [
      'Watershed hydrology & soil/water quality monitoring',
      'GIS mapping & satellite environmental sensing',
      'Clean-energy & urban heat-island mitigation',
      'Ecological restoration & environmental impact review',
    ],
    relevantInterests: ['Climate', 'Research', 'Data', 'Medicine'],
    relevantHobbies: ['Outdoors', 'Photography', 'Volunteering', 'Reading'],
    relevantSubjects: ['Environmental Science', 'Biology & Chemistry', 'Physics', 'Statistics'],
    relevantWorkPreferences: ['Research', 'Data', 'People'],
    starterSkills: ['Lab & Experimental Method', 'Analytical Thinking', 'Spreadsheet & Data Literacy', 'Python'],
    skillsToExploreNext: [
      'Geographic Information Systems (QGIS) layers',
      'Field sampling & calibration discipline',
      'Carbon/energy lifecycle accounting basics',
      'Communicating climate risk clearly without alarmism',
    ],
    toolsAndTech: ['QGIS (open-source GIS)', 'Python / R', 'NOAA / NASA Open Data', 'Field Notebooks', 'Water Test Kits'],
    learningRequirements:
      'Cross-disciplinary grounding in earth sciences, careful fieldwork logs, and quantitative comfort reading maps and time series.',
    beginnerProjects: [
      {
        title: 'Local Urban Tree-Canopy & Heat Map',
        description: 'Overlay public neighborhood tree-cover data and summer surface temperatures in QGIS or Python.',
      },
      {
        title: '30-Year Local Rainfall Anomaly Chart',
        description: 'Download NOAA station records for your town and visualize seasonal extremes cleanly.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Reading Earth Systems & Station Data',
        objective: 'Distinguish daily weather swings from multi-decade climate baselines.',
        studyTip: 'Compare any single extreme month against a 30-year baseline window so trends stay scientifically honest.',
        tasks: [
          {
            id: 'env-w1-1',
            title: 'Download public weather station records and check for missing measurement years',
            description: 'Document sensor gaps before plotting annual averages.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Spatial Thinking with Open GIS Maps',
        objective: 'Combine elevation contours, rivers, and land use layers on one readable map.',
        studyTip: 'Check that all your GIS layers use the same coordinate projection before measuring distances or watershed area.',
        tasks: [
          {
            id: 'env-w2-1',
            title: 'Load two open civic geo-layers in QGIS and highlight flood or heat exposure zones',
            description: 'Include scale bar, legend, and clear source citations.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Energy & Resource Lifecycle Audits',
        objective: 'Trace emissions, water use, and recycling trade-offs quantitatively.',
        studyTip: 'Measure in consistent units (kg CO2e or kWh per year) so tiny habits and systemic grid shifts stay in true proportion.',
        tasks: [
          {
            id: 'env-w3-1',
            title: 'Compare two campus sustainability interventions by estimated cost and impact',
            description: 'Cite public EPA or DOE conversion factors.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Field & Policy Resilience Brief',
        objective: 'Translate earth data into realistic local adaptation steps.',
        studyTip: 'Pair every environmental finding with one concrete neighborhood action (shade trees, bioswales, cool roofs).',
        tasks: [
          {
            id: 'env-w4-1',
            title: 'Compile a 1-page watershed or heat-resilience brief with your map and chart',
            description: 'Write for city planners and neighbors in plain language.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'aerospace-mechanical',
    title: 'Aerospace & Mechanical Engineering',
    sectionLabel: 'Section XVIII · Flight & Mechanics',
    byline: 'Curated Sample Career Dossier',
    imageUrl: '/src/assets/images/career_aerospace_etching_1796799117833.jpg',
    imageCaption: 'Plate XVIII — Airfoil pressure lines, planetary gear trains, and structural truss blueprints.',
    summary:
      'Design structures, propulsion systems, thermal shields, and precision machines tested from wind tunnels to orbit.',
    overview:
      'Mechanical and aerospace engineers turn physics and materials science into things that spin, fly, glide, cool, and endure extreme forces. Whether designing electric aircraft wings, rover suspensions, or clean turbine blades, every millimeter and gram matters.',
    typicalAreas: [
      'Aerodynamics, fluid flow & propulsion systems',
      'Structural finite-element & stress analysis',
      '3D CAD assemblies & tolerance engineering',
      'Thermal management & orbital trajectory mechanics',
    ],
    relevantInterests: ['Engineering', 'Hardware', 'Climate', 'Research'],
    relevantHobbies: ['Building things', 'Problem-solving', 'Outdoors'],
    relevantSubjects: ['Physics', 'Mathematics', 'Computer Science', 'Environmental Science'],
    relevantWorkPreferences: ['Technology', 'Research', 'Independent'],
    starterSkills: ['CAD & Spatial Drafting', 'Analytical Thinking', 'Python', 'C++ or Hardware Tinkering'],
    skillsToExploreNext: [
      'Free-body diagrams & static load equilibrium',
      'Parametric 3D CAD assemblies & tolerances',
      'Lift, drag & Reynolds number fundamentals',
      'Failure testing & factor-of-safety margins',
    ],
    toolsAndTech: ['Onshape / Fusion 360', 'Python / MATLAB', 'OpenVSP / XFOIL', 'Callipers & Tolerances', 'Lab Notebooks'],
    learningRequirements:
      'Deep fluency in mechanics, calculus, thermodynamics, and disciplined engineering unit verification.',
    beginnerProjects: [
      {
        title: 'Balsa or Cardboard Truss Bridge Load Test',
        description: 'Calculate expected tension/compression members by hand, build a light bridge, and record exact failure load.',
      },
      {
        title: 'Parametric CAD Gear or Airfoil Rib',
        description: 'Model a dimension-driven assembly in free CAD where changing one shaft diameter updates the housing cleanly.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Free-Body Diagrams & Force Equilibrium',
        objective: 'Break real structures cleanly into tension, compression, and bending loads.',
        studyTip: 'Always trace arrows for every force AND reaction torque before touching equations—half of mechanics errors happen here.',
        tasks: [
          {
            id: 'aero-w1-1',
            title: 'Solve and sketch load paths for 3 everyday structures (shelf bracket, crane arm, wing)',
            description: 'Keep all units consistently in Newtons and meters.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Parametric 3D CAD Craft',
        objective: 'Build clean, editable 3D parts driven by named dimensions rather than magic numbers.',
        studyTip: 'Name your key parameters (`wall_thickness`, `bolt_dia`) early so revisions take seconds instead of broken rebuilds.',
        tasks: [
          {
            id: 'aero-w2-1',
            title: 'Model a two-part bolted bracket with mounting clearances in Onshape or FreeCAD',
            description: 'Include a dimensioned 2D engineering drawing sheet.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Lift, Drag & Energy Budgets',
        objective: 'Explore how speed, surface area, and air density shape aerodynamic efficiency.',
        studyTip: 'Remember drag rises with velocity squared—doubling speed multiplies air resistance roughly fourfold.',
        tasks: [
          {
            id: 'aero-w3-1',
            title: 'Plot lift-to-drag ratios across angles of attack using a simple Python script',
            description: 'Identify stall onset and optimal cruise angle.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Test-Bench & Mass-Budget Report',
        objective: 'Document mass, factor of safety, and physical failure observations.',
        studyTip: 'Track mass in a 5-row spreadsheet from day one—weight discipline defines aerospace hardware.',
        tasks: [
          {
            id: 'aero-w4-1',
            title: 'Compile a 1-page design review covering mass budget, materials, and test plan',
            description: 'Highlight one weight-saving revision backed by math.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'law-public-policy',
    title: 'Law & Public Policy',
    sectionLabel: 'Section XIX · Civic Governance',
    byline: 'Curated Sample Career Dossier',
    imageCaption: 'Plate XIX — Classical portico columns, balanced scales of equity, and statute folios.',
    svgMotif: 'lawpolicy',
    summary:
      'Analyze statutes, ethical frameworks, and civic impacts to write fair laws, defend rights, and shape public policy.',
    overview:
      'Legal scholars, attorneys, and policy analysts examine how rules affect real people—balancing constitutional rights, economic trade-offs, technical standards, and persuasive evidence. It rewards careful close reading, steel-manning opposing arguments, and crystal-clear writing.',
    typicalAreas: [
      'Statutory & constitutional case analysis',
      'Technology, privacy & AI governance policy',
      'Legislative drafting & municipal policy memos',
      'Mediation, advocacy, and public interest research',
    ],
    relevantInterests: ['Law', 'Research', 'Media', 'Finance'],
    relevantHobbies: ['Reading', 'Writing', 'Volunteering', 'Teaching'],
    relevantSubjects: ['History & Civics', 'English & Communication', 'Economics', 'Literature & Journalism'],
    relevantWorkPreferences: ['People', 'Research', 'Independent'],
    starterSkills: ['Policy & Legal Writing', 'Clear Writing & Communication', 'Public Speaking', 'Analytical Thinking'],
    skillsToExploreNext: [
      'IRAC legal reasoning (Issue, Rule, Application, Conclusion)',
      'Reading primary statutes and court opinions directly',
      'Policy cost-benefit & equity impact analysis',
      'Steel-manning counterarguments calmly',
    ],
    toolsAndTech: ['Congress.gov / Civic Statutes', 'Case Brief Templates', 'Policy Memos', 'Citation Guides'],
    learningRequirements:
      'Patient close reading of dense primary texts, ethical rigor, and writing free of vague rhetoric.',
    beginnerProjects: [
      {
        title: 'Two-Page Municipal Policy Brief',
        description: 'Pick a local transit, library, or digital-privacy rule, summarize pros/cons fairly, and recommend one concrete amendment.',
      },
      {
        title: 'Landmark Opinion Case Brief',
        description: 'Read a public court decision directly and break it into Facts, Issue, Holding, and Reasoning in 350 words.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Reading Primary Texts & Case Briefs',
        objective: 'Learn to extract exact legal rules and factual holdings directly from opinions.',
        studyTip: 'Separate what the court actually held ("the rule") from passing examples ("dicta")—confusing the two weakens every argument.',
        tasks: [
          {
            id: 'law-w1-1',
            title: 'Brief one short public Supreme Court or appellate decision using IRAC',
            description: 'Distill facts, procedural posture, issue, rule, and reasoning.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Statutory Text & Ambiguity Traps',
        objective: 'See how a single undefined word ("reasonable", "public") creates real policy disputes.',
        studyTip: 'Check the statute’s "Definitions" section first—terms in laws often carry very specific legal meanings.',
        tasks: [
          {
            id: 'law-w2-1',
            title: 'Read a municipal ordinance or school policy and spot 3 ambiguous phrases',
            description: 'Draft clearer alternative wording for each.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Steel-Manning Counterarguments',
        objective: 'Strengthen your own policy memo by answering the smartest opposing objection.',
        studyTip: 'State the strongest argument against your own proposal better than your opponent could before rebutting it.',
        tasks: [
          {
            id: 'law-w3-1',
            title: 'Write a 300-word counterargument and measured response on a tech or civic issue',
            description: 'Focus on evidence and incentives, not slogans.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Structured Civic Policy Memo',
        objective: 'Deliver a crisp decision-maker memo with options, trade-offs, and citations.',
        studyTip: 'Put your executive recommendation at the top of page one—busy lawmakers read conclusions first.',
        tasks: [
          {
            id: 'law-w4-1',
            title: 'Compile a 2-page policy brief comparing 3 realistic options',
            description: 'Evaluate administrative cost, fairness, and implementation steps.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
  {
    id: 'psychology-behavioral',
    title: 'Psychology & Behavioral Research',
    sectionLabel: 'Section XX · Mind & Behavior',
    byline: 'Curated Sample Career Dossier',
    imageCaption: 'Plate XX — Overlapping cognition spheres, waveform traces, and empirical observation grids.',
    svgMotif: 'psychology',
    summary:
      'Investigate how memory, attention, emotion, and social context shape human choices through ethical experiments.',
    overview:
      'Psychologists and behavioral researchers study why people remember, procrastinate, cooperate, learn, and feel as they do—bridging neuroscience, statistical experiment design, clinical counseling foundations, and human-centered product research.',
    typicalAreas: [
      'Cognitive & attention experiments',
      'Behavioral economics & habit-formation design',
      'Qualitative interviewing & survey validity',
      'Clinical, school, and community mental-health foundations',
    ],
    relevantInterests: ['Psychology', 'Research', 'Medicine', 'Design'],
    relevantHobbies: ['Reading', 'Teaching', 'Volunteering', 'Writing'],
    relevantSubjects: ['Psychology', 'Statistics', 'Biology & Chemistry', 'English & Communication'],
    relevantWorkPreferences: ['People', 'Research', 'Data'],
    starterSkills: ['Analytical Thinking', 'Interviewing & Reporting', 'Clear Writing & Communication', 'Spreadsheet & Data Literacy'],
    skillsToExploreNext: [
      'Designing unbiased survey questions',
      'Controlled variables & ethical informed consent',
      'Reading p-values, effect sizes & replication limits',
      'Synthesizing qualitative observation notes',
    ],
    toolsAndTech: ['JASP / Python / R', 'Survey Forms', 'Literature Matrices', 'APA Citations', 'Observation Logs'],
    learningRequirements:
      'Deep empathy paired with methodological skepticism—knowing how small sample sizes or leading wording skew results.',
    beginnerProjects: [
      {
        title: 'Study-Habit Attention Experiment',
        description: 'Track your own focus duration across quiet vs. phone-nearby study blocks over 10 sessions and analyze the pattern.',
      },
      {
        title: 'Survey Bias Critique Sheet',
        description: 'Rewrite 6 leading questionnaire items into balanced, neutral behavioral prompts.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Asking Unbiased Behavioral Questions',
        objective: 'Spot leading wording, recall bias, and confounding variables in studies.',
        studyTip: 'Pilot every survey question on two friends and ask what they thought it meant—hidden misunderstandings show up instantly.',
        tasks: [
          {
            id: 'psy-w1-1',
            title: 'Audit an existing questionnaire and fix double-barreled or leading questions',
            description: 'Keep one clear concept per question.',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Reading Empirical Psychology Papers',
        objective: 'Move past headlines to inspect sample size, control group, and actual effect size.',
        studyTip: 'Read the Methods section before trusting the Discussion—how participants were recruited tells half the story.',
        tasks: [
          {
            id: 'psy-w2-1',
            title: 'Summarize two open-access behavioral studies comparing methods and limits',
            description: 'Note sample demographics and real-world effect size.',
            estimatedMinutes: 150,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Habit Loops & Choice Architecture',
        objective: 'Explore how cues, friction, and environment shape daily routines.',
        studyTip: 'Test changing one physical cue on your desk for 5 days and log what actually happens—self-observation builds intuition.',
        tasks: [
          {
            id: 'psy-w3-1',
            title: 'Design a gentle 5-day study-environment observation log',
            description: 'Record triggers, focus minutes, and distractions without judgment.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Research Synthesis Brief',
        objective: 'Communicate psychological findings ethically without clinical overclaiming.',
        studyTip: 'Distinguish correlation clearly from causation in every chart title and summary sentence.',
        tasks: [
          {
            id: 'psy-w4-1',
            title: 'Write a clear 600-word synthesis pairing literature notes with your log',
            description: 'Cite studies accurately and highlight open questions.',
            estimatedMinutes: 120,
          },
        ],
      },
    ],
  },
  {
    id: 'education-learning-design',
    title: 'Education & Learning Design',
    sectionLabel: 'Section XXI · Pedagogy & Craft',
    byline: 'Curated Sample Career Dossier',
    imageCaption: 'Plate XXI — Open teaching folio, architectural compass of inquiry, and stepped curriculum.',
    svgMotif: 'education',
    summary:
      'Design courses, interactive explanations, and supportive classrooms that help curious minds master complex ideas.',
    overview:
      'Educators and learning experience designers combine subject mastery, cognitive psychology, empathy, and creative media to turn intimidating concepts into "aha!" moments. From K-12 teaching and university labs to interactive online curricula, this path shapes how knowledge passes between generations.',
    typicalAreas: [
      'Curriculum scaffolding & backwards lesson design',
      'Formative quizzes & constructive feedback loops',
      'Interactive visualizations & explainable analogies',
      'Accessible & inclusive classroom facilitation',
    ],
    relevantInterests: ['Education', 'Psychology', 'Design', 'Media'],
    relevantHobbies: ['Teaching', 'Writing', 'Volunteering', 'Drawing'],
    relevantSubjects: ['English & Communication', 'Psychology', 'History & Civics', 'Mathematics'],
    relevantWorkPreferences: ['People', 'Creativity', 'Research'],
    starterSkills: ['Public Speaking', 'Clear Writing & Communication', 'Creative Storytelling', 'Design Tools (Figma)'],
    skillsToExploreNext: [
      'Backwards design (outcomes -> checks -> activities)',
      'Managing cognitive load & worked examples',
      'Writing formative low-stakes practice checks',
      'Facilitating equitable peer discussion',
    ],
    toolsAndTech: ['Lesson Blueprints', 'Interactive Slides / Web Demos', 'Rubric Grids', 'Accessibility Checklists'],
    learningRequirements:
      'Patience listening to how beginners misunderstand an idea, structured empathy, and willingness to iterate explanations.',
    beginnerProjects: [
      {
        title: '15-Minute Micro-Lesson Pack',
        description: 'Pick one tricky topic you love, design a 1-page visual handout, a 3-question check, and teach it to a friend.',
      },
      {
        title: 'Worked-Example Study Guide',
        description: 'Create an annotated step-by-step guide highlighting the two most common beginner pitfalls and how to spot them.',
      },
    ],
    weeklyBlueprint: [
      {
        weekNumber: 1,
        headline: 'Backwards Design & Beginner Mental Models',
        objective: 'Start by naming what a learner should be able to DO, then work backwards.',
        studyTip: 'Ask a friend who does not know the topic to read your first paragraph—whatever confuses them is your best lesson clue.',
        tasks: [
          {
            id: 'edu-w1-1',
            title: 'Write 3 concrete learning outcomes for a 20-minute beginner workshop',
            description: 'Use action verbs ("explain", "sketch", "debug") rather than vague "understand".',
            estimatedMinutes: 90,
          },
        ],
      },
      {
        weekNumber: 2,
        headline: 'Worked Examples & Scaffolding',
        objective: 'Break steep climbs into confident micro-steps with faded hints.',
        studyTip: 'Show one complete worked example side-by-side with a "your turn" problem—pairing examples cuts overwhelm sharply.',
        tasks: [
          {
            id: 'edu-w2-1',
            title: 'Create a two-column worked-example handout for one concept',
            description: 'Annotate why each step works in plain margin notes.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 3,
        headline: 'Low-Stakes Feedback & Misconception Checks',
        objective: 'Write short diagnostic questions where wrong options reveal specific confusions.',
        studyTip: 'Good multiple-choice distractors aren’t silly—they represent real common mistakes so you know how to help.',
        tasks: [
          {
            id: 'edu-w3-1',
            title: 'Write 5 short diagnostic check questions with tailored feedback per option',
            description: 'Focus on encouragement and clarifying the underlying model.',
            estimatedMinutes: 120,
          },
        ],
      },
      {
        weekNumber: 4,
        headline: 'Teach, Observe & Revise',
        objective: 'Deliver your micro-lesson live to 1–3 peers and refine one bottleneck.',
        studyTip: 'Notice the exact minute your learners look puzzled—cutting one jargon word often unlocks the whole room.',
        tasks: [
          {
            id: 'edu-w4-1',
            title: 'Run a 15-minute live pilot session and publish your revised lesson packet',
            description: 'Write a 200-word reflection on what changed after teaching.',
            estimatedMinutes: 150,
          },
        ],
      },
    ],
  },
];

/**
 * Transparent, deterministic matching engine.
 * Never fabricates matching percentages or external market data.
 * Explains recommendations strictly from actual student survey inputs.
 */
export function computeRecommendations(survey: CareerSurvey | null): CareerRecommendation[] {
  if (!survey) {
    return CAREER_PATHS.map((career) => ({
      career,
      matchScore: 0,
      matchedInterests: [],
      matchedHobbies: [],
      matchedSubjects: [],
      matchedSkills: [],
      matchedWorkPreferences: [],
      dreamCareerMatch: false,
      reasons: ['Sample editorial overview — complete the 7-step survey to personalize why each path fits you.'],
    }));
  }

  const dreamLower = (survey.dreamCareer || '').toLowerCase().trim();

  const scored = CAREER_PATHS.map((career) => {
    const matchedInterests = career.relevantInterests.filter((i) => survey.interests.includes(i));
    const matchedHobbies = career.relevantHobbies.filter((h) => survey.hobbies.includes(h));
    const matchedSubjects = career.relevantSubjects.filter((s) => survey.subjects.includes(s));
    const matchedSkills = career.starterSkills.filter((sk) => survey.skills.includes(sk));
    const matchedWorkPreferences = career.relevantWorkPreferences.filter((w) =>
      survey.workPreferences.includes(w)
    );

    const titleTokens = career.title.toLowerCase().split(/[\s/&]+/);
    const dreamCareerMatch =
      dreamLower.length > 2 &&
      dreamLower !== 'still exploring' &&
      (career.title.toLowerCase().includes(dreamLower) ||
        titleTokens.some((tok) => tok.length > 2 && dreamLower.includes(tok)));

    const matchScore =
      matchedInterests.length * 3 +
      matchedWorkPreferences.length * 2 +
      matchedSubjects.length * 2 +
      matchedHobbies.length * 1.5 +
      matchedSkills.length * 1.5 +
      (dreamCareerMatch ? 5 : 0);

    const reasons: string[] = [];
    if (dreamCareerMatch) {
      reasons.push(`Directly aligns with your stated dream career direction ("${survey.dreamCareer}").`);
    }
    if (matchedInterests.length > 0) {
      reasons.push(`Connects to your selected interests in ${matchedInterests.join(' and ')}.`);
    }
    if (matchedHobbies.length > 0 || matchedSubjects.length > 0) {
      const combined = [...matchedHobbies, ...matchedSubjects].slice(0, 3);
      reasons.push(`Builds naturally on your enjoyment of ${combined.join(', ')}.`);
    }
    if (matchedWorkPreferences.length > 0) {
      reasons.push(`Matches how you prefer to work (${matchedWorkPreferences.join(', ')}).`);
    }
    if (matchedSkills.length > 0) {
      reasons.push(`Leverages starter skills you already checked (${matchedSkills.join(', ')}).`);
    }
    if (reasons.length === 0) {
      reasons.push(
        `Offers a fresh interdisciplinary lens alongside your background in ${
          survey.interests[0] || survey.subjects[0] || 'creative exploration'
        }.`
      );
    }

    return {
      career,
      matchScore,
      matchedInterests,
      matchedHobbies,
      matchedSubjects,
      matchedSkills,
      matchedWorkPreferences,
      dreamCareerMatch,
      reasons,
    };
  });

  return scored.sort((a, b) => b.matchScore - a.matchScore);
}

export function buildPersonalizedEditorialHeadline(survey: CareerSurvey | null): string {
  if (!survey || survey.interests.length === 0) {
    return 'YOUR CURIOSITY OPENS MULTIPLE EDUCATIONAL DISCOVERY PATHS.';
  }
  const topInterests = survey.interests.slice(0, 2).map((item) => item.toUpperCase());
  if (topInterests.length === 1) {
    return `YOUR INTEREST IN ${topInterests[0]} OPENS NEW DISCOVERY PATHS.`;
  }
  return `YOUR INTEREST IN ${topInterests[0]} AND ${topInterests[1]} OPENS MULTIPLE EXPLORATION PATHS.`;
}

export function computeSkillGap(
  survey: CareerSurvey | null,
  focusCareer: CareerPath
): { existing: string[]; exploreNext: string[] } {
  const userSkills = survey?.skills ?? [];
  const existing = Array.from(
    new Set([
      ...userSkills,
      ...focusCareer.starterSkills.filter((s) => userSkills.includes(s)),
    ])
  );
  const missingStarter = focusCareer.starterSkills.filter((s) => !userSkills.includes(s));
  const exploreNext = Array.from(new Set([...missingStarter, ...focusCareer.skillsToExploreNext]));
  return { existing, exploreNext };
}

export function scaleWeeklyHours(career: CareerPath, userWeeklyHours: number): CareerWeekTemplate[] {
  const targetHours = Math.max(2, Math.min(25, userWeeklyHours || 6));
  return career.weeklyBlueprint.map((week) => {
    const rawMinutes = week.tasks.reduce((sum, t) => sum + t.estimatedMinutes, 0);
    const scale = rawMinutes > 0 ? (targetHours * 60) / rawMinutes : 1;
    return {
      ...week,
      tasks: week.tasks.map((task) => ({
        ...task,
        estimatedMinutes: Math.max(30, Math.round((task.estimatedMinutes * scale) / 15) * 15),
      })),
    };
  });
}

export function buildPersonalizedRoadmapWeeks(
  career: CareerPath,
  userWeeklyHours: number,
  roadmap?: Pick<RoadmapRecord, 'customTasks' | 'removedTaskIds'> | null
): CareerWeekTemplate[] {
  const baseWeeks = scaleWeeklyHours(career, userWeeklyHours);
  const removedSet = new Set(roadmap?.removedTaskIds ?? []);
  const customList: CustomRoadmapTask[] = roadmap?.customTasks ?? [];

  const templateTaskIds = new Set(
    baseWeeks.flatMap((w) => w.tasks.map((t) => t.id))
  );
  const customOverridesById = new Map<string, CustomRoadmapTask>();
  const addedTasksByWeek = new Map<number, CustomRoadmapTask[]>();

  for (const item of customList) {
    if (templateTaskIds.has(item.id)) {
      customOverridesById.set(item.id, item);
    } else {
      const bucket = addedTasksByWeek.get(item.weekNumber) ?? [];
      bucket.push(item);
      addedTasksByWeek.set(item.weekNumber, bucket);
    }
  }

  return baseWeeks.map((week) => {
    const mergedTasks = week.tasks
      .filter((t) => !removedSet.has(t.id))
      .map((t) => {
        const override = customOverridesById.get(t.id);
        if (!override) return t;
        return {
          ...t,
          title: override.title,
          description: override.description,
          estimatedMinutes: override.estimatedMinutes,
          isEdited: true,
        };
      });

    const addedForWeek = (addedTasksByWeek.get(week.weekNumber) ?? []).map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      estimatedMinutes: item.estimatedMinutes,
      isCustom: true,
    }));

    return {
      ...week,
      tasks: [...mergedTasks, ...addedForWeek],
    };
  });
}

export function countCompletedRoadmapTasks(
  weeks: CareerWeekTemplate[],
  completedTaskIds: string[]
): { completedCount: number; totalTasks: number } {
  const validIds = new Set(weeks.flatMap((w) => w.tasks.map((t) => t.id)));
  const totalTasks = weeks.reduce((sum, w) => sum + w.tasks.length, 0);
  const completedCount = completedTaskIds.filter((id) => validIds.has(id)).length;
  return { completedCount, totalTasks };
}
