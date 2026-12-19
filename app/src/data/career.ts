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
}

/** The 3 role models I spoke with (as presented in the pitch video). "takeaway" is my own analysis. */
export const roleModels: RoleModel[] = [
  {
    name: "Rachid Rabih",
    mentor: true,
    jobTitle: {
      fr: "Responsable à la Société Générale (États-Unis)",
      en: "Head at Société Générale (USA)",
    },
    path: {
      fr: "Il m'a raconté son passage de l'ingénierie technique à l'ingénierie financière.",
      en: "He told me about his move from technical engineering to financial engineering.",
    },
    takeaway: {
      fr: "J'ai beaucoup appris sur l'adaptation à de nouveaux défis.",
      en: "I learned a lot about adapting to new challenges.",
    },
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
    title: { fr: "Bénévole à la banque alimentaire", en: "Volunteer at the food bank" },
    text: {
      fr: "Engagement bénévole auprès d'une banque alimentaire, au service des personnes qui en ont besoin.",
      en: "Volunteer work at a food bank, serving people in need.",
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
