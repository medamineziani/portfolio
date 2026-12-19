import type { Bilingual } from "@/lib/i18n";

/**
 * Data of the "PPP" section (ENSEEIHT e-portfolio framework, CAM course).
 * Role models and mobility projects match what is said in the elevator pitch video.
 */
export const careerCvs = [
  { lang: "fr", label: { fr: "CV en français", en: "CV in French" } as Bilingual, file: "cv/CV_Mohamed_Amine_Ziani_FR.pdf" },
  { lang: "en", label: { fr: "CV en anglais", en: "CV in English" } as Bilingual, file: "cv/CV_Mohamed_Amine_Ziani_EN.pdf" },
];

/** Embeddable URL of the 2-3 min English elevator pitch. */
export const pitchVideoUrl: string | null =
  "https://drive.google.com/file/d/1yznRxuIinukpWABixfUGBDzx7dCqTct6/preview";

export interface RoleModel {
  name: string;
  jobTitle: Bilingual;
  path: Bilingual;
  takeaway: Bilingual;
  mentor?: boolean;
  sourceUrl?: string;
  sourceLabel?: Bilingual;
}

/** The 3 role models I spoke with (as presented in the pitch video). "takeaway" is my own analysis. */
export const roleModels: RoleModel[] = [
  {
    name: "Rachid Rabih",
    mentor: true,
    jobTitle: {
      fr: "Managing Director, Head of Quants R&D, Global Markets Americas, Société Générale CIB (New York)",
      en: "Managing Director, Head of Quants R&D, Global Markets Americas, Société Générale CIB (New York)",
    },
    path: {
      fr: "Ingénieur diplômé de CentraleSupélec (1997-2000) avec un master en finance à Paris-Sorbonne, il a été quant chez Proof9, Société Générale et Thomson Reuters, puis à Londres, avant de diriger depuis 2011 la R&D quantitative des marchés financiers pour les Amériques, à New York. Il m'a raconté son passage de l'ingénierie technique à l'ingénierie financière.",
      en: "An engineer from CentraleSupélec (1997-2000) with a master's in finance from Paris-Sorbonne, he worked as a quant at Proof9, Société Générale and Thomson Reuters, then in London, before leading quantitative R&D for the Americas from New York since 2011. He told me about his move from technical engineering to financial engineering.",
    },
    takeaway: {
      fr: "J'ai beaucoup appris sur l'adaptation à de nouveaux défis : on peut partir d'une formation d'ingénieur et construire une carrière en finance.",
      en: "I learned a lot about adapting to new challenges: one can start from an engineering education and build a career in finance.",
    },
    sourceUrl: "https://www.linkedin.com/in/rrabih/",
    sourceLabel: { fr: "Profil LinkedIn (consulté le 19/12/2026)", en: "LinkedIn profile (accessed 19/12/2026)" },
  },
  {
    name: "Salim Quesri",
    jobTitle: {
      fr: "Diplômé de l'ENSEEIHT, ingénierie de l'IA et des données",
      en: "ENSEEIHT graduate, AI and data engineering",
    },
    path: {
      fr: "Diplômé de l'ENSEEIHT, il a construit une carrière réussie en IA et en ingénierie des données.",
      en: "An ENSEEIHT graduate, he built a successful career in AI and data engineering.",
    },
    takeaway: {
      fr: "L'IA et l'ingénierie des données sont des domaines qui me passionnent.",
      en: "AI and data engineering are fields I am passionate about.",
    },
  },
  {
    name: "Paul",
    jobTitle: {
      fr: "Diplômé de l'ENSEEIHT, fondateur de Creswer",
      en: "ENSEEIHT graduate, founder of Creswer",
    },
    path: {
      fr: "Diplômé de l'ENSEEIHT, il a créé Creswer, une plateforme qui met en relation des freelances et des entreprises.",
      en: "An ENSEEIHT graduate, he created Creswer, a platform that connects freelancers with companies.",
    },
    takeaway: {
      fr: "Son projet me motive beaucoup : je veux créer quelque chose de plus créatif encore.",
      en: "His project motivates me a lot: I want to create something even more creative.",
    },
  },
];

export interface MobilityProject {
  destination: Bilingual;
  host: Bilingual;
  goal: Bilingual;
  alignedWith?: string;
  tags?: string[];
}

/** The 3 international mobility projects presented in the pitch video. */
export const mobilityProjects: MobilityProject[] = [
  {
    destination: { fr: "Madrid, Espagne", en: "Madrid, Spain" },
    host: { fr: "Université de Madrid", en: "University of Madrid" },
    goal: {
      fr: "J'apprends actuellement l'espagnol : je veux vivre la culture sur place tout en améliorant mes compétences.",
      en: "I am currently learning Spanish: I want to experience the culture while improving my skills.",
    },
  },
  {
    destination: { fr: "Focke University", en: "Focke University" },
    host: {
      fr: "Université axée sur la technologie et l'innovation avancées",
      en: "University focused on advanced technology and innovation",
    },
    goal: {
      fr: "Me former dans un environnement tourné vers les technologies de pointe et l'innovation.",
      en: "Study in an environment focused on cutting-edge technology and innovation.",
    },
  },
  {
    destination: { fr: "Manchester, Royaume-Uni", en: "Manchester, United Kingdom" },
    host: { fr: "Manchester Metropolitan University", en: "Manchester Metropolitan University" },
    goal: {
      fr: "Explorer ses programmes en création de start-up et en innovation numérique.",
      en: "Explore its programmes in business start-up and digital innovation.",
    },
  },
];

export interface RoadmapStep {
  phase: Bilingual;
  period: Bilingual;
  text: Bilingual;
}

/** International roadmap (past, present, future), as asked in the CAM course. */
export const mobilityRoadmap: RoadmapStep[] = [
  {
    phase: { fr: "Passé", en: "Past" },
    period: { fr: "2023 – 2025", en: "2023 – 2025" },
    text: {
      fr: "Originaire d'Agadir (Maroc), classes préparatoires scientifiques au Maroc.",
      en: "From Agadir (Morocco), scientific preparatory classes in Morocco.",
    },
  },
  {
    phase: { fr: "Présent", en: "Present" },
    period: { fr: "2025 – aujourd'hui", en: "2025 – today" },
    text: {
      fr: "Étudiant international à l'ENSEEIHT (Toulouse) : je vis et j'étudie en France, loin de mon pays d'origine, en français et en anglais.",
      en: "International student at ENSEEIHT (Toulouse): I live and study in France, far from my home country, in French and English.",
    },
  },
  {
    phase: { fr: "Futur", en: "Future" },
    period: { fr: "Facultatif", en: "Optional" },
    text: {
      fr: "Madrid, Focke University et Manchester Metropolitan University, si une expérience supplémentaire sert mon projet.",
      en: "Madrid, Focke University and Manchester Metropolitan University, if an extra experience serves my project.",
    },
  },
];

export interface CivicActivity {
  title: Bilingual;
  text: Bilingual;
  sdgs: { n: number; label: Bilingual }[];
  skills: Bilingual[];
}

/** Civic engagement mapped to the UN Sustainable Development Goals (SDGs), with the skills developed. */
export const civicActivities: CivicActivity[] = [
  {
    title: { fr: "Bénévole à la Banque alimentaire (France)", en: "Volunteer at the Banque alimentaire (France)" },
    text: {
      fr: "Première participation bénévole à la Banque alimentaire, au service des personnes qui ont besoin d'aide alimentaire.",
      en: "First volunteer participation at the Banque alimentaire, serving people who need food assistance.",
    },
    sdgs: [
      { n: 2, label: { fr: "Faim zéro", en: "Zero hunger" } },
      { n: 12, label: { fr: "Consommation et production responsables", en: "Responsible consumption and production" } },
    ],
    skills: [
      { fr: "Esprit d'équipe", en: "Teamwork" },
      { fr: "Sens du service", en: "Sense of service" },
    ],
  },
  {
    title: { fr: "Responsable BDE : ateliers maths et informatique (CPGE)", en: "BDE lead: maths and computer science workshops (CPGE)" },
    text: {
      fr: "Ateliers pour 10 à 20 participants, supports pédagogiques et événements.",
      en: "Workshops for 10 to 20 participants, teaching materials and events.",
    },
    sdgs: [{ n: 4, label: { fr: "Éducation de qualité", en: "Quality education" } }],
    skills: [
      { fr: "Animation d'ateliers", en: "Running workshops" },
      { fr: "Supports pédagogiques", en: "Teaching materials" },
      { fr: "Coordination d'événements", en: "Event coordination" },
    ],
  },
];

/** Personal communications (interviews), cited as the course asks: name, personal communication, date. */
export const personalCommunications = [
  { name: "Rachid Rabih", year: "2026" },
  { name: "Salim Quesri", year: "2026" },
  { name: "Paul", year: "2026" },
];

export interface CarbonTrip {
  route: Bilingual;
  count: number;
  mode: Bilingual;
  kg: number;
}

/**
 * Estimated carbon footprint of the trips made while studying at ENSEEIHT (tourism or family visits, not study mobility).
 * Assumptions: round trips; plane for Agadir and Milan (great-circle distance + 95 km); train for trips within France.
 * Emission factors (indicative, ADEME): plane 0.187 kgCO2e/passenger.km (1000-3500 km) and 0.258 (under 1000 km), TGV 0.003.
 */
export const carbonTrips: CarbonTrip[] = [
  { route: { fr: "Toulouse – Agadir", en: "Toulouse – Agadir" }, count: 4, mode: { fr: "Avion", en: "Plane" }, kg: 2774 },
  { route: { fr: "Toulouse – Milan", en: "Toulouse – Milan" }, count: 1, mode: { fr: "Avion", en: "Plane" }, kg: 383 },
  { route: { fr: "Toulouse – Marseille", en: "Toulouse – Marseille" }, count: 1, mode: { fr: "Train", en: "Train" }, kg: 2 },
  { route: { fr: "Toulouse – Toulon", en: "Toulouse – Toulon" }, count: 1, mode: { fr: "Train", en: "Train" }, kg: 3 },
  { route: { fr: "Toulouse – Paris", en: "Toulouse – Paris" }, count: 1, mode: { fr: "Train", en: "Train" }, kg: 4 },
];
