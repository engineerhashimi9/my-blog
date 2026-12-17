"""Centralized, verified portfolio profile, skills, and project data."""

PROFILE = {
    "name": "Sayed Mohammad Hashimi",
    "handle": "Engineer Hashimi",
    "brand": "Hashimi",
    "role": "Computer Science Student & Aspiring AI Engineer",
    "location": "Kabul, Afghanistan",
    "email": "engineerhashimi9@gmail.com",
    "github": "https://github.com/engineerhashimi9/",
    "linkedin": "https://www.linkedin.com/in/sayed-mohammad-hashimi-218b243ba/",
    "live_site": "https://hashimi-blog.onrender.com",
}

CORE_HIGHLIGHTS = [
    {
        "title": "Python",
        "subtitle": "~2 Years Experience · Primary Language",
        "icon": "fab fa-python",
        "tone": "violet",
    },
    {
        "title": "Backend Stack",
        "subtitle": "Django · DRF · FastAPI · Flask",
        "icon": "fas fa-server",
        "tone": "cyan",
    },
    {
        "title": "AI & ML Track",
        "subtitle": "ML · Deep Learning · NLP · TensorFlow",
        "icon": "fas fa-brain",
        "tone": "emerald",
    },
    {
        "title": "Mobile & Web",
        "subtitle": "Flutter · Dart · React · SQL",
        "icon": "fas fa-mobile-screen-button",
        "tone": "blue",
    },
]

PROJECTS = [
    {
        "number": "01",
        "slug": "payamzone",
        "title": "Payamzone — Real-Time Chat Application",
        "category": "mobile",
        "category_label": "Mobile & Real-Time Backend",
        "featured": True,
        "spotlight": True,
        "architecture": [
            "Flutter & Dart Client",
            "WebSockets / Socket.IO",
            "Django Channels & FastAPI",
            "JWT + SQLite + Redis",
        ],
        "summary": (
            "Cross-platform Flutter messaging application designed for real-time communication "
            "across intermittent connections, featuring an offline-first SQLite queue, automatic "
            "room sync, JWT access/refresh authentication, and custom themes — backed by dedicated "
            "Django Channels and FastAPI WebSocket/Socket.IO servers."
        ),
        "tech": [
            "Flutter",
            "Dart",
            "Django",
            "DRF",
            "Django Channels",
            "FastAPI",
            "WebSockets / Socket.IO",
            "JWT Auth",
            "SQLite",
            "Redis",
        ],
        "links": [
            {
                "label": "Flutter App",
                "url": "https://github.com/engineerhashimi9/payamzone-chat-app",
                "icon": "fab fa-github",
            },
            {
                "label": "Django Server",
                "url": "https://github.com/engineerhashimi9/chat-app-django-server",
                "icon": "fas fa-server",
            },
            {
                "label": "FastAPI Server",
                "url": "https://github.com/engineerhashimi9/chat-app-fastapi-server",
                "icon": "fas fa-bolt",
            },
        ],
        "gradient": "grad-violet-blue",
        "stars": 1,
    },
    {
        "number": "02",
        "slug": "school-management-portal",
        "title": "School Management Portal",
        "category": "backend",
        "category_label": "Backend & Full-Stack Web",
        "featured": True,
        "summary": (
            "Comprehensive Django-based school management application featuring role-based "
            "accounts, dedicated administrative and teacher dashboards, academic tracking, "
            "Jalali date support, and a responsive RTL Persian/Dari user interface."
        ),
        "tech": [
            "Python",
            "Django",
            "PostgreSQL / SQLite",
            "RTL Persian/Dari UI",
            "Role-Based Auth",
            "WhiteNoise",
        ],
        "links": [
            {
                "label": "Code",
                "url": "https://github.com/engineerhashimi9/schoolproject",
                "icon": "fab fa-github",
            },
        ],
        "gradient": "grad-cyan-emerald",
        "stars": 1,
    },
    {
        "number": "03",
        "slug": "e-library-bargin",
        "title": "E-Library (Bargin)",
        "category": "fullstack",
        "category_label": "Web & Mobile Platform",
        "featured": True,
        "summary": (
            "Web and mobile electronic library platform for browsing, searching, and managing "
            "digital books across devices. Built with a Django backend, React web client, "
            "Flutter mobile app, and relational database management."
        ),
        "tech": [
            "Django",
            "React",
            "Flutter",
            "MySQL",
            "Git & GitHub",
        ],
        "links": [
            {
                "label": "Code",
                "url": "https://github.com/engineerhashimi9/electric-library",
                "icon": "fab fa-github",
            },
        ],
        "gradient": "grad-blue-cyan",
        "stars": 3,
    },
    {
        "number": "04",
        "slug": "personal-blog-portfolio",
        "title": "Personal Blog & Portfolio",
        "category": "fullstack",
        "category_label": "Full-Stack Web",
        "featured": True,
        "summary": (
            "Flask-based personal portfolio and publishing platform backed by PostgreSQL and "
            "SQLAlchemy, featuring Flask-Login session authentication, Flask-WTF CSRF-protected "
            "forms, rich-text editing, sanitized comments, and Render deployment."
        ),
        "tech": [
            "Python",
            "Flask",
            "PostgreSQL",
            "SQLAlchemy",
            "Flask-Login",
            "Flask-WTF",
            "Bootstrap",
        ],
        "links": [
            {
                "label": "Code",
                "url": "https://github.com/engineerhashimi9/my-blog",
                "icon": "fab fa-github",
            },
            {
                "label": "Live Site",
                "url": "https://hashimi-blog.onrender.com",
                "icon": "fas fa-arrow-up-right-from-square",
            },
        ],
        "gradient": "grad-emerald-violet",
        "stars": 1,
    },
    {
        "number": "05",
        "slug": "panj-shanbe-bazar",
        "title": "Panj Shanbe Bazar",
        "category": "backend",
        "category_label": "Django E-Commerce",
        "featured": True,
        "summary": (
            "An e-commerce application developed using Django, focused on structured relational "
            "database design, Django authentication workflows, customized Django Admin management, "
            "and third-party Django package integration."
        ),
        "tech": [
            "Python",
            "Django",
            "Django Auth",
            "Database Design",
            "Django Admin",
        ],
        "links": [],
        "gradient": "grad-violet-pink",
        "stars": 0,
    },
    {
        "number": "06",
        "slug": "cafe-finder",
        "title": "Café Finder",
        "category": "backend",
        "category_label": "Django Web App",
        "featured": True,
        "summary": (
            "A Django web application for discovering cafés by city, offered services, and venue "
            "features, engineered with multi-selection query filters and dynamic filtering."
        ),
        "tech": [
            "Python",
            "Django",
            "Dynamic Filtering",
            "Multi-Select Queries",
            "Database Modeling",
        ],
        "links": [],
        "gradient": "grad-pink-blue",
        "stars": 0,
    },
    {
        "number": "07",
        "slug": "bitcoin-project",
        "title": "Bitcoin Project",
        "category": "mobile",
        "category_label": "Flutter + Flask Integration",
        "featured": False,
        "summary": (
            "A Flutter mobile application connected to a Python Flask backend, built around "
            "asynchronous programming and clean REST API communication."
        ),
        "tech": [
            "Flutter",
            "Dart",
            "Flask",
            "REST APIs",
            "Async Programming",
        ],
        "links": [],
        "gradient": "grad-cyan-blue",
        "stars": 0,
    },
    {
        "number": "08",
        "slug": "trello-clone",
        "title": "Trello Clone",
        "category": "fullstack",
        "category_label": "Productivity App",
        "featured": False,
        "summary": (
            "A task-management application inspired by Trello for organizing workflows, boards, "
            "and tasks cleanly."
        ),
        "tech": [
            "Task Management",
            "Board Workflow",
        ],
        "links": [],
        "gradient": "grad-violet-cyan",
        "stars": 0,
    },
]

SKILL_GROUPS = [
    {
        "id": "backend",
        "title": "Backend Engineering",
        "subtitle": "Strongest focus — Python APIs, real-time systems & databases",
        "icon": "fas fa-server",
        "tone": "violet",
        "items": [
            {"name": "Python", "meta": "Primary language · ~2 years"},
            {"name": "Django & DRF", "meta": "ORM, Auth, Admin, REST APIs"},
            {"name": "FastAPI", "meta": "Async APIs, Pydantic, Uvicorn"},
            {"name": "Flask", "meta": "Flask-Login, Flask-WTF, SQLAlchemy"},
            {"name": "Django Channels & WebSockets", "meta": "Real-time apps, Socket.IO"},
            {"name": "JWT Auth", "meta": "Access & Refresh Tokens"},
            {"name": "PostgreSQL & MySQL", "meta": "SQL, Schema & Database Design"},
        ],
    },
    {
        "id": "ai",
        "title": "AI, Machine Learning & Math",
        "subtitle": "Active study toward AI Engineering, Deep Learning & NLP",
        "icon": "fas fa-brain",
        "tone": "cyan",
        "items": [
            {"name": "Supervised & Classical ML", "meta": "Linear/Logistic Regression, K-NN, Trees, Random Forests, XGBoost"},
            {"name": "Deep Learning & Neural Nets", "meta": "Backpropagation, CNNs, Activation Functions, Softmax, Sigmoid"},
            {"name": "Optimization & Evaluation", "meta": "Gradient Descent, Adam, Bias/Variance, Numerical Stability"},
            {"name": "Python AI Ecosystem", "meta": "NumPy, Pandas, Matplotlib, SciPy, Numba, TensorFlow"},
            {"name": "Algorithms & Data Structures", "meta": "A* Search, Genetic Algorithms, Backtracking, Greedy, Graphs"},
            {"name": "Mathematics for ML", "meta": "Linear Algebra, Calculus, Probability, Analytical Geometry, Hyperplanes"},
            {"name": "Local LLMs & Coursework", "meta": "Andrew Ng ML Specialization (3 courses), Ollama (Qwen 2.5, Llama 3.2, DeepSeek Coder)"},
        ],
    },
    {
        "id": "mobile",
        "title": "Mobile & Frontend",
        "subtitle": "Cross-platform mobile clients connected to Python backends",
        "icon": "fas fa-mobile-screen-button",
        "tone": "emerald",
        "items": [
            {"name": "Flutter & Dart", "meta": "Cross-platform mobile UI & API integration"},
            {"name": "Flutter State & Navigation", "meta": "Provider, MultiProvider, Consumer/Consumer2, Navigator Keys, ScaffoldMessenger"},
            {"name": "React & JavaScript", "meta": "Component-based web frontends & REST integration"},
            {"name": "HTML & CSS", "meta": "Intermediate · Responsive layouts & Bootstrap"},
            {"name": "Java", "meta": "University studies & programming practice"},
        ],
    },
    {
        "id": "tools",
        "title": "Engineering Environment & DevOps",
        "subtitle": "Version control, dual-boot tooling & cloud deployment",
        "icon": "fas fa-terminal",
        "tone": "blue",
        "items": [
            {"name": "Git & GitHub", "meta": "Branching, remotes, history cleanup, merge conflict resolution"},
            {"name": "Cloud Deployment", "meta": "Render, Railway, PostgreSQL hosting, Environment Variables"},
            {"name": "Dual-Boot OS", "meta": "Windows 11 Pro & Ubuntu 26.04 LTS"},
            {"name": "IDEs & Tooling", "meta": "VS Code, Android Studio, PowerShell, Ubuntu Terminal"},
            {"name": "Runtime Stack", "meta": "Python 3.13, TensorFlow 2.21, CUDA 13.0, Flutter 3.44.7, Dart 3.12.2"},
        ],
    },
]
