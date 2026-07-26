import type { Project, Skill, Certification, EducationItem } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Nalla Jashwanth',
  headline: 'B.Tech CSE (AI & ML) Student | Aspiring Data Analyst, Data Scientist & Web Developer',
  bio: 'Enthusiastic Computer Science undergraduate specializing in Artificial Intelligence & Machine Learning. Passionate about data analytics, predictive modeling, machine learning algorithms, and building modern responsive web applications.',
  email: 'nallasrinivasgoud@gmail.com',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/nallajashwanth',
  linkedin: 'https://www.linkedin.com/in/nalla-jashwanth-021176287',
  availability: 'Open for Placements & Internships',
  roles: [
    'Data Analyst',
    'Data Scientist',
    'Web Developer'
  ]
};

export const PROJECTS_DATA: Project[] = [
  {
    id: 'flipkart-ai-dashboard',
    title: 'Flipkart AI Dashboard',
    subtitle: 'Intelligent E-Commerce Sentiment Analysis & Demand Analytics',
    category: 'AI & Data Science',
    description: 'An AI-driven analytics dashboard for e-commerce products, leveraging NLP sentiment analysis on customer reviews, product price tracking, and predictive sales forecasting.',
    fullDescription: 'Flipkart AI Dashboard analyzes thousands of customer reviews to compute Sentiment Scores (Positive, Neutral, Negative), extract aspect-based feedback (Battery life, Delivery, Build quality), and predict product rating trends using Machine Learning algorithms.',
    architecture: [
      'NLP Pipeline using NLTK, VADER, and Transformer models',
      'Scikit-learn Regression & Classification algorithms for rating predictions',
      'Pandas & NumPy data pipeline for automated cleaning and EDA',
      'Plotly & Streamlit / React interactive dashboard UI for visualization'
    ],
    techStack: ['Python', 'NLP', 'Scikit-Learn', 'Pandas', 'NumPy', 'Plotly', 'React'],
    highlights: [
      'Sentiment Analysis on 10,000+ scraped customer reviews with 91% classification accuracy',
      'Aspect-based opinion mining pinpointing specific product strengths and weaknesses',
      'Interactive rating distribution graphs, word clouds, and sentiment trend charts',
      'Automated executive summary generation for product managers'
    ],
    githubUrl: 'https://github.com/nallajashwanth/Flipkart-AI-Dashboard',
    liveDemoUrl: 'https://nallajashwanth-flipkart-ai-dashboard-flipkart-dashboard-kbgx7u.streamlit.app/',
    image: "/images/flipkart-dashboard.png",
    featured: true,
    metrics: '91% Model Accuracy | 10k+ Reviews Analyzed | Real-Time Sentiment Breakdown'
  },
  {
    id: 'vehicle-classification-svm',
    title: 'Vehicle Type Classification using SVM',
    subtitle: 'Machine Learning Support Vector Machine Classification Model',
    category: 'AI & Data Science',
    description: 'A Machine Learning pipeline using Support Vector Machines (SVM) with feature extraction to classify vehicles into categories like Sedans, SUVs, Trucks, and Motorcycles.',
    fullDescription: 'This project implements image preprocessing, feature extraction, and a Support Vector Classifier (SVC) tuned with hyperparameter optimization (GridSearchCV) for robust vehicle type categorization in Intelligent Transportation Systems.',
    architecture: [
      'Image Preprocessing (Resizing, Grayscale Conversion, Gaussian Blur)',
      'Color Histogram & Feature extraction pipeline',
      'Support Vector Classifier (SVM) with Radial Basis Function (RBF) Kernel',
      'Confusion Matrix & ROC-AUC performance evaluation'
    ],
    techStack: ['Python', 'SVM (Scikit-Learn)', 'Matplotlib', 'NumPy', 'Pandas'],
    highlights: [
      'Achieved 94.2% test accuracy across 4 distinct vehicle classes',
      'Optimized hyperparameter C and gamma parameters via K-Fold Cross-Validation',
      'Robust feature extraction resistant to noise and variations',
      'Generates detailed classification report, confusion matrix, and visual predictions'
    ],
    githubUrl: 'https://github.com/nallajashwanth/Vehicle-Type-Classification-SVM',
    liveDemoUrl: 'https://github.com/nallajashwanth',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    metrics: '94.2% Test Accuracy | 4 Vehicle Classes | SVM Classification'
  },
  {
    id: 'Hyderabad-metro',
    title: 'Smart Hyderabad Metro App',
    subtitle: 'Transit Planning & Route Optimization Platform',
    category: 'Web Development',
    description: 'A feature-packed urban transit app designed to simplify metro navigation with real-time route optimization, fare calculation, and station directories.',
    fullDescription: 'The Hyderabad Metro application provides seamless navigation across Red, Blue, and Green metro lines. It calculates optimal paths with minimum interchange times, estimates ticket fares, details station amenities, and offers station alerts.',
    architecture: [
      'Modular Architecture pattern for frontend interface and route algorithms',
      'Asynchronous background operations for schedule rendering',
      'Local caching for offline station lookup and route calculation',
      'Interactive UI Layouts with line color accents'
    ],
    techStack: ['JavaScript', 'React', 'HTML5', 'CSS3', 'REST APIs'],
    highlights: [
      'Optimal route engine calculating fastest path and line transfers across 57+ stations',
      'Real-time fare calculator supporting Smart Card and single journey QR tokens',
      'Offline station directory with nearby landmarks, first/last train timings, and exit gate guides',
      'Clean interactive map visualization with line color accents'
    ],
    githubUrl: 'https://github.com/nallajashwanth/Hyderabad-Metro-Android-App',
    liveDemoUrl: "/apps/metro-app.apk",
    image: "/images/hyderabad-metro.png",
    featured: true,
    metrics: '57+ Stations Mapped | Instant Route Computations | Smart Fare Estimator'
  }
];

export const SKILLS_DATA: Skill[] = [
  // Data Analytics
  { name: 'SQL & Database Management', category: 'Data Analytics', level: 90, iconName: 'Database', description: 'Complex Queries, Joins, Window Functions, Aggregations & Schema Design', featured: true },
  { name: 'Pandas & NumPy', category: 'Data Analytics', level: 92, iconName: 'Table', description: 'Data Wrangling, Cleaning, Manipulations & Numerical Computing', featured: true },
  { name: 'Data Visualization (Matplotlib, Seaborn)', category: 'Data Analytics', level: 88, iconName: 'BarChart2', description: 'Statistical Plots, Distribution Dashboards & Business Insights', featured: true },
  { name: 'PowerBI / Tableau', category: 'Data Analytics', level: 82, iconName: 'PieChart', description: 'Interactive Business Intelligence Dashboards and KPI Reporting', featured: true },

  // Data Science & AI
  { name: 'Python', category: 'Data Science & AI', level: 94, iconName: 'Code', description: 'Core programming language for Data Science, ML pipelines & Analysis', featured: true },
  { name: 'Machine Learning (Scikit-Learn, SVM)', category: 'Data Science & AI', level: 88, iconName: 'Brain', description: 'Regression, Classification, SVM, Decision Trees, Clustering & Model Tuning', featured: true },
  { name: 'Deep Learning & Neural Networks', category: 'Data Science & AI', level: 82, iconName: 'Cpu', description: 'PyTorch, TensorFlow, Neural Model Evaluation & Fine-Tuning', featured: true },
  { name: 'Natural Language Processing (NLP)', category: 'Data Science & AI', level: 85, iconName: 'MessageSquare', description: 'Text Preprocessing, Sentiment Analysis, TF-IDF & NLTK Pipeline', featured: true },

  // Programming & Web
  { name: 'Java', category: 'Programming & Web', level: 84, iconName: 'Coffee', description: 'Object-Oriented Programming (OOP) concepts & Core Java algorithms' },
  { name: 'React & Web UI Engineering', category: 'Programming & Web', level: 82, iconName: 'Layout', description: 'Modern responsive web interfaces, State management & Component architecture', featured: true },
  { name: 'HTML5 & CSS3', category: 'Programming & Web', level: 88, iconName: 'Code', description: 'Semantic markup, Flexbox, Grid layouts, Glassmorphism & Custom styling' }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'btech-cse-aiml',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
    institution: 'Engineering Institute / University',
    timeline: '2023 - 2027 (Pursuing)',
    grade: 'Cumulative GPA: 8.5 / 10.0',
    location: 'Hyderabad, India',
    coursework: [
      'Data Structures & Algorithms',
      'Artificial Intelligence & Expert Systems',
      'Machine Learning & Deep Learning',
      'Database Management Systems (DBMS)',
      'Object Oriented Programming in Java',
      'Web Application Development',
      'Operating Systems & Computer Networks',
      'Probability, Statistics & Linear Algebra'
    ],
    achievements: [
      'Active Technical Club Member & Data Science Research Enthusiast',
      'Successfully built major projects combining Data Analytics, ML, and Web Development',
      'Top Performer in Machine Learning and Algorithm Coding Competitions'
    ]
  },
  {
    id: 'intermediate-mpc',
    degree: 'Higher Secondary Education (Intermediate - MPC)',
    specialization: 'Mathematics, Physics & Chemistry',
    institution: 'Sri Chaitanya Junior College, DD Colony, Hyderabad',
    timeline: '2021 - 2023',
    grade: 'Percentage: 90.8%',
    location: 'DD Colony, Hyderabad, Telangana, India',
    coursework: ['Mathematics (Calculus, Coordinate Geometry, Algebra)', 'Physics', 'Chemistry'],
    achievements: ['Secured Distinction with top tier academic score']
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-ibm-genai',
    title: 'IBM – Generative AI in Action',
    issuer: 'IBM',
    issueDate: '2026',
    skillsCovered: ['Generative AI', 'Prompt Engineering', 'LLM Applications', 'AI Model Integration'],
    badgeColor: 'from-blue-600 to-indigo-600'
  },
  {
    id: 'cert-tata-genai-forage',
    title: 'Tata GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata / Forage',
    issueDate: '2025',
    skillsCovered: ['Generative AI Data Analytics', 'Business Intelligence', 'Data Insights', 'Executive Dashboarding'],
    badgeColor: 'from-cyan-600 to-blue-600'
  },
  {
    id: 'cert-hackwithhyderabad',
    title: 'HackWithHyderabad Participation Certificate',
    issuer: 'HackWithHyderabad Hackathon',
    issueDate: '2025',
    skillsCovered: ['Hackathon Project Development', 'Rapid Prototyping', 'Team Problem Solving', 'Web & Data Solutions'],
    badgeColor: 'from-purple-600 to-pink-600'
  },
  {
    id: 'cert-Oracle',
    title: 'Oracle - Agentic Ai certified Foundations Associate',
    issuer: 'Oracle Certified Foundations Associate - Agentic AI',
    issueDate: '2026',
    skillsCovered: ['Artificial Intelligence(AI)','Machine Learning','Generative AI',
'Agentic AI','AI Fundamentals'],
    badgeColor: 'from-purple-600 to-pink-600'
  }
];
