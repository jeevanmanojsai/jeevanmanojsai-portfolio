window.portfolioContent = {
    site: {
        url: "https://jeevanmanojsai.github.io/jeevanmanojsai-portfolio/"
    },
    seo: {
        title: "Jeevan Manoj Sai | Software Developer",
        description: "Portfolio of Jeevan Manoj Sai, a software developer focused on Java, Spring Boot, MERN, Machine Learning and practical full-stack applications."
    },
    resume: {
        path: "jeevanmanojsai_resume.pdf?v=resume-20261208-2",
        viewPath: "resume.html?v=resume-20261208-2",
        viewLabel: "View Resume",
        downloadLabel: "Download Resume"
    },
    hero: {
        eyebrow: "OPEN FOR OPPORTUNITIES",
        title: "Building reliable software, scalable full-stack systems, and intelligent applications.",
        lead: "Computer Science undergraduate and software developer focused on Java, Spring Boot, MERN, machine learning, APIs, databases, and practical system design.",
        points: [
            { value: "MERN + Java", label: "hands-on project experience" },
            { value: "Surampalem", label: "Andhra Pradesh, India" }
        ]
    },
    profile: {
        title: "Jeevan Manoj Sai · Software Developer",
        summary: "My background combines academic discipline, hands-on web development, and strong fundamentals in data structures, object-oriented programming, REST APIs, DBMS, and responsive frontend engineering."
    },
    metrics: [
        { value: "5", label: "featured projects" },
        { value: "2024 - Present", label: "B.Tech in CSE" },
        { value: "91.1%", label: "Class XII percentage" },
        { value: "3", label: "languages spoken" }
    ],
    about: {
        heading: "A resume-backed developer profile with strong fundamentals and room to scale.",
        paragraphOne: "I build full stack web applications with a practical mindset, combining frontend structure, backend logic, authentication, and database workflows into usable products. My interests are strongest around MERN stack development, Java systems, and product-oriented UI work.",
        paragraphTwo: "I also bring discipline from athletics and event participation, which helps me stay consistent, learn quickly, and contribute responsibly in team environments. I want this portfolio to keep evolving as I add stronger projects, internships, and achievements.",
        highlights: [
            {
                title: "Programming foundation",
                description: "C, C++, Java, JavaScript, data structures, OOPS, DBMS, and operating systems."
            },
            {
                title: "Web development stack",
                description: "React.js, HTML5, CSS3, Tailwind CSS, Node.js, Express.js, MongoDB, and MySQL."
            },
            {
                title: "Career goal",
                description: "Seeking a software developer internship to contribute to scalable and efficient web applications."
            }
        ]
    },
    experience: [
        {
            badge: "INFOSYS SPRINGBOARD · VIRTUAL INTERNSHIP",
            organization: "Infosys Springboard",
            role: "Virtual Internship Project",
            title: "Government Subsidy Disbursement Tracking System",
            description: "Developed an enterprise-style full-stack platform that digitizes subsidy applications, verification, approval, and disbursement tracking.",
            bullets: [
                "Built role-based workflows for beneficiaries, officers, and administrators",
                "Implemented JWT authentication and role-based authorization using Spring Security",
                "Integrated React frontend with Spring Boot REST APIs and MySQL"
            ],
            stack: ["Java", "Spring Boot", "Spring Security", "JWT", "React", "MySQL", "REST APIs"],
            link: "https://github.com/jeevanmanojsai/government-subsidy-disbursement-tracking-system"
        },
        {
            badge: "SUMMER INTERNSHIP · OFFLINE",
            organization: "Offline Summer Internship",
            role: "Internship Project",
            title: "HostelFix — Smart College Hostel Management & Maintenance System",
            description: "Developed a full-stack hostel management platform for students, room allocation, maintenance complaints, permissions, and hostel operations.",
            bullets: [
                "Built role-based workflows for students, wardens, maintenance staff, and administrators",
                "Added dynamic room and bed allocation with double-booking protection",
                "Created complaint ticketing, occupancy metrics, announcements, and CSV reporting"
            ],
            stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
            link: "https://github.com/jeevanmanojsai/HostelFix-project"
        }
    ],
    projects: [
        {
            tag: "Infosys Springboard",
            categories: ["Full Stack", "Java"],
            featured: true,
            image: "assets/projects/subsidy.svg",
            imageAlt: "Government subsidy enterprise workflow interface showing application verification approval disbursement and audit tracking.",
            icon: "fa-solid fa-building-columns",
            title: "Government Subsidy Disbursement Tracking System",
            description: "Enterprise-style platform for digitizing subsidy applications, verification, approval, and disbursement tracking.",
            bullets: [
                "Role-based dashboards for beneficiaries, officers, and admins",
                "JWT authentication with Spring Security and REST APIs",
                "Application status, approval, disbursement, and audit tracking"
            ],
            stack: ["Java", "Spring Boot", "React", "MySQL", "Spring Security", "JWT"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/government-subsidy-disbursement-tracking-system"
                }
            ]
        },
        {
            tag: "Hackathon Project",
            categories: ["AI / ML", "Developer Tools"],
            featured: true,
            image: "assets/projects/tracevix.svg",
            imageAlt: "TraceVix developer tool interface showing a codebase file tree dependency graph and impact analysis panel.",
            icon: "fa-solid fa-diagram-project",
            title: "TraceVix",
            description: "AI-powered developer tool for understanding codebases, tracing dependencies, and assessing change impact.",
            bullets: [
                "Codebase understanding and dependency analysis",
                "Impact analysis for safer implementation planning",
                "AI-assisted exploration for developer productivity"
            ],
            stack: ["AI", "Codebase Analysis", "Dependency Analysis", "Impact Analysis"],
            links: [
                {
                    label: "Live Demo",
                    url: "https://tracevix-ai-powered-codebase-unde.vercel.app/"
                }
            ]
        },
        {
            tag: "Summer Internship",
            categories: ["Full Stack"],
            featured: true,
            image: "assets/projects/hostelfix.svg",
            imageAlt: "HostelFix management dashboard showing occupancy room and bed allocation and maintenance tickets.",
            icon: "fa-solid fa-hotel",
            title: "HostelFix — Smart College Hostel Management & Maintenance System",
            description: "Full-stack hostel operations platform for student management, room allocation, maintenance complaints, announcements, and reporting.",
            bullets: [
                "Role-based workflows for students, wardens, technicians, and administrators",
                "Dynamic room and bed allocation with double-booking protection",
                "End-to-end complaint ticketing, occupancy dashboards, and CSV reporting"
            ],
            stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/HostelFix-project"
                }
            ]
        },
        {
            tag: "Machine Learning",
            categories: ["AI / ML"],
            featured: true,
            image: "assets/projects/agriculture.svg",
            imageAlt: "Smart agriculture machine learning interface showing agricultural inputs feature analysis and crop recommendation.",
            icon: "fa-solid fa-seedling",
            title: "Smart Agriculture Prediction System",
            description: "Machine learning system that analyzes agricultural parameters to recommend suitable crops and support smarter farming decisions.",
            bullets: [
                "Agricultural parameter preprocessing and feature analysis",
                "Model-based crop recommendation",
                "Data-driven support for agricultural decision-making"
            ],
            stack: ["Python", "Jupyter Notebook", "Machine Learning"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/Smart-Agriculture-Prediction-System-ML"
                }
            ]
        },
        {
            tag: "AI / NLP / Healthcare",
            categories: ["AI / ML"],
            featured: true,
            image: "assets/projects/patient-nlp.svg",
            imageAlt: "Patient drug review NLP interface showing text processing TF-IDF classification sentiment and insights.",
            icon: "fa-solid fa-notes-medical",
            title: "Patient Condition Classification & Drug Review NLP",
            description: "NLP and machine-learning system that analyzes patient drug reviews to classify conditions, detect sentiment, and extract healthcare insights.",
            bullets: [
                "Patient condition classification and sentiment analysis",
                "Rating prediction, side-effect detection, and recommendations",
                "TF-IDF text representation with explainable ML workflows"
            ],
            stack: ["Python", "NLP", "Scikit-learn", "NLTK", "TF-IDF"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/-classification-of-patient-condition-using-drug-review-NLP"
                }
            ]
        },
        {
            tag: "MERN Stack",
            categories: ["Full Stack"],
            featured: false,
            icon: "fa-solid fa-bowl-food",
            title: "College Canteen Management System",
            description: "Full stack web application for online food ordering and canteen management, designed to support more than 100 users.",
            bullets: [
                "JWT-based authentication and role-based authorization",
                "REST APIs for menu, cart, and order processing",
                "MongoDB query and form performance improvements"
            ],
            stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/college-canteen-management-system"
                }
            ]
        },
        {
            tag: "Java Project",
            categories: ["Java"],
            featured: false,
            icon: "fa-solid fa-clipboard-check",
            title: "Online Quiz Management System",
            description: "Desktop application using Java and MySQL for quiz administration and student access workflows.",
            bullets: [
                "Admin and student login system",
                "Timer-based quiz flow and random question generation",
                "JDBC database connectivity"
            ],
            stack: ["Java", "JDBC", "MySQL"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/Quiz-Mangement-System-Java"
                }
            ]
        },
        {
            tag: "Portfolio",
            categories: ["Full Stack"],
            featured: false,
            icon: "fa-solid fa-globe",
            title: "Editable Personal Portfolio Website",
            description: "Maintainable portfolio website designed so future updates can be made from one content file.",
            bullets: [
                "Resume details mapped into clean website sections",
                "Centralized content updates through JavaScript",
                "Prepared for deployment and public sharing"
            ],
            stack: ["HTML", "CSS", "JavaScript"],
            links: [
                {
                    label: "View Source Code",
                    url: "https://github.com/jeevanmanojsai/jeevanmanojsai-portfolio"
                }
            ]
        }
    ],
    skills: [
        {
            title: "Programming",
            description: "C, C++, Java, JavaScript"
        },
        {
            title: "Frontend",
            description: "React.js, HTML5, CSS3, Tailwind CSS"
        },
        {
            title: "Backend",
            description: "Node.js, Express.js, REST APIs, JWT authentication"
        },
        {
            title: "Database and Tools",
            description: "MongoDB, MySQL, Git, GitHub, VS Code, Postman, Windows"
        },
        {
            title: "Core Concepts",
            description: "Data structures and algorithms, OOPS, DBMS, operating systems, computer networks"
        },
        {
            title: "Languages",
            description: "English, Hindi, Telugu"
        }
    ],
    journey: [
        {
            year: "2024 - Present",
            title: "B.Tech in Computer Science and Engineering",
            description: "Aditya University, Andhra Pradesh."
        },
        {
            year: "2024",
            title: "Class XII",
            description: "Narayana Junior College, MPC, TS BIE with 91.1 percent."
        },
        {
            year: "Certificates",
            title: "Microsoft Excel and Microsoft Power BI",
            description: "Resume-listed certifications that support productivity and reporting skills."
        },
        {
            year: "2026",
            title: "Leadership and Athletics",
            description: "Participated in Composite Event at IIT Kharagpur and represented Andhra Pradesh in State Junior Inter-District Athletics Championship."
        }
    ],
    contact: {
        heading: "Have a problem worth solving?",
        description: "Reach out for software engineering internships, project collaborations, freelance opportunities, or serious product work.",
        formEndpoint: "https://formsubmit.co/ajax/jeevanmanojsai14@gmail.com",
        subject: "New portfolio message from website"
    }
};
