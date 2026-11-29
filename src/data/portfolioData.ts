export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  keyFunctionalities: string[];
  githubUrl: string;
  featured?: boolean;
  category: 'AI & NLP' | 'IoT & Hardware' | 'Full-Stack & Web' | 'Data Science';
  highlights?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  issuedDate: string;
  credentialId?: string;
  skills?: string[];
  isBadge?: boolean;
  category: 'Google Badges' | 'Infosys Springboard' | 'Coursera & Technical' | 'Badges & Honors';
  badgeUrl?: string;
}

export interface Experience {
  role: string;
  institution: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  rank: string;
  description?: string;
  skills?: string[];
  credentialType?: string;
}

export interface Achievement {
  title: string;
  organization?: string;
  description: string;
  badge: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  nationality: string;
  dob: string;
  availability: string;
  linkedin: string;
  github: string;
  resumePath: string;
}

export const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  name: "Anakha R.",
  title: "Artificial Intelligence Postgraduate & Machine Learning Specialist",
  tagline: "Artificial Intelligence | Machine Learning | Data Science",
  summary: "Postgraduate in Artificial Intelligence with combined expertise in Electronics and Artificial Intelligence. Proficient in artificial intelligence, machine learning, data analysis, Python, and programming. Practical experience through academic research and technical initiatives in implementing AI technologies, working with data, and developing user-centric solutions. Passionate about continuous learning, research, and emerging technologies. Based in India and open to remote and global relocation opportunities.",
  email: "anakharejaniremesh227@gmail.com",
  phone: "+919188239227",
  location: "India (Open to Global Relocation)",
  nationality: "Indian",
  dob: "31-08-2002",
  availability: "30 days notice",
  linkedin: "https://www.linkedin.com/in/anakharamesh227/",
  github: "https://github.com/anaakhaa",
  resumePath: "/assets/aistudio/CV_Anakha_R__3__e209bef5.pdf"
};

export const PERSONAL_INFO = DEFAULT_PERSONAL_INFO;

const STORAGE_KEY = 'anakha_portfolio_personal_info_v1';

export const getStoredPersonalInfo = (): PersonalInfo => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_PERSONAL_INFO, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.error('Failed to load saved info', e);
  }
  return DEFAULT_PERSONAL_INFO;
};

export const saveStoredPersonalInfo = (info: PersonalInfo) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
  } catch (e) {
    console.error('Failed to save info', e);
  }
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Science in Artificial Intelligence",
    institution: "Saintgits College of Applied Sciences",
    period: "2023 – 2025",
    rank: "University 3rd Rank Holder",
    description: "Advanced postgraduate studies focusing on AI architectures, machine learning theory, NLP, computer vision, and practical intelligent applications.",
    credentialType: "Verified Degree"
  },
  {
    degree: "Bachelor of Science in Electronics",
    institution: "College of Applied Sciences (CAS)",
    period: "2020 – 2023",
    rank: "University 7th Rank Holder",
    description: "Comprehensive undergraduate foundation in electronic systems, hardware integration, sensor interfacing, and analytical problem-solving.",
    credentialType: "Verified Degree"
  },
  {
    degree: "Higher Secondary Education",
    institution: "Technical Higher Secondary School (IHRD)",
    period: "Jun 2018 – Mar 2020",
    rank: "Computer Science",
    description: "Higher secondary technical curriculum focused on Computer Science fundamentals, structured programming, and mathematical problem-solving.",
    skills: ["Computer Science"],
    credentialType: "Higher Secondary"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Resource Person",
    institution: "Saintgits College of Applied Sciences",
    location: "Kottayam, Kerala",
    period: "2024 – 2025",
    responsibilities: [
      "Workshop on Emerging Trends in Internet of Things - Delivered a session on advancements and applications in IoT.",
      "Workshop on AI & Machine Learning - Conducted workshops and training sessions on AI and Machine Learning for undergraduate students."
    ]
  }
];

export const SKILLS_CATEGORIES = {
  programming: ["Python", "C", "C++", "R"],
  aiMl: ["Artificial Intelligence", "Machine Learning", "AI/ML Libraries & Frameworks", "Natural Language Processing (NLP)", "Image Classification", "Image Processing"],
  dataAnalytics: ["Data Analysis", "Data Handling", "Advanced Analytics", "Operations Research", "Schedule Optimisation"],
  professional: ["Analytical Thinking", "Solution-Oriented Thinking", "Team Collaboration", "Research and Information Analysis", "Adaptability", "Continuous Learning"],
  additionalTech: [
    "Streamlit", "spaCy", "Scikit-learn", "Hugging Face Transformers", 
    "BERT", "RoBERTa", "Stanza", "Arduino", "Flask", "LoRa", "RFID", 
    "React", "TypeScript", "Firebase", "Google Maps Platform"
  ]
};

export const LANGUAGES = [
  { name: "Malayalam", proficiency: "Native" },
  { name: "English", proficiency: "Professional Working (C1)" },
  { name: "Hindi", proficiency: "Elementary (A1–A2)" }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Gen AI Agents: Transform Your Organization",
    issuer: "Google",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "29887169",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-2",
    title: "Gen AI Apps: Transform Your Work",
    issuer: "Google",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "29872819",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-3",
    title: "Gen AI: Navigate the Landscape",
    issuer: "Google",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "29868463",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-4",
    title: "Gen AI: Unlock Foundational Concepts",
    issuer: "Google",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "29744806",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-5",
    title: "Gen AI: Beyond the Chatbot",
    issuer: "Google",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "29741158",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-13",
    title: "Introduction to Generative AI",
    issuer: "Google",
    year: "2025",
    issuedDate: "Nov 2025",
    credentialId: "20108803",
    isBadge: true,
    category: "Google Badges"
  },
  {
    id: "cert-6",
    title: "TCS iON Career Edge - Generative AI Essentials",
    issuer: "Tata Consultancy Services",
    year: "2026",
    issuedDate: "Nov 2026",
    credentialId: "8766-34189612-1016",
    category: "Coursera & Technical"
  },
  {
    id: "cert-7",
    title: "Information Security Analyst",
    issuer: "nasscom",
    year: "2026",
    issuedDate: "Oct 2026",
    category: "Coursera & Technical"
  },
  {
    id: "cert-8",
    title: "Mastering Power BI: Data Analysis and Dashboard Creation",
    issuer: "National Skill Development Corporation",
    year: "2026",
    issuedDate: "Oct 2026",
    category: "Coursera & Technical"
  },
  {
    id: "cert-9",
    title: "Yuva AI for All",
    issuer: "NIELIT",
    year: "2026",
    issuedDate: "Sep 2026",
    category: "Badges & Honors"
  },
  {
    id: "cert-10",
    title: "AI Appreciate Badge - AI For All",
    issuer: "Central Board of Secondary Education (CBSE)",
    year: "2026",
    issuedDate: "Sep 2026",
    credentialId: "U2FsdGVkX1p1L2u3SZXUHW1nOSr7MmH3wq8TBbut3KTc8a3Iwe1Q2u3A4l",
    isBadge: true,
    category: "Badges & Honors"
  },
  {
    id: "cert-11",
    title: "AI Aware Badge - AI For All",
    issuer: "Intel",
    year: "2026",
    issuedDate: "Sep 2026",
    credentialId: "U2FsdGVkX18TmR3dNULvAwVACSs1L2a3S4hvoc4SYj2f4pNevJMe1Q2u3A4l",
    isBadge: true,
    category: "Badges & Honors"
  },
  {
    id: "cert-12",
    title: "One Million Prompters",
    issuer: "Dubai Future Foundation",
    year: "2026",
    issuedDate: "Aug 2026",
    skills: ["Prompt Engineering", "Generative AI"],
    category: "Coursera & Technical"
  },
  {
    id: "cert-14",
    title: "Certificate of Appreciation",
    issuer: "Kerala Development and Innovation Strategic Council (K-DISC)",
    year: "2025",
    issuedDate: "Jan 2025",
    category: "Badges & Honors"
  },
  {
    id: "cert-16",
    title: "Participant — NASA International Space Apps Challenge",
    issuer: "NASA International Space Apps Challenge",
    year: "2024",
    issuedDate: "Oct 2024",
    skills: ["Problem Solving", "Critical Thinking"],
    category: "Badges & Honors"
  },
  {
    id: "cert-17",
    title: "Certificate of Appreciation",
    issuer: "Kerala Development and Innovation Strategic Council (K-DISC)",
    year: "2024",
    issuedDate: "Sep 2024",
    skills: ["Teamwork"],
    category: "Badges & Honors"
  },
  {
    id: "cert-18",
    title: "OpenAI Generative Pre-trained Transformer 3 (GPT-3) for Developers",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-19",
    title: "Computer Vision 101",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-20",
    title: "Introduction to Artificial Intelligence",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-21",
    title: "Introduction to Deep Learning",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-22",
    title: "Introduction to Natural Language Processing",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-23",
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-24",
    title: "Introduction to Robotic Process Automation",
    issuer: "Infosys Springboard",
    year: "2024",
    issuedDate: "Aug 2024",
    category: "Infosys Springboard"
  },
  {
    id: "cert-28",
    title: "Dimensionality Reduction using an Autoencoder in Python",
    issuer: "Coursera",
    year: "2024",
    issuedDate: "Jan 2024",
    category: "Coursera & Technical"
  },
  {
    id: "cert-29",
    title: "Build a Machine Learning Image Classifier with Python",
    issuer: "Coursera",
    year: "2023",
    issuedDate: "Oct 2023",
    category: "Coursera & Technical"
  },
  {
    id: "cert-30",
    title: "Advanced Office Automation",
    issuer: "KELTRON Advanced Studies",
    year: "2023",
    issuedDate: "Oct 2023",
    credentialId: "0002728/2023-2024",
    skills: ["Microsoft Office", "Microsoft PowerPoint"],
    category: "Coursera & Technical"
  },
  {
    id: "cert-31",
    title: "Self Driving Electric Vehicles",
    issuer: "TECHMAGHI",
    year: "2023",
    issuedDate: "Jan 2023",
    category: "Coursera & Technical"
  },
  {
    id: "cert-32",
    title: "Embedded System and Hardware Design",
    issuer: "MES College Erumely",
    year: "2021",
    issuedDate: "Jun 2021",
    category: "Coursera & Technical"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "LoRA Based Smart Agriculture and Monitoring System",
    category: "IoT & Hardware",
    description: "A LoRa-based smart agriculture monitoring system that helps farmers keep an eye on their fields from a distance. It uses sensors to check things like soil moisture and temperature and sends this information wirelessly over long distances.",
    technologies: ["LoRa", "Arduino", "Sensors", "Wireless Communication", "IoT"],
    keyFunctionalities: [
      "Wireless long-distance sensor data transmission",
      "Soil moisture and temperature real-time tracking",
      "Optimized data logging for remote agricultural fields",
      "Actionable insights for precision irrigation and crop-care"
    ],
    githubUrl: "https://github.com/anaakhaa/project-_1",
    highlights: "Enables robust remote telemetry for smart farming in off-grid agricultural zones."
  },
  {
    id: "project-2",
    title: "Real-Time Air Pollution Monitoring and Prediction Using Machine Learning",
    category: "IoT & Hardware",
    description: "A real-time air pollution monitoring and prediction project using gas sensors and machine learning. It collects live data from various gas sensors, preprocesses the information and uses machine learning techniques to predict pollution levels.",
    technologies: ["Arduino", "Python", "Machine Learning", "Data Processing", "Gas Sensors"],
    keyFunctionalities: [
      "Live multi-gas sensor data acquisition via Arduino",
      "Robust data preprocessing and feature engineering in Python",
      "Machine learning models trained to forecast pollution levels",
      "Environmental monitoring and trend analysis dashboard"
    ],
    githubUrl: "https://github.com/anaakhaa/project_2"
  },
  {
    id: "project-3",
    title: "RFID Based Bus Monitoring System Using Flask App",
    category: "Full-Stack & Web",
    description: "An RFID-based bus monitoring system developed for automatic passenger counting and real-time bus location monitoring, recognized as a District and State Winner in K-DISC's Young Innovators Programme.",
    technologies: ["RFID", "Flask", "Python", "Sensor Integration", "Web Dashboard"],
    keyFunctionalities: [
      "Automatic passenger counting via RFID tag scans",
      "Real-time bus tracking and location telemetry",
      "Flask web application to analyze and display sensor data",
      "Award-winning collaborative design (K-DISC Young Innovators Winner)"
    ],
    githubUrl: "https://github.com/anaakhaa/project_3",
    highlights: "District & State Winner in K-DISC's Young Innovators Programme."
  },
  {
    id: "project-4",
    title: "Smart Resume Analyser Using NLP and Machine Learning",
    category: "AI & NLP",
    description: "An NLP-based resume analysis application that compares resumes against job descriptions, identifies relevant skills and calculates matching scores using advanced machine learning algorithms.",
    technologies: ["Python", "Streamlit", "spaCy", "Scikit-learn", "NLP", "TF-IDF", "Random Forest"],
    keyFunctionalities: [
      "Resume and job-description semantic comparison",
      "TF-IDF vectorization and cosine similarity scoring",
      "Random Forest regression model for applicant screening predictions",
      "Dual dashboards for Applicants and Companies with skill-gap analysis"
    ],
    githubUrl: "https://github.com/anaakhaa/project-7"
  },
  {
    id: "project-5",
    title: "ContextIQ: Advanced Framework for Contextual Analysis & Risk Detection",
    category: "AI & NLP",
    description: "An advanced context-aware NLP system designed to analyze and interpret text using multiple linguistic and contextual indicators, fine-tuning transformer models for sentiment, irony, and harm scoring.",
    featured: true,
    technologies: ["Python", "BERT", "RoBERTa", "Hugging Face Transformers", "Stanza", "NLP", "Streamlit"],
    keyFunctionalities: [
      "Sentiment, emotion, irony, and hate-speech multi-task detection",
      "Fine-tuned BERT & RoBERTa transformer models",
      "Novel Contextual Harm Score combining irony and sentiment metrics",
      "Stanford Stanza NLP toolkit integration for NER and POS tagging",
      "Interactive Streamlit dashboard with Excel data export"
    ],
    githubUrl: "https://github.com/anaakhaa/project-8",
    highlights: "Featured AI project equipped with custom Contextual Harm scoring and Transformer models."
  },
  {
    id: "project-6",
    title: "QuadBite: Hyperlocal Campus Food & Tiffin Delivery Platform",
    category: "Full-Stack & Web",
    description: "A hyperlocal, three-sided food delivery and peer-runner logistics platform designed for the 40-acre Saintgits campus, built as a capstone project aligned with Google's Generative AI Leader Certification.",
    featured: true,
    technologies: ["Google AI Studio", "React", "TypeScript", "Firebase", "Cloud Firestore", "Google Maps Platform"],
    keyFunctionalities: [
      "Real-time three-sided synchronization for Students, Runners, and Kitchen Partners",
      "Class-break order batching for high-throughput campus demand",
      "Interactive Google Maps custom pin drops and live runner routing",
      "Shared group/hostel carts with automated UPI split calculations",
      "Campus Meal Wallet and reusable steel tiffin sustainability incentives",
      "Fail-closed Cloud Firestore security governance"
    ],
    githubUrl: "https://github.com/anaakhaa/QUADBITE",
    highlights: "Capstone project aligned with Google's Generative AI Leader Certification."
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "University 3rd Rank Holder",
    organization: "Master of Science in Artificial Intelligence",
    description: "Achieved 3rd overall university rank for exceptional academic excellence during postgraduate studies at Saintgits College.",
    badge: "Academic Honor"
  },
  {
    title: "University 7th Rank Holder",
    organization: "Bachelor of Science in Electronics",
    description: "Secured 7th overall university rank in undergraduate electronics studies at College of Applied Sciences (CAS).",
    badge: "Academic Honor"
  },
  {
    title: "District & State Winner",
    organization: "K-DISC Young Innovators Programme",
    description: "Recognized at both district and state levels for collaborative development of the RFID-Based Bus Monitoring System.",
    badge: "Innovation Award"
  },
  {
    title: "NASA Space Apps Challenge 2024",
    organization: "NASA International Space Apps",
    description: "Participated in the rigorous 36-hour global hackathon building innovative space-data-driven solutions.",
    badge: "Global Hackathon"
  },
  {
    title: "IHRD THARANG'23 Finalist",
    organization: "National Level Techno Cultural Fest",
    description: "Exhibited advanced hardware-software integration project at the national-level project expo.",
    badge: "Project Expo"
  },
  {
    title: "National Service Scheme (NSS) Unit Leader",
    organization: "NSS India",
    description: "Led community welfare initiatives, leadership camps, and social service campaigns as unit leader.",
    badge: "Leadership"
  }
];
