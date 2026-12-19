import type { Bilingual } from "@/lib/i18n";

export const personalInfo = {
  name: "Mohamed Amine Ziani",
  shortName: "Amine Ziani",
  title: {
    fr: "Étudiant Ingénieur ENSEEIHT",
    en: "Engineering Student at ENSEEIHT",
  } as Bilingual,
  subtitle: {
    fr: "Architecture des Ordinateurs et Réseaux (ASR)",
    en: "Computer Architecture & Networks (ASR)",
  } as Bilingual,
  description: {
    fr: "Étudiant ingénieur en 2ème année à l'ENSEEIHT, filière Architecture des Ordinateurs et Réseaux (ASR), issu des CPGE scientifiques au Maroc. Rigoureux et passionné par le développement logiciel, les systèmes/réseaux et l'IA.",
    en: "2nd-year engineering student at ENSEEIHT, majoring in Computer Architecture & Networks (ASR), coming from scientific preparatory classes (CPGE) in Morocco. Rigorous and passionate about software development, systems/networks, and AI.",
  } as Bilingual,
  email: "medamine.ziani85@gmail.com",
  phone: "+33 7 73 96 39 17",
  address: "Toulouse, France",
  linkedin: "linkedin.com/in/mohamed-amine-ziani",
  linkedinUrl: "https://www.linkedin.com/in/mohamed-amine-ziani",
  github: "github.com/medamineziani",
  githubUrl: "https://github.com/medamineziani",
  availability: {
    fr: "Stage de 2 mois entre juin et septembre 2027",
    en: "2-month internship between June and September 2027",
  } as Bilingual,
};

export const education = [
  {
    school: { fr: "ENSEEIHT · INP", en: "ENSEEIHT · INP" } as Bilingual,
    location: { fr: "Toulouse, France", en: "Toulouse, France" } as Bilingual,
    degree: {
      fr: "2ème année Ingénieur - Architecture des Ordinateurs et Réseaux (ASR)",
      en: "2nd Year Engineering - Computer Architecture & Networks (ASR)",
    } as Bilingual,
    period: { fr: "2026 - Présent", en: "2026 - Present" } as Bilingual,
    description: {
      fr: "Architecture des systèmes, réseaux, systèmes d'exploitation, sécurité informatique",
      en: "Systems architecture, networks, operating systems, computer security",
    } as Bilingual,
    icon: "GraduationCap",
  },
  {
    school: { fr: "ENSEEIHT · INP", en: "ENSEEIHT · INP" } as Bilingual,
    location: { fr: "Toulouse, France", en: "Toulouse, France" } as Bilingual,
    degree: {
      fr: "1ère année Ingénieur - Sciences du Numérique",
      en: "1st Year Engineering - Digital Sciences",
    } as Bilingual,
    period: { fr: "2025 - 2026", en: "2025 - 2026" } as Bilingual,
    description: {
      fr: "Algorithmique, programmation, bases de données, réseaux, systèmes d'exploitation",
      en: "Algorithms, programming, databases, networks, operating systems",
    } as Bilingual,
    icon: "GraduationCap",
  },
  {
    school: {
      fr: "CPGE Scientifique",
      en: "Scientific Preparatory Classes (CPGE)",
    } as Bilingual,
    location: { fr: "Maroc", en: "Morocco" } as Bilingual,
    degree: {
      fr: "Classes Préparatoires aux Grandes Écoles",
      en: "Preparatory Classes for Engineering Schools",
    } as Bilingual,
    period: { fr: "2023 - 2025", en: "2023 - 2025" } as Bilingual,
    description: {
      fr: "Mathématiques, Physique, Informatique - Préparation aux concours des grandes écoles",
      en: "Mathematics, Physics, Computer Science - Preparation for engineering school entrance exams",
    } as Bilingual,
    icon: "BookOpen",
  },
  {
    school: {
      fr: "Baccalauréat Sciences Mathématiques B",
      en: "Baccalaureate, Mathematical Sciences B",
    } as Bilingual,
    location: { fr: "Maroc", en: "Morocco" } as Bilingual,
    degree: { fr: "Mention Bien", en: "With Honors" } as Bilingual,
    period: { fr: "2023", en: "2023" } as Bilingual,
    description: { fr: "", en: "" } as Bilingual,
    icon: "Award",
  },
];

export type ProjectCategory = "ai" | "agents" | "apps" | "data" | "network" | "hardware" | "systems" | "cloud" | "cyber";

export interface Project {
  title: Bilingual;
  organization: Bilingual;
  year: string;
  description: Bilingual;
  tags: string[];
  icon: string;
  categories: ProjectCategory[];
  githubUrl: string | null;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: { fr: "Chaîne DevSecOps Kubernetes & Azure", en: "DevSecOps Pipeline: Kubernetes & Azure" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "API Python livrée par une chaîne DevSecOps complète : pipeline CI qui bloque les vulnérabilités corrigeables (Trivy, bandit), image durcie, déploiement automatique sur Kubernetes (Pod Security restricted, NetworkPolicies, secrets) avec tests de fumée, et infrastructure Azure (AKS, ACR, Key Vault) décrite en Terraform avec authentification Entra ID, autoscaling borné et tags de coûts. Le Terraform est validé mais pas encore déployé sur Azure.",
      en: "Python API delivered through a full DevSecOps chain: CI pipeline that blocks fixable vulnerabilities (Trivy, bandit), hardened image, automatic Kubernetes deployment (Pod Security restricted, NetworkPolicies, secrets) with smoke tests, and Azure infrastructure (AKS, ACR, Key Vault) described in Terraform with Entra ID authentication, bounded autoscaling and cost tags. The Terraform is validated but not yet deployed on Azure.",
    },
    tags: ["Docker", "Kubernetes", "Terraform", "Azure", "GitHub Actions", "Trivy"],
    icon: "Cloud",
    categories: ["cloud", "cyber"],
    githubUrl: "https://github.com/medamineziani/devsecops-k8s-azure",
  },
  {
    title: { fr: "Minishell : interpréteur de commandes", en: "Minishell: Command Interpreter" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Shell Unix simplifié en C sur les primitives POSIX : exécution de commandes avec fork/execvp/waitpid, commandes internes (cd, pwd, help, exit), pipelines multi-commandes, redirections <, > et >>, exécution en arrière-plan avec & et récupération des processus via SIGCHLD, gestion de SIGINT/SIGQUIT, guillemets et échappements. Compilé en -Wall -Wextra -Werror.",
      en: "Simplified Unix shell in C on POSIX primitives: command execution with fork/execvp/waitpid, built-ins (cd, pwd, help, exit), multi-command pipelines, <, > and >> redirections, background jobs with & and SIGCHLD reaping, SIGINT/SIGQUIT handling, quoting and escapes. Built with -Wall -Wextra -Werror.",
    },
    tags: ["C", "POSIX", "fork/exec", "Pipes", "Signaux", "Linux"],
    icon: "Terminal",
    categories: ["systems"],
    githubUrl: "https://github.com/medamineziani/minishell",
  },
  {
    title: { fr: "Contrôleur SPI pour joystick sur FPGA", en: "SPI Joystick Controller on FPGA" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Maître SPI en VHDL pour lire un joystick Digilent Pmod JSTK depuis une carte Nexys 4 DDR : composant d'échange d'un octet (automate à états), maître de trames de 3 octets avec banc de test, puis maître de trames de 5 octets décodant les axes X/Y sur 10 bits et 3 boutons, avec commande des LED et temporisations de protocole.",
      en: "VHDL SPI master reading a Digilent Pmod JSTK joystick from a Nexys 4 DDR board: single-byte exchange component (state machine), 3-byte frame master with testbench, then a 5-byte frame master decoding 10-bit X/Y axes and 3 buttons, with LED control and protocol timing.",
    },
    tags: ["VHDL", "FPGA", "SPI", "Nexys 4 DDR", "Automates à états", "GHDL"],
    icon: "Cpu",
    categories: ["hardware"],
    githubUrl: "https://github.com/medamineziani/fpga-joystick-spi",
  },
  {
    title: { fr: "Medora : SaaS de gestion de cabinet médical", en: "Medora: Medical Practice SaaS" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "SaaS multi-cabinets : dossiers patients, agenda, prise de rendez-vous en ligne, facturation, analytics et rappels WhatsApp/SMS/e-mail. Isolation des données par cabinet (multi-tenant), rôles Titulaire/Médecin/Secrétaire, authentification Auth.js, recherche instantanée PostgreSQL (pg_trgm), déploiement Vercel + Neon.",
      en: "Multi-practice SaaS: patient records, scheduling, online booking, billing, analytics, and WhatsApp/SMS/e-mail reminders. Per-practice data isolation (multi-tenant), Owner/Doctor/Secretary roles, Auth.js authentication, PostgreSQL instant search (pg_trgm), deployed on Vercel + Neon.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Multi-tenant", "Tailwind"],
    icon: "Stethoscope",
    categories: ["apps", "data"],
    githubUrl: null,
  },
  {
    title: { fr: "Cabinet Dentaire : application desktop", en: "Dental Clinic Desktop App" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Application Windows hors-ligne de gestion de cabinet dentaire dérivée de Medora : données 100 % locales (SQLite), architecture Electron sécurisée (processus principal isolé, IPC validé par Zod, verrouillage automatique de session), permissions par rôle, sauvegarde/restauration, 22 tests d'intégration et tests E2E, installateur Windows.",
      en: "Offline Windows dental-clinic management app derived from Medora: fully local data (SQLite), hardened Electron architecture (isolated main process, Zod-validated IPC, automatic session lock), role permissions, backup/restore, 22 integration tests plus E2E tests, Windows installer.",
    },
    tags: ["Electron", "React", "TypeScript", "Prisma", "SQLite", "Zod", "Vitest"],
    icon: "Monitor",
    categories: ["apps"],
    githubUrl: "https://github.com/medamineziani/cabinet-dentaire-desktop",
  },
  {
    title: { fr: "Caisse : application de point de vente", en: "Caisse: Point-of-Sale App" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Application de caisse multi-magasins : sessions de caisse, ventes, produits et catégories, stocks par magasin avec mouvements, clients, fournisseurs, rapports avec graphiques, gestion des utilisateurs par rôle et journal d'audit.",
      en: "Multi-store point-of-sale app: cash sessions, sales, products and categories, per-store stock with movements, clients, suppliers, chart-based reports, role-based user management, and an audit log.",
    },
    tags: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Recharts", "Tailwind"],
    icon: "Store",
    categories: ["apps"],
    githubUrl: "https://github.com/medamineziani/caisse",
  },
  {
    title: { fr: "Deadlift AI", en: "Deadlift AI" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Analyse vidéo en temps réel du mouvement de deadlift : estimation de pose (YOLO11), calcul des angles articulaires, suivi de la trajectoire de la barre, et rapport de coaching PDF généré par l'API Claude.",
      en: "Real-time deadlift video analysis: pose estimation (YOLO11), joint-angle computation, barbell trajectory tracking, and an AI-generated (Claude API) PDF coaching report.",
    },
    tags: ["Python", "OpenCV", "YOLO", "IA", "Computer Vision"],
    icon: "Dumbbell",
    categories: ["ai"],
    githubUrl: "https://github.com/medamineziani/deadlift-ai",
  },
  {
    title: {
      fr: "PowerForm AI",
      en: "PowerForm AI",
    },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "MVP SaaS complet d'analyse vidéo de powerlifting par IA : authentification et base de données Supabase, paiements Stripe, analyse par l'API Claude et génération de rapports PDF, déployé sur Vercel.",
      en: "Full SaaS MVP for AI-powered powerlifting video analysis: Supabase auth & database, Stripe payments, Claude API analysis, and PDF report generation — deployed on Vercel.",
    },
    tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "Claude API", "Tailwind"],
    icon: "LineChart",
    categories: ["ai", "apps"],
    githubUrl: "https://github.com/medamineziani/powerform-ai",
  },
  {
    title: {
      fr: "Contrôle Qualité Vidéo des Palettes",
      en: "Pallet Video Quality Control",
    },
    organization: { fr: "Stage AGRIDATA CONSULTING · PackOne", en: "AGRIDATA CONSULTING Internship · PackOne" },
    year: "2026",
    description: {
      fr: "PoC Python/OpenCV développé lors d'un stage Industrie 4.0 chez AGRIDATA CONSULTING (équipe PackOne) : contrôle automatisé de la hauteur et du nombre de couches de cartons d'une palette à partir d'une caméra en plongée sur la ligne de palettisation, validé par rapport à une configuration de référence par type de palette.",
      en: "Python/OpenCV PoC built during an Industry 4.0 internship at AGRIDATA CONSULTING (PackOne team): automated control of pallet height and carton-layer count from an overhead camera on the palletizing line, validated against a reference pallet-type configuration.",
    },
    tags: ["Python", "OpenCV", "Vision par ordinateur", "Industrie 4.0", "Tests unitaires"],
    icon: "ScanEye",
    categories: ["ai"],
    githubUrl: "https://github.com/medamineziani/palette-vision-qc",
  },
  {
    title: {
      fr: "Simulateur IoT & Routage Réseau",
      en: "IoT Simulator & Network Routing",
    },
    organization: { fr: "Stage AGRIDATA CONSULTING · PackOne", en: "AGRIDATA CONSULTING Internship · PackOne" },
    year: "2026",
    description: {
      fr: "Projet réalisé lors du même stage : simulateur client/serveur Python/C (sockets TCP/IP) d'une balance industrielle et d'un scanner de palettes, et conception de l'infrastructure réseau cible sous Cisco Packet Tracer (segmentation VLAN, routage dynamique OSPF, politique QoS pour prioriser le trafic de pesée temps réel) pour une station de conditionnement.",
      en: "Project built during the same internship: a Python/C client-server simulator (TCP/IP sockets) for an industrial scale and pallet scanner, plus the target network design in Cisco Packet Tracer (VLAN segmentation, OSPF dynamic routing, QoS policy prioritizing real-time weighing traffic) for a packaging station.",
    },
    tags: ["Python", "C", "TCP/IP", "Sockets", "Cisco Packet Tracer", "VLAN", "OSPF", "QoS"],
    icon: "Network",
    categories: ["network"],
    githubUrl: "https://github.com/medamineziani/iot-weighing-network-sim",
  },
  {
    title: { fr: "Fruizy", en: "Fruizy" },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Landing page marketing pour Fruizy, une marque de smoothies aux fruits congelés (Agadir, Maroc). Site vitrine mono-page en HTML/CSS pur, orienté conversion vers la commande WhatsApp.",
      en: "Marketing landing page for Fruizy, a frozen-fruit smoothie brand (Agadir, Morocco). Single-page vanilla HTML/CSS site optimized for WhatsApp-order conversion.",
    },
    tags: ["HTML5", "CSS3", "SEO", "Design responsive"],
    icon: "ShoppingBag",
    categories: ["apps"],
    githubUrl: "https://github.com/medamineziani/fruizy",
  },
  {
    title: {
      fr: "Agent IA de recherche de logement",
      en: "AI Apartment-Search Agent",
    },
    organization: { fr: "Projet personnel", en: "Personal project" },
    year: "2026",
    description: {
      fr: "Agent piloté par Claude qui surveille Leboncoin, SeLoger et BienIci pour une recherche de logement, rédige des messages de candidature personnalisés, et ne les envoie qu'après validation humaine explicite. Pilotage du navigateur via l'extension Claude in Chrome et exécution planifiée.",
      en: "Claude-powered agent that monitors Leboncoin, SeLoger, and BienIci for an apartment search, drafts personalized application messages, and only sends them after explicit human approval. Browser automation via the Claude in Chrome extension with scheduled runs.",
    },
    tags: ["Claude Agent SDK", "Automatisation", "Claude in Chrome", "Tâches planifiées"],
    icon: "Home",
    categories: ["agents"],
    githubUrl: null,
  },
  {
    title: {
      fr: "Laboratoire de Cybersécurité",
      en: "Cybersecurity Lab",
    },
    organization: { fr: "Auto-formation", en: "Self-study" },
    year: "2026",
    description: {
      fr: "Environnement de pentest personnel (VM Kali Linux + cible Ubuntu, VirtualBox) pour l'auto-formation aux tests d'intrusion : reconnaissance, exploitation et post-exploitation dans un cadre isolé et légal.",
      en: "Personal pentesting environment (Kali Linux VM + Ubuntu target, VirtualBox) for self-study in penetration testing: reconnaissance, exploitation, and post-exploitation in an isolated, legal setting.",
    },
    tags: ["Kali Linux", "VirtualBox", "Pentest", "Auto-formation"],
    icon: "Shield",
    categories: ["cyber"],
    githubUrl: null,
  },
];

export interface Internship {
  role: Bilingual;
  company: string;
  companyType: Bilingual;
  period: Bilingual;
  location: Bilingual;
  summary: Bilingual;
  highlights: Bilingual[];
  skillTag: Bilingual;
}

export const internships: Internship[] = [
  {
    role: { fr: "Ingénieur Informatique", en: "Computer Engineer" },
    company: "AGRIDATA CONSULTING",
    companyType: { fr: "Stage", en: "Internship" },
    period: { fr: "Juil. 2026 · 3 mois", en: "Jul 2026 · 3 mos" },
    location: { fr: "Région d'Agadir · Hybride", en: "Agadir Metropolitan Area · Hybrid" },
    summary: {
      fr: "Stage de fin de première année à l'ENSEEIHT, sur deux projets Industrie 4.0 combinant programmation système, réseaux et vision par ordinateur au sein de l'équipe PackOne.",
      en: "End-of-first-year internship at ENSEEIHT, working on two Industry 4.0 projects combining systems programming, networking, and computer vision within the PackOne team.",
    },
    highlights: [
      {
        fr: "Simulateur IoT industriel en Python/C : simulation continue d'une balance industrielle et d'un scanner de palettes (poids brut, identifiant de contenant) via sockets TCP/IP, en architecture client/serveur.",
        en: "Built an IoT industrial weighing simulator in Python/C: continuous simulation of an industrial scale and a pallet scanner (gross weight, container ID) over TCP/IP sockets, in a client/server architecture.",
      },
      {
        fr: "Conception de l'infrastructure réseau cible d'une station de conditionnement sous Cisco Packet Tracer : segmentation VLAN, routage dynamique OSPF et politique QoS pour prioriser le trafic de pesée temps réel.",
        en: "Designed the target network infrastructure of a packaging station in Cisco Packet Tracer: VLAN segmentation, OSPF dynamic routing, and a QoS policy to prioritize real-time weighing traffic.",
      },
      {
        fr: "Développement d'un prototype d'analyse vidéo (PoC) en Python/OpenCV : contrôle automatisé de la conformité et de l'intégrité des palettes (hauteur, nombre de couches de cartons) à partir d'une caméra en plongée, validé par rapport à une configuration de référence par type de palette.",
        en: "Developed a video analysis prototype (PoC) in Python/OpenCV: automated control of pallet conformity and integrity (height, number of carton layers) from an overhead camera feed, validated against a reference pallet-type configuration.",
      },
    ],
    skillTag: { fr: "Ingénierie", en: "Engineering" },
  },
  {
    role: {
      fr: "Ingénieur Réseaux IT",
      en: "Information Technology Network Engineer",
    },
    company: "FIRST COMPÉTENCE",
    companyType: { fr: "Stage", en: "Internship" },
    period: { fr: "Juin 2026 · 1 mois", en: "Jun 2026 · 1 mo" },
    location: { fr: "Agadir · Sur site", en: "Agadir · On-site" },
    summary: {
      fr: "Travail sur l'infrastructure IT et l'administration réseau : analyse de l'architecture réseau, adressage IP, VLANs, configuration DHCP/DNS, dépannage et sécurité réseau. Contribution à la documentation et à l'optimisation de l'infrastructure IT de l'entreprise.",
      en: "Worked on IT infrastructure and network administration, including network architecture analysis, IP addressing, VLANs, DHCP/DNS configuration, troubleshooting, and network security. Contributed to documenting and optimizing the company's IT infrastructure.",
    },
    highlights: [],
    skillTag: { fr: "Réseaux", en: "Networking" },
  },
];

export const responsibilities = [
  {
    role: {
      fr: "Responsable BDE (Bureau des Élèves)",
      en: "BDE Lead (Student Union)",
    } as Bilingual,
    organization: { fr: "CPGE", en: "CPGE" } as Bilingual,
    period: { fr: "2023 - 2025", en: "2023 - 2025" } as Bilingual,
    description: {
      fr: "Animation d'ateliers maths/informatique pour 10-20 participants, création de supports pédagogiques, coordination d'événements.",
      en: "Ran math/CS workshops for 10-20 participants, created educational materials, and coordinated events.",
    } as Bilingual,
    icon: "Users",
  },
  {
    role: { fr: "Délégué de Classe", en: "Class Representative" } as Bilingual,
    organization: { fr: "CPGE", en: "CPGE" } as Bilingual,
    period: { fr: "2023 - 2025", en: "2023 - 2025" } as Bilingual,
    description: {
      fr: "Représentation étudiante auprès de l'administration, médiation et suivi des demandes collectives.",
      en: "Represented students to the administration, mediated issues, and followed up on collective requests.",
    } as Bilingual,
    icon: "UserCheck",
  },
];

export const skills = {
  languages: [
    { name: "Python", level: 90 },
    { name: "C", level: 85 },
    { name: "Java", level: 80 },
    { name: "Ada", level: 60 },
    { name: "SQL", level: 75 },
  ],
  webData: [
    { name: "HTML/CSS", level: 85 },
    { name: "Matlab", level: 70 },
    { name: "Pandas", level: 80 },
    { name: "NumPy", level: 80 },
  ],
  aiVision: [
    { name: "OpenCV", level: 85 },
    { name: "MediaPipe", level: 80 },
    { name: "HMM", level: 75 },
    { name: "MFCC", level: 70 },
  ],
  tools: ["Git", "Linux", "VS Code", "Docker", "LaTeX"],
  methods: {
    fr: ["POO", "Tests Unitaires", "Modularité", "Agile", "Revue de Code"],
    en: ["OOP", "Unit Testing", "Modularity", "Agile", "Code Review"],
  } as { fr: string[]; en: string[] },
};

export const languages = [
  { name: { fr: "Français", en: "French" } as Bilingual, level: { fr: "Langue maternelle", en: "Native" } as Bilingual, dots: 5 },
  { name: { fr: "Anglais", en: "English" } as Bilingual, level: { fr: "Courant", en: "Fluent" } as Bilingual, dots: 4 },
  { name: { fr: "Arabe", en: "Arabic" } as Bilingual, level: { fr: "Courant", en: "Fluent" } as Bilingual, dots: 5 },
  { name: { fr: "Tamazight", en: "Tamazight" } as Bilingual, level: { fr: "Courant", en: "Fluent" } as Bilingual, dots: 5 },
];

export const interests = [
  { name: { fr: "LeetCode", en: "LeetCode" } as Bilingual, icon: "Terminal" },
  { name: { fr: "Codeforces", en: "Codeforces" } as Bilingual, icon: "Trophy" },
  { name: { fr: "Veille IA", en: "AI Trends" } as Bilingual, icon: "Brain" },
  { name: { fr: "Open Source", en: "Open Source" } as Bilingual, icon: "Github" },
  { name: { fr: "Powerlifting", en: "Powerlifting" } as Bilingual, icon: "Dumbbell" },
  { name: { fr: "Natation", en: "Swimming" } as Bilingual, icon: "Waves" },
  { name: { fr: "Football", en: "Football" } as Bilingual, icon: "Goal" },
  { name: { fr: "Sciences", en: "Science" } as Bilingual, icon: "Atom" },
];

export const softSkills: Bilingual[] = [
  { fr: "Rigueur", en: "Rigor" },
  { fr: "Autonomie", en: "Autonomy" },
  { fr: "Esprit d'équipe", en: "Teamwork" },
  { fr: "Curiosité", en: "Curiosity" },
  { fr: "Adaptabilité", en: "Adaptability" },
  { fr: "Communication", en: "Communication" },
];
