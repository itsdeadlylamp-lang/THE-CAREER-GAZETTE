from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.db.models import CareerPath, CareerSource

SEED_CAREERS = [
    {
        "id": "frontend-development",
        "title": "Frontend Development",
        "section_label": "Section I · Interactive Web Craft",
        "byline": "Verified Career Dossier",
        "summary": "Bridge visual craft and engineering by building the interactive websites and web applications people touch every day.",
        "description": "Frontend developers translate ideas, editorial layouts, and product workflows into accessible, fast, responsive software inside the browser.",
        "starter_skills": ["HTML & CSS", "JavaScript or TypeScript", "Responsive Layout", "DOM Debugging"],
        "required_skills": ["Semantic HTML & ARIA", "React or Modern Component State", "TypeScript", "API Integration & Async Error Handling", "Web Accessibility & Responsive Design"],
        "interests": ["Coding", "Design"],
        "relevant_hobbies": ["Drawing", "Building things", "Photography"],
        "relevant_subjects": ["Computer Science", "Art & Design"],
        "relevant_work_preferences": ["Technology", "Creativity"],
        "tools": ["VS Code", "TypeScript", "React", "Tailwind CSS", "Browser DevTools", "Git"],
        "typical_responsibilities": [
            "Design and implement accessible user interfaces from product specs",
            "Connect client interfaces to REST APIs with loading and error states",
            "Optimize page responsiveness across desktop, tablet, and mobile viewports",
        ],
        "educational_pathways": "Self-guided projects paired with structured web standards documentation, computer science or interactive media coursework, and portfolio builds.",
        "learning_resources": [
            {"title": "MDN Web Docs — Learn Web Development", "url": "https://developer.mozilla.org/en-US/docs/Learn"},
            {"title": "Web.dev — Accessible & Responsive UI Guides", "url": "https://web.dev/learn"},
        ],
        "beginner_projects": [
            {"title": "Personal Editorial Portfolio", "description": "Build a multi-section personal site using semantic HTML and responsive CSS grids."},
            {"title": "Interactive Reading Tracker", "description": "Create a stateful list app with search, filters, and form validation."},
        ],
        "onet_soc_code": "15-1254.00",
        "esco_uri": "http://data.europa.eu/esco/occupation/c40a2919-48a9-40ea-b506-1f34f693496d",
        "sources": [
            {
                "source_name": "O*NET OnLine — Web Developers (15-1254.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-1254.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
            {
                "source_name": "U.S. Bureau of Labor Statistics — Web Developers and Digital Designers",
                "source_url": "https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm",
                "publication_date": "2024-08-29",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "ai-machine-learning",
        "title": "Artificial Intelligence & Machine Learning",
        "section_label": "Section II · Intelligent Systems",
        "byline": "Verified Career Dossier",
        "summary": "Build systems that recognize patterns, summarize language, and assist humans with complex decisions.",
        "description": "AI and machine learning practitioners design data pipelines, evaluate model behavior, and integrate language or vision models safely into real applications.",
        "starter_skills": ["Python", "Analytical Thinking", "Probability & Statistics", "Data Cleaning"],
        "required_skills": ["Linear Algebra & Calculus Foundations", "Model Evaluation & Error Analysis", "Prompt & Tool-Use Engineering", "PyTorch or scikit-learn", "AI Safety & Hallucination Testing"],
        "interests": ["AI", "Coding", "Data", "Research"],
        "relevant_hobbies": ["Problem-solving", "Building things", "Reading"],
        "relevant_subjects": ["Computer Science", "Mathematics", "Statistics"],
        "relevant_work_preferences": ["Technology", "Data", "Research"],
        "tools": ["Python", "Jupyter Notebooks", "scikit-learn", "PyTorch", "OpenAI Responses API", "Git"],
        "typical_responsibilities": [
            "Prepare and validate training or evaluation datasets",
            "Design reproducible experiments and measure model accuracy",
            "Integrate AI APIs with strict schema validation and safety guardrails",
        ],
        "educational_pathways": "Strong Python + statistics foundations, followed by applied ML notebooks, computer science or data science degrees, and reproducible evaluation projects.",
        "learning_resources": [
            {"title": "O*NET — Data Scientists & AI Roles", "url": "https://www.onetonline.org/link/summary/15-2051.00"},
            {"title": "OpenAI API Documentation", "url": "https://platform.openai.com/docs"},
        ],
        "beginner_projects": [
            {"title": "Study-Note Quizzer with Structured JSON", "description": "Use an API to extract structured review questions from your class notes with schema checks."},
            {"title": "Movie Review Classifier Notebook", "description": "Train and evaluate a simple text classification baseline in scikit-learn."},
        ],
        "onet_soc_code": "15-2051.00",
        "esco_uri": "http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-ada2-12e12e0e7d6e",
        "sources": [
            {
                "source_name": "O*NET OnLine — Data Scientists (15-2051.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-2051.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
            {
                "source_name": "NIST AI Risk Management Framework",
                "source_url": "https://www.nist.gov/itl/ai-risk-management-framework",
                "publication_date": "2023-01-26",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "data-science",
        "title": "Data Science & Analytics",
        "section_label": "Section III · Empirical Inquiry",
        "byline": "Verified Career Dossier",
        "summary": "Turn raw tables, logs, and measurements into clear evidence and honest visual stories.",
        "description": "Data scientists combine SQL querying, exploratory statistics, and visualization to test hypotheses and surface patterns without overstating what data proves.",
        "starter_skills": ["Spreadsheet & Data Literacy", "SQL & Databases", "Python", "Analytical Thinking"],
        "required_skills": ["SQL Joins & Window Queries", "Exploratory Data Analysis", "Statistical Hypothesis Testing", "Clear Data Storytelling", "Data Quality Auditing"],
        "interests": ["Data", "Research", "Business"],
        "relevant_hobbies": ["Problem-solving", "Reading", "Writing"],
        "relevant_subjects": ["Mathematics", "Statistics", "Computer Science", "Business Studies"],
        "relevant_work_preferences": ["Data", "Research", "Independent"],
        "tools": ["SQL", "PostgreSQL", "Python (pandas)", "Jupyter", "Matplotlib"],
        "typical_responsibilities": [
            "Audit messy datasets for missing values, duplicates, and sampling bias",
            "Write SQL queries and statistical summaries to answer product questions",
            "Communicate findings clearly through reproducible charts and memos",
        ],
        "educational_pathways": "Statistics, mathematics, or computer science fundamentals combined with public civic-data exploration projects.",
        "learning_resources": [
            {"title": "U.S. BLS — Data Scientists Occupational Outlook", "url": "https://www.bls.gov/ooh/math/data-scientists.htm"},
        ],
        "beginner_projects": [
            {"title": "Campus Transit Exploration", "description": "Inspect public transit CSVs for delays, medians, and distribution shifts."},
            {"title": "SQL Detective Query Collection", "description": "Write 10 multi-table SQL queries answering clear analytical questions."},
        ],
        "onet_soc_code": "15-2051.00",
        "sources": [
            {
                "source_name": "U.S. Bureau of Labor Statistics — Data Scientists",
                "source_url": "https://www.bls.gov/ooh/math/data-scientists.htm",
                "publication_date": "2024-08-29",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "cybersecurity",
        "title": "Cybersecurity",
        "section_label": "Section IV · Digital Defense",
        "byline": "Verified Career Dossier",
        "summary": "Protect software, networks, and people by finding weaknesses ethically and designing safer systems.",
        "description": "Cybersecurity analysts and security engineers inspect authentication boundaries, network traffic, and software vulnerabilities to keep systems trustworthy.",
        "starter_skills": ["Logical Debugging", "Clear Writing & Communication", "Networking Basics", "Linux Terminal"],
        "required_skills": ["HTTP & TLS Fundamentals", "Authentication & Access Control", "OWASP Top 10 Threat Modeling", "Log Analysis & Incident Triage", "Secure Coding Practices"],
        "interests": ["Cybersecurity", "Engineering", "Coding"],
        "relevant_hobbies": ["Problem-solving", "Building things", "Reading"],
        "relevant_subjects": ["Computer Science", "Mathematics"],
        "relevant_work_preferences": ["Technology", "Research", "Independent"],
        "tools": ["Linux CLI", "curl", "Wireshark", "OWASP ZAP", "Python", "Git"],
        "typical_responsibilities": [
            "Review application designs for authentication and data-exposure risks",
            "Monitor logs and investigate anomalous traffic or failed access checks",
            "Document remediation checklists for engineering teams",
        ],
        "educational_pathways": "Computer networking and operating systems basics, ethical sandbox labs, and OWASP security documentation.",
        "learning_resources": [
            {"title": "OWASP Top 10 Web Application Security Risks", "url": "https://owasp.org/www-project-top-ten/"},
            {"title": "U.S. BLS — Information Security Analysts", "url": "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"},
        ],
        "beginner_projects": [
            {"title": "HTTP Header & Auth Inspector Lab", "description": "Inspect security headers, cookies, and status codes on a local test server."},
            {"title": "Student App Threat Model Brief", "description": "Write a 1-page threat model identifying trust boundaries and mitigations."},
        ],
        "onet_soc_code": "15-1212.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Information Security Analysts (15-1212.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-1212.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
            {
                "source_name": "U.S. BLS — Information Security Analysts",
                "source_url": "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
                "publication_date": "2024-08-29",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "ui-ux-design",
        "title": "UI/UX Design",
        "section_label": "Section V · Human-Centered Craft",
        "byline": "Verified Career Dossier",
        "summary": "Shape intuitive, legible, and respectful digital products by studying how real people think and navigate.",
        "description": "UI/UX designers research user frustrations, map clear workflows, build typographic and component systems, and validate prototypes through usability testing.",
        "starter_skills": ["Design Tools (Figma)", "Clear Writing & Communication", "Creative Storytelling", "HTML & CSS"],
        "required_skills": ["Information Architecture", "Design Systems & Spacing", "Interactive Prototyping", "Usability Testing & Synthesis", "WCAG Accessibility Contrast"],
        "interests": ["Design", "Business", "Research"],
        "relevant_hobbies": ["Drawing", "Photography", "Writing"],
        "relevant_subjects": ["Art & Design", "Psychology", "English & Communication"],
        "relevant_work_preferences": ["Creativity", "People", "Research"],
        "tools": ["Figma", "Pen & Paper Wireframes", "Contrast Checkers", "HTML/CSS"],
        "typical_responsibilities": [
            "Conduct user interviews and map task flows",
            "Create wireframes, design systems, and clickable prototypes",
            "Run usability sessions and refine confusing interactions",
        ],
        "educational_pathways": "Human-computer interaction, visual design principles, and iterative case studies built around real user feedback.",
        "learning_resources": [
            {"title": "W3C WAI — Accessibility Fundamentals", "url": "https://www.w3.org/WAI/fundamentals/accessibility-intro/"},
        ],
        "beginner_projects": [
            {"title": "Editorial Typographic Style Guide", "description": "Design a complete type scale, palette, and component sheet in Figma."},
            {"title": "5-Minute Usability Test Journal", "description": "Test a 4-screen prototype with two peers and document one major revision."},
        ],
        "onet_soc_code": "15-1255.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Web and Digital Interface Designers (15-1255.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-1255.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "cloud-computing",
        "title": "Cloud Computing",
        "section_label": "Section VI · Resilient Infrastructure",
        "byline": "Verified Career Dossier",
        "summary": "Architect the servers, containers, and global networks that keep modern software reliable.",
        "description": "Cloud engineers automate infrastructure, containerize services, manage database backups, and design fault-tolerant deployments.",
        "starter_skills": ["Logical Debugging", "Linux & CLI", "Python", "Networking Basics"],
        "required_skills": ["Containers & Docker", "CI/CD Pipelines", "Cloud Networking & IAM", "Infrastructure as Code", "Observability & Cost Governance"],
        "interests": ["Engineering", "Coding", "Cybersecurity"],
        "relevant_hobbies": ["Building things", "Problem-solving"],
        "relevant_subjects": ["Computer Science", "Physics", "Mathematics"],
        "relevant_work_preferences": ["Technology", "Independent"],
        "tools": ["Docker", "Linux", "GitHub Actions", "PostgreSQL", "Terraform"],
        "typical_responsibilities": [
            "Package web applications cleanly in reproducible containers",
            "Configure automated build, test, and deployment pipelines",
            "Manage least-privilege access policies and service health checks",
        ],
        "educational_pathways": "Linux and networking fundamentals, containerization exercises, and hands-on deployment of small full-stack services.",
        "learning_resources": [
            {"title": "Docker Official Getting Started Guide", "url": "https://docs.docker.com/get-started/"},
        ],
        "beginner_projects": [
            {"title": "Containerized API Microservice", "description": "Write a multi-stage Dockerfile for a FastAPI health service."},
            {"title": "Automated Lint & Test CI Pipeline", "description": "Configure GitHub Actions to validate code on every push."},
        ],
        "onet_soc_code": "15-1244.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Network and Computer Systems Administrators (15-1244.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-1244.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "backend-engineering",
        "title": "Backend & API Engineering",
        "section_label": "Section VII · Core Systems & Data",
        "byline": "Verified Career Dossier",
        "summary": "Design the APIs, relational databases, authentication checks, and business logic powering modern apps.",
        "description": "Backend engineers build reliable servers, schema migrations, authorization boundaries, and fast database queries behind every product.",
        "starter_skills": ["Python", "SQL & Databases", "Logical Debugging", "JavaScript or TypeScript"],
        "required_skills": ["REST API Design & Validation", "PostgreSQL Schema & Indexing", "Authentication & Ownership Guards", "Automated API Testing", "Async Jobs & Error Handling"],
        "interests": ["Coding", "Engineering", "Data"],
        "relevant_hobbies": ["Building things", "Problem-solving"],
        "relevant_subjects": ["Computer Science", "Mathematics"],
        "relevant_work_preferences": ["Technology", "Data", "Independent"],
        "tools": ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "pytest"],
        "typical_responsibilities": [
            "Model normalized relational database schemas and migrations",
            "Enforce authentication, validation, and rate limits on every route",
            "Write automated integration tests for core workflows",
        ],
        "educational_pathways": "Programming fundamentals, relational database modeling, HTTP semantics, and tested API services.",
        "learning_resources": [
            {"title": "FastAPI Official Documentation", "url": "https://fastapi.tiangolo.com/"},
            {"title": "PostgreSQL Documentation", "url": "https://www.postgresql.org/docs/"},
        ],
        "beginner_projects": [
            {"title": "Reading Club REST API", "description": "Build an authenticated FastAPI + PostgreSQL service with Pydantic validation."},
            {"title": "Normalized SQL Schema Lab", "description": "Design foreign keys, indexes, and Alembic migrations for student records."},
        ],
        "onet_soc_code": "15-1252.00",
        "sources": [
            {
                "source_name": "U.S. BLS — Software Developers",
                "source_url": "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
                "publication_date": "2024-08-29",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "mobile-development",
        "title": "Mobile App Development",
        "section_label": "Section VIII · Pocket Computing",
        "byline": "Verified Career Dossier",
        "summary": "Build fast, touch-friendly applications designed for phones and tablets in everyday motion.",
        "description": "Mobile engineers combine responsive touch UX, offline persistence, and platform APIs to deliver responsive pocket tools.",
        "starter_skills": ["JavaScript or TypeScript", "HTML & CSS", "UI Layout", "Logical Debugging"],
        "required_skills": ["Touch Navigation & Gestures", "Local Storage & Sync", "REST API Consumption", "Device Performance Profiling"],
        "interests": ["Coding", "Design"],
        "relevant_hobbies": ["Building things", "Gaming", "Drawing"],
        "relevant_subjects": ["Computer Science", "Art & Design"],
        "relevant_work_preferences": ["Technology", "Creativity"],
        "tools": ["React Native", "Swift / Kotlin", "TypeScript", "Mobile Simulators"],
        "typical_responsibilities": [
            "Build responsive mobile screens with accessible 44px+ touch targets",
            "Handle offline persistence and intermittent network retries",
        ],
        "educational_pathways": "Component UI skills paired with mobile navigation patterns and small published utility apps.",
        "learning_resources": [
            {"title": "Android Developers — Guide to App Architecture", "url": "https://developer.android.com/topic/architecture"},
        ],
        "beginner_projects": [
            {"title": "Pocket Study Timer", "description": "Build a 3-screen mobile timer with saved session logs."},
        ],
        "onet_soc_code": "15-1252.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Software Developers (15-1252.00)",
                "source_url": "https://www.onetonline.org/link/summary/15-1252.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "game-design",
        "title": "Game Design & Interactive Media",
        "section_label": "Section IX · Playable Worlds",
        "byline": "Verified Career Dossier",
        "summary": "Combine code, physics, storytelling, and playtesting to craft interactive worlds and systems.",
        "description": "Game developers design mechanics, real-time loops, collision systems, and narrative pacing tuned through repeated playtests.",
        "starter_skills": ["Logical Debugging", "Creative Storytelling", "JavaScript or TypeScript", "Mathematics"],
        "required_skills": ["Game Loop & State Machines", "2D/3D Math & Collisions", "Level Pacing & Playtesting", "Asset & Audio Integration"],
        "interests": ["Gaming", "Coding", "Design"],
        "relevant_hobbies": ["Gaming", "Drawing", "Writing", "Building things"],
        "relevant_subjects": ["Computer Science", "Physics", "Art & Design", "Mathematics"],
        "relevant_work_preferences": ["Creativity", "Technology"],
        "tools": ["Godot", "Unity", "HTML5 Canvas", "TypeScript"],
        "typical_responsibilities": [
            "Prototype core player movement and collision mechanics",
            "Run structured playtests and refine difficulty curves",
        ],
        "educational_pathways": "Small scoped 1-screen prototypes, game jams, and physics/linear algebra basics.",
        "learning_resources": [
            {"title": "Godot Engine Official Documentation", "url": "https://docs.godotengine.org/"},
        ],
        "beginner_projects": [
            {"title": "One-Screen Arcade Toy", "description": "Ship a complete 60-second playable loop with restart and sound cues."},
        ],
        "onet_soc_code": "15-1255.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Video Game Designers (15-1255.01)",
                "source_url": "https://www.onetonline.org/link/summary/15-1255.01",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "product-management",
        "title": "Product Management",
        "section_label": "Section X · Strategy & Direction",
        "byline": "Verified Career Dossier",
        "summary": "Connect user needs, engineering trade-offs, and clear writing to decide what a team should build next.",
        "description": "Product managers interview users, write clear specifications, prioritize scope, and measure whether shipped features genuinely help.",
        "starter_skills": ["Clear Writing & Communication", "Analytical Thinking", "Public Speaking", "Spreadsheet & Data Literacy"],
        "required_skills": ["User Discovery Interviews", "Product Requirements Docs (PRDs)", "Prioritization & Scope Trade-offs", "Success & Guardrail Metrics"],
        "interests": ["Business", "Design", "Research"],
        "relevant_hobbies": ["Writing", "Teaching", "Reading"],
        "relevant_subjects": ["Business Studies", "English & Communication", "Psychology"],
        "relevant_work_preferences": ["People", "Creativity", "Data"],
        "tools": ["Markdown PRDs", "Figma", "SQL / Spreadsheets", "Issue Trackers"],
        "typical_responsibilities": [
            "Synthesize student or customer feedback into clear problem statements",
            "Collaborate with designers and engineers to scope realistic milestones",
        ],
        "educational_pathways": "Interdisciplinary study across business, design, and software basics, plus hands-on club or side-project launches.",
        "learning_resources": [
            {"title": "O*NET — Computer and Information Systems Managers", "url": "https://www.onetonline.org/link/summary/11-3021.00"},
        ],
        "beginner_projects": [
            {"title": "Product Teardown Dispatch", "description": "Analyze a student tool's onboarding flow and propose 3 testable improvements."},
        ],
        "onet_soc_code": "11-3021.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Computer and Information Systems Managers (11-3021.00)",
                "source_url": "https://www.onetonline.org/link/summary/11-3021.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "robotics-embedded",
        "title": "Robotics & Embedded Systems",
        "section_label": "Section XI · Physical Computing",
        "byline": "Verified Career Dossier",
        "summary": "Write real-time code that reads sensors, drives motors, and navigates the physical world.",
        "description": "Robotics and embedded engineers bridge software, electronics, and control math inside microcontrollers and autonomous machines.",
        "starter_skills": ["C++ or Hardware Tinkering", "Python", "Analytical Thinking", "Physics"],
        "required_skills": ["Microcontroller I/O & Timing", "Sensor Filtering", "Feedback Control Loops", "Hardware Debugging"],
        "interests": ["Hardware", "Engineering", "AI", "Coding"],
        "relevant_hobbies": ["Building things", "Problem-solving"],
        "relevant_subjects": ["Physics", "Mathematics", "Computer Science"],
        "relevant_work_preferences": ["Technology", "Independent", "Research"],
        "tools": ["C++ / MicroPython", "Wokwi Simulator", "Arduino / ESP32", "ROS 2"],
        "typical_responsibilities": [
            "Read noisy sensor inputs and actuate motors safely within timing budgets",
            "Simulate control algorithms before testing on physical hardware",
        ],
        "educational_pathways": "Physics, calculus, C/C++, and circuit simulation labs leading into robotics clubs or electrical/computer engineering.",
        "learning_resources": [
            {"title": "U.S. BLS — Robotics / Mechanical & Electronics Engineering", "url": "https://www.bls.gov/ooh/architecture-and-engineering/electrical-and-electronics-engineers.htm"},
        ],
        "beginner_projects": [
            {"title": "Simulated Servo Controller", "description": "Build a simulated sensor-to-actuator loop in Wokwi or Python."},
        ],
        "onet_soc_code": "17-2199.08",
        "sources": [
            {
                "source_name": "O*NET OnLine — Robotics Engineers (17-2199.08)",
                "source_url": "https://www.onetonline.org/link/summary/17-2199.08",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "devops-sre",
        "title": "DevOps & Site Reliability",
        "section_label": "Section XII · Automation & Uptime",
        "byline": "Verified Career Dossier",
        "summary": "Keep software healthy in production with automated tests, clear monitoring, and calm incident habits.",
        "description": "Site reliability and DevOps engineers automate repetitive release steps, build health probes, and lead blameless postmortems.",
        "starter_skills": ["Logical Debugging", "Python", "Clear Writing & Communication", "CLI Basics"],
        "required_skills": ["CI/CD Automation", "Health Monitoring & Structured Logs", "Linux Diagnostics", "Blameless Postmortems"],
        "interests": ["Engineering", "Cloud", "Cybersecurity", "Coding"],
        "relevant_hobbies": ["Building things", "Problem-solving"],
        "relevant_subjects": ["Computer Science", "Mathematics"],
        "relevant_work_preferences": ["Technology", "Independent"],
        "tools": ["Bash", "GitHub Actions", "Docker", "Prometheus / Logs", "Python"],
        "typical_responsibilities": [
            "Write automated deployment checks that catch regressions early",
            "Instrument endpoints with latency and error telemetry",
        ],
        "educational_pathways": "Scripting, Linux diagnostics, and practicing CI/CD + health-check automation on web projects.",
        "learning_resources": [
            {"title": "Google SRE Book — Free Online Edition", "url": "https://sre.google/sre-book/table-of-contents/"},
        ],
        "beginner_projects": [
            {"title": "Automated Health & Build Checker", "description": "Write a health-check script plus CI workflow verifying a sample API."},
        ],
        "onet_soc_code": "15-1244.00",
        "sources": [
            {
                "source_name": "Google Site Reliability Engineering (Free Online Book)",
                "source_url": "https://sre.google/sre-book/table-of-contents/",
                "publication_date": "2016",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "biomedical-engineering",
        "title": "Biomedical Engineering",
        "section_label": "Section XIII · Medicine & Biohealth",
        "byline": "Verified Career Dossier",
        "summary": "Combine biology, medical physics, and engineering design to create diagnostics, prosthetics, and life-saving instruments.",
        "description": "Biomedical engineers design medical instrumentation, biomaterials, clinical diagnostics, and rehabilitation prosthetics.",
        "starter_skills": ["Lab & Experimental Method", "Analytical Thinking", "Python", "Clear Writing & Communication"],
        "required_skills": ["Physiology & Biosignal Filtering", "Biocompatible Materials", "Medical Device Safety Verification", "Statistical Error Analysis"],
        "interests": ["Medicine", "Engineering", "Research", "Hardware"],
        "relevant_hobbies": ["Building things", "Problem-solving", "Reading", "Volunteering"],
        "relevant_subjects": ["Biology & Chemistry", "Physics", "Mathematics", "Statistics"],
        "relevant_work_preferences": ["Research", "People", "Technology"],
        "tools": ["Python / MATLAB", "CAD Software", "Signal Plotters", "Microcontrollers"],
        "typical_responsibilities": [
            "Filter biological sensor signals cleanly and document clinical test protocols",
            "Design ergonomic, fail-safe medical instruments and assistive braces",
        ],
        "educational_pathways": "Foundations in biology, chemistry, physics, and quantitative instrumentation engineering.",
        "learning_resources": [
            {"title": "U.S. BLS — Bioengineers and Biomedical Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/biomedical-engineers.htm"},
        ],
        "beginner_projects": [
            {"title": "Heartbeat Peak Detector Script", "description": "Smooth noisy pulse waveform readings and estimate heart rate."},
        ],
        "onet_soc_code": "17-2031.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Bioengineers and Biomedical Engineers (17-2031.00)",
                "source_url": "https://www.onetonline.org/link/summary/17-2031.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "architecture-urban-design",
        "title": "Architecture & Urban Design",
        "section_label": "Section XIV · Spatial Craft",
        "byline": "Verified Career Dossier",
        "summary": "Design humane buildings, daylight-filled interiors, and walkable neighborhoods that balance beauty, climate, and structure.",
        "description": "Architects and urban designers unite spatial drawing, structural logic, sustainable daylighting, and civic empathy.",
        "starter_skills": ["CAD & Spatial Drafting", "Clear Writing & Communication", "Design Tools (Figma)", "Analytical Thinking"],
        "required_skills": ["Orthographic Plan & Section Drafting", "Passive Solar & Climate Design", "Accessible Civic Circulation", "Physical & 3D Modeling"],
        "interests": ["Architecture", "Design", "Climate", "Engineering"],
        "relevant_hobbies": ["Drawing", "Photography", "Building things", "Outdoors"],
        "relevant_subjects": ["Art & Design", "Physics", "Mathematics", "Environmental Science"],
        "relevant_work_preferences": ["Creativity", "People", "Research"],
        "tools": ["Trace Paper", "AutoCAD / Rhino", "SketchUp", "Scale Ruler"],
        "typical_responsibilities": [
            "Draft plans, sections, and daylight studies balancing circulation and structure",
            "Design accessible, climate-responsive civic and residential spaces",
        ],
        "educational_pathways": "Architectural studio portfolios paired with spatial geometry, physics, and accredited architecture study.",
        "learning_resources": [
            {"title": "U.S. BLS — Architects Occupational Outlook", "url": "https://www.bls.gov/ooh/architecture-and-engineering/architects.htm"},
        ],
        "beginner_projects": [
            {"title": "Measured Studio Plan", "description": "Measure an existing room to scale and draw two daylight layouts."},
        ],
        "onet_soc_code": "17-1011.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Architects (17-1011.00)",
                "source_url": "https://www.onetonline.org/link/summary/17-1011.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "financial-analysis",
        "title": "Finance & Economic Analysis",
        "section_label": "Section XV · Markets & Stewardship",
        "byline": "Verified Career Dossier",
        "summary": "Analyze cash flows, public budgets, and economic incentives to guide disciplined, evidence-based stewardship.",
        "description": "Financial and economic analysts read primary filings, model cash flows, and stress-test downside scenarios.",
        "starter_skills": ["Financial Modeling", "Spreadsheet & Data Literacy", "Analytical Thinking", "Clear Writing & Communication"],
        "required_skills": ["Statement & Cash-Flow Linking", "Sensitivity & Scenario Analysis", "Macroeconomic Reading", "Concise Investment & Budget Memos"],
        "interests": ["Finance", "Data", "Business", "Research"],
        "relevant_hobbies": ["Problem-solving", "Reading", "Writing"],
        "relevant_subjects": ["Economics", "Mathematics", "Statistics", "Business Studies"],
        "relevant_work_preferences": ["Data", "Research", "Independent"],
        "tools": ["Excel / Google Sheets", "Python (pandas)", "FRED Data", "Public 10-K Filings"],
        "typical_responsibilities": [
            "Evaluate financial statements and model unit economics under stress cases",
            "Summarize budget risks and capital allocation trade-offs in clear memos",
        ],
        "educational_pathways": "Economics, accounting, statistics, and transparent spreadsheet modeling with primary public reports.",
        "learning_resources": [
            {"title": "U.S. BLS — Financial Analysts", "url": "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm"},
        ],
        "beginner_projects": [
            {"title": "City Library Budget Breakdown", "description": "Chart municipal revenue and expense categories from a public budget PDF."},
        ],
        "onet_soc_code": "13-2051.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Financial and Investment Analysts (13-2051.00)",
                "source_url": "https://www.onetonline.org/link/summary/13-2051.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "investigative-journalism",
        "title": "Journalism & Digital Media",
        "section_label": "Section XVI · Reporting & Editorial",
        "byline": "Verified Career Dossier",
        "summary": "Investigate public questions, interview primary voices, verify facts rigorously, and tell compelling stories.",
        "description": "Journalists track primary records, interview eyewitnesses, verify evidence, and publish clear written or multimedia dispatches.",
        "starter_skills": ["Interviewing & Reporting", "Clear Writing & Communication", "Creative Storytelling", "Public Speaking"],
        "required_skills": ["Lede & Nut Graf Structure", "Primary Source Verification", "Active-Listening Interviews", "Tight Copyediting"],
        "interests": ["Media", "Research", "Law", "Design"],
        "relevant_hobbies": ["Writing", "Photography", "Reading", "Volunteering"],
        "relevant_subjects": ["Literature & Journalism", "English & Communication", "History & Civics", "Statistics"],
        "relevant_work_preferences": ["People", "Research", "Creativity"],
        "tools": ["Field Notebooks", "Audio Recorder", "Spreadsheets", "Public Records"],
        "typical_responsibilities": [
            "Conduct on-the-record interviews and verify claims against primary documents",
            "Edit narrative features for accuracy, fairness, and clarity",
        ],
        "educational_pathways": "Student newspapers, audio/video storytelling, and public-records verification practice.",
        "learning_resources": [
            {"title": "U.S. BLS — News Analysts, Reporters, and Journalists", "url": "https://www.bls.gov/ooh/media-and-communication/reporters-correspondents-and-broadcast-news-analysts.htm"},
        ],
        "beginner_projects": [
            {"title": "Neighborhood Feature Dispatch", "description": "Interview three community members and file a 700-word reported article."},
        ],
        "onet_soc_code": "27-3023.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — News Analysts, Reporters, and Journalists (27-3023.00)",
                "source_url": "https://www.onetonline.org/link/summary/27-3023.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "environmental-climate-science",
        "title": "Environmental & Climate Science",
        "section_label": "Section XVII · Earth Systems",
        "byline": "Verified Career Dossier",
        "summary": "Study ecosystems, watersheds, clean-energy transitions, and climate data to steward resilient habitats and cities.",
        "description": "Environmental and climate scientists pair fieldwork with GIS spatial analysis and time-series climate records.",
        "starter_skills": ["Lab & Experimental Method", "Analytical Thinking", "Spreadsheet & Data Literacy", "Python"],
        "required_skills": ["QGIS Spatial Layer Analysis", "Field Sampling Discipline", "Energy & Carbon Lifecycle Audits", "Clear Climate Risk Briefs"],
        "interests": ["Climate", "Research", "Data", "Medicine"],
        "relevant_hobbies": ["Outdoors", "Photography", "Volunteering", "Reading"],
        "relevant_subjects": ["Environmental Science", "Biology & Chemistry", "Physics", "Statistics"],
        "relevant_work_preferences": ["Research", "Data", "People"],
        "tools": ["QGIS", "Python / R", "NOAA / NASA Open Data", "Field Notebooks"],
        "typical_responsibilities": [
            "Analyze environmental monitoring series and spatial watershed layers",
            "Draft community adaptation and clean-energy mitigation assessments",
        ],
        "educational_pathways": "Earth sciences, chemistry, statistics, and open-source GIS mapping of local environmental records.",
        "learning_resources": [
            {"title": "U.S. BLS — Environmental Scientists and Specialists", "url": "https://www.bls.gov/ooh/life-physical-and-social-science/environmental-scientists-and-specialists.htm"},
        ],
        "beginner_projects": [
            {"title": "Urban Tree-Canopy & Heat Map", "description": "Overlay local canopy cover and heat measurements in QGIS."},
        ],
        "onet_soc_code": "19-2041.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Environmental Scientists and Specialists (19-2041.00)",
                "source_url": "https://www.onetonline.org/link/summary/19-2041.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "aerospace-mechanical",
        "title": "Aerospace & Mechanical Engineering",
        "section_label": "Section XVIII · Flight & Mechanics",
        "byline": "Verified Career Dossier",
        "summary": "Design structures, propulsion systems, thermal shields, and precision machines tested from wind tunnels to orbit.",
        "description": "Mechanical and aerospace engineers turn physics and materials science into airframes, turbines, and precision mechanisms.",
        "starter_skills": ["CAD & Spatial Drafting", "Analytical Thinking", "Python", "C++ or Hardware Tinkering"],
        "required_skills": ["Static Load & Free-Body Diagrams", "Parametric 3D CAD Assemblies", "Aerodynamics & Fluid Basics", "Factor-of-Safety Testing"],
        "interests": ["Engineering", "Hardware", "Climate", "Research"],
        "relevant_hobbies": ["Building things", "Problem-solving", "Outdoors"],
        "relevant_subjects": ["Physics", "Mathematics", "Computer Science", "Environmental Science"],
        "relevant_work_preferences": ["Technology", "Research", "Independent"],
        "tools": ["Onshape / Fusion 360", "Python / MATLAB", "OpenVSP", "Calipers"],
        "typical_responsibilities": [
            "Analyze static and dynamic structural loads across mechanical assemblies",
            "Create parametric 3D CAD models and verify mass budgets and tolerances",
        ],
        "educational_pathways": "Physics, calculus, CAD drafting, and hands-on structural or propulsion club builds.",
        "learning_resources": [
            {"title": "U.S. BLS — Aerospace Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/aerospace-engineers.htm"},
        ],
        "beginner_projects": [
            {"title": "Parametric CAD Bracket Assembly", "description": "Model a dimension-driven two-part bracket with engineering drawings."},
        ],
        "onet_soc_code": "17-2011.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Aerospace Engineers (17-2011.00)",
                "source_url": "https://www.onetonline.org/link/summary/17-2011.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "law-public-policy",
        "title": "Law & Public Policy",
        "section_label": "Section XIX · Civic Governance",
        "byline": "Verified Career Dossier",
        "summary": "Analyze statutes, ethical frameworks, and civic impacts to write fair laws, defend rights, and shape public policy.",
        "description": "Legal and public policy analysts read primary opinions, interpret statutes, and draft accountable civic proposals.",
        "starter_skills": ["Policy & Legal Writing", "Clear Writing & Communication", "Public Speaking", "Analytical Thinking"],
        "required_skills": ["IRAC Legal Reasoning", "Primary Statute Analysis", "Cost-Benefit & Equity Review", "Steel-Manning Counterarguments"],
        "interests": ["Law", "Research", "Media", "Finance"],
        "relevant_hobbies": ["Reading", "Writing", "Volunteering", "Teaching"],
        "relevant_subjects": ["History & Civics", "English & Communication", "Economics", "Literature & Journalism"],
        "relevant_work_preferences": ["People", "Research", "Independent"],
        "tools": ["Public Statutes", "Case Brief Templates", "Policy Memos", "Citation Guides"],
        "typical_responsibilities": [
            "Brief appellate court rulings and trace statutory definitions carefully",
            "Draft clear decision-maker memos weighing legal options and public trade-offs",
        ],
        "educational_pathways": "Close analytical writing, history/civics/economics study, debate or mock trial, and law or public policy degrees.",
        "learning_resources": [
            {"title": "U.S. BLS — Lawyers Occupational Outlook", "url": "https://www.bls.gov/ooh/legal/lawyers.htm"},
        ],
        "beginner_projects": [
            {"title": "Municipal Policy Brief", "description": "Evaluate a local civic rule and draft a 2-page grounded amendment memo."},
        ],
        "onet_soc_code": "23-1011.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Lawyers (23-1011.00)",
                "source_url": "https://www.onetonline.org/link/summary/23-1011.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "psychology-behavioral",
        "title": "Psychology & Behavioral Research",
        "section_label": "Section XX · Mind & Behavior",
        "byline": "Verified Career Dossier",
        "summary": "Investigate how memory, attention, emotion, and social context shape human choices through ethical experiments.",
        "description": "Psychologists and behavioral researchers study cognition, habits, and well-being using empirical methods and interviews.",
        "starter_skills": ["Analytical Thinking", "Interviewing & Reporting", "Clear Writing & Communication", "Spreadsheet & Data Literacy"],
        "required_skills": ["Unbiased Survey Design", "Ethical Experiment Controls", "Effect-Size & Statistical Literacy", "Qualitative Synthesis"],
        "interests": ["Psychology", "Research", "Medicine", "Design"],
        "relevant_hobbies": ["Reading", "Teaching", "Volunteering", "Writing"],
        "relevant_subjects": ["Psychology", "Statistics", "Biology & Chemistry", "English & Communication"],
        "relevant_work_preferences": ["People", "Research", "Data"],
        "tools": ["JASP / Python / R", "Survey Forms", "APA Citations", "Observation Logs"],
        "typical_responsibilities": [
            "Design unbiased behavioral surveys and controlled observational studies",
            "Synthesize empirical studies honestly while avoiding causal overclaims",
        ],
        "educational_pathways": "Psychology, statistics, biology, and supervised research or community mental-health volunteering.",
        "learning_resources": [
            {"title": "U.S. BLS — Psychologists Occupational Outlook", "url": "https://www.bls.gov/ooh/life-physical-and-social-science/psychologists.htm"},
        ],
        "beginner_projects": [
            {"title": "Study-Habit Attention Log", "description": "Compare focus intervals across two desk setups over 10 sessions."},
        ],
        "onet_soc_code": "19-3039.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Psychologists (19-3039.00)",
                "source_url": "https://www.onetonline.org/link/summary/19-3039.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
    {
        "id": "education-learning-design",
        "title": "Education & Learning Design",
        "section_label": "Section XXI · Pedagogy & Craft",
        "byline": "Verified Career Dossier",
        "summary": "Design courses, interactive explanations, and supportive classrooms that help curious minds master complex ideas.",
        "description": "Educators and instructional designers apply backwards design, worked examples, and empathetic teaching craft.",
        "starter_skills": ["Public Speaking", "Clear Writing & Communication", "Creative Storytelling", "Design Tools (Figma)"],
        "required_skills": ["Backwards Curriculum Design", "Cognitive Load & Worked Examples", "Formative Diagnostic Checks", "Inclusive Facilitation"],
        "interests": ["Education", "Psychology", "Design", "Media"],
        "relevant_hobbies": ["Teaching", "Writing", "Volunteering", "Drawing"],
        "relevant_subjects": ["English & Communication", "Psychology", "History & Civics", "Mathematics"],
        "relevant_work_preferences": ["People", "Creativity", "Research"],
        "tools": ["Lesson Blueprints", "Interactive Slides", "Rubric Grids", "Accessibility Checklists"],
        "typical_responsibilities": [
            "Break complex topics into scaffolded worked examples and formative practice",
            "Facilitate supportive discussions and iterate curricula from learner feedback",
        ],
        "educational_pathways": "Peer tutoring, curriculum workshops, educational psychology, and teaching or instructional design programs.",
        "learning_resources": [
            {"title": "U.S. BLS — Instructional Coordinators", "url": "https://www.bls.gov/ooh/education-training-and-library/instructional-coordinators.htm"},
        ],
        "beginner_projects": [
            {"title": "15-Minute Micro-Lesson Pack", "description": "Design a 1-page visual handout and diagnostic quiz for a friend."},
        ],
        "onet_soc_code": "25-9031.00",
        "sources": [
            {
                "source_name": "O*NET OnLine — Instructional Coordinators (25-9031.00)",
                "source_url": "https://www.onetonline.org/link/summary/25-9031.00",
                "publication_date": "2024",
                "verified_status": "verified",
            },
        ],
    },
]


def seed_database(db: Session) -> dict[str, int]:
    now = datetime.now(timezone.utc)
    created_careers = 0
    created_sources = 0

    for item in SEED_CAREERS:
        existing = db.get(CareerPath, item["id"])
        if not existing:
            career = CareerPath(
                id=item["id"],
                title=item["title"],
                section_label=item["section_label"],
                byline=item["byline"],
                summary=item["summary"],
                description=item["description"],
                starter_skills=item["starter_skills"],
                required_skills=item["required_skills"],
                interests=item["interests"],
                relevant_hobbies=item["relevant_hobbies"],
                relevant_subjects=item["relevant_subjects"],
                relevant_work_preferences=item["relevant_work_preferences"],
                tools=item["tools"],
                beginner_projects=item["beginner_projects"],
                typical_responsibilities=item["typical_responsibilities"],
                educational_pathways=item["educational_pathways"],
                learning_resources=item["learning_resources"],
                weekly_blueprint=item.get("weekly_blueprint", []),
                onet_soc_code=item.get("onet_soc_code"),
                esco_uri=item.get("esco_uri"),
                updated_at=now,
            )
            db.add(career)
            db.flush()
            created_careers += 1
        else:
            career = existing

        for src in item.get("sources", []):
            already = (
                db.query(CareerSource)
                .filter(
                    CareerSource.career_id == career.id,
                    CareerSource.source_url == src["source_url"],
                )
                .first()
            )
            if not already:
                db.add(
                    CareerSource(
                        career_id=career.id,
                        source_name=src["source_name"],
                        source_url=src["source_url"],
                        retrieved_at=now,
                        publication_date=src.get("publication_date"),
                        verified_status=src.get("verified_status", "verified"),
                        data_origin="curated",
                        notes="Curated baseline reference from authoritative occupational or technical documentation.",
                    )
                )
                created_sources += 1

    db.commit()
    return {"careers_created": created_careers, "sources_created": created_sources}


if __name__ == "__main__":
    from app.db.database import SessionLocal

    with SessionLocal() as session:
        counts = seed_database(session)
        print(f"Seed complete: {counts}")
