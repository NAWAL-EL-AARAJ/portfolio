/**
 * ─────────────────────────────────────────────────────────────
 *  FRENCH VERSION OF THE CONTENT.
 *  Same structure as portfolio.ts (TypeScript checks that nothing is missing).
 *  Links, dates, tags and photos come from portfolio.ts: only text is translated here.
 * ─────────────────────────────────────────────────────────────
 */

import { content as en, type Content } from './portfolio'

const project = (id: string) => {
  const p = en.projects.find((x) => x.id === id)
  if (!p) throw new Error(`Unknown project ${id}`)
  return p
}

export const contentFr: Content = {
  profile: {
    ...en.profile,
    title: 'Élève ingénieure en Big Data & Cloud Computing',
    tagline: 'Je conçois des pipelines de données, des modèles de machine learning et des assistants IA qui résolvent de vrais problèmes.',
    availability: 'Disponible pour un stage PFE de 6 mois — dès février 2027',
    location: 'Casablanca, Maroc',
    mobility: 'Mobile géographiquement',
    photoAlt: 'Portrait de Nawal El-aaraj',
  },

  about: {
    paragraphs: [
      'Élève ingénieure en dernière année de Génie Informatique (Big Data & Cloud Computing) à l’ENSET Mohammedia. Je conçois des applications full-stack (FastAPI, Spring Boot, React, Angular), des pipelines de données (Kafka, Spark, Airflow), des modèles de machine learning et des assistants LLM/RAG.',
      'Je recherche un stage de fin d’études de 6 mois en data science ou en développement logiciel intégrant l’IA, à partir du 1er février 2027. Mobile, sans contrainte géographique.',
    ],
    stats: [
      { value: '2', label: 'Stages' },
      { value: '6+', label: 'Projets' },
      { value: '10+', label: 'Certifications' },
      { value: '4', label: 'Langues' },
    ],
  },

  experience: [
    {
      ...en.experience[0],
      location: 'Benguerir, Maroc',
      period: 'Juil. 2026 – Sept. 2026',
      role: 'Stagiaire Data Science & Développement logiciel — Maintenance prédictive par IA',
      bullets: [
        'Conception de l’application de bout en bout, de l’analyse des besoins à l’architecture, avec une base MySQL et un pipeline de données capteurs : ingestion avec Kafka, nettoyage avec Spark, stockage dans MinIO.',
        'Entraînement d’un modèle Random Forest prédisant l’état des engins miniers, et création d’un tableau de bord des risques et pannes avec rapports PDF automatiques et alertes e-mail.',
        'Développement d’un backend FastAPI (authentification, contrôle d’accès par rôles), d’une interface React et d’un assistant conversationnel IA (LLM Groq) connecté aux données en temps réel.',
      ],
    },
    {
      ...en.experience[1],
      location: 'Casablanca, Maroc',
      period: 'Juin 2025 – Juil. 2025',
      role: 'Stagiaire Développement logiciel — Reporting BI (PayWay)',
      bullets: [
        'Création de rapports BI avec JasperReports Studio et d’une application Java générant des sorties PDF, Excel et HTML, intégrée à PayWay comme alternative open source à Power BI Publisher.',
        'Gestion du projet avec Trello et un diagramme de Gantt.',
      ],
    },
  ],

  education: [
    {
      ...en.education[0],
      degree: 'Diplôme d’ingénieur en Génie Informatique — Big Data & Cloud Computing',
      school: 'ENSET Mohammedia, Université Hassan II de Casablanca',
      period: '2024 – 2027',
      note: 'Diplôme prévu en 2027',
    },
    {
      ...en.education[1],
      degree: 'Classes préparatoires (CPGE), filière PSI',
      school: 'Groupe Scolaire La Résidence',
      period: '2022 – 2024',
    },
    {
      ...en.education[2],
      degree: 'Baccalauréat Sciences Physiques-Chimie',
      school: 'Groupe Scolaire La Résidence',
      period: '2021 – 2022',
    },
  ],

  projects: [
    {
      ...project('ocp-maintenance'),
      title: 'Plateforme de maintenance prédictive par IA — OCP',
      pitch: 'Prédit l’état des engins d’extraction de phosphate à partir des données capteurs et permet aux ingénieurs d’interroger le parc en langage naturel.',
      bullets: [
        'Pipeline capteurs : ingestion Kafka, nettoyage et analyses Spark, stockage MinIO, MySQL.',
        'Classifieur Random Forest avec un seuil de décision ajusté pour maximiser le rappel sur les pannes critiques.',
        'Application FastAPI + React avec accès par rôles, rapports PDF, alertes e-mail et assistant propulsé par Groq.',
      ],
      details: [
        'Réalisé pendant mon stage au Groupe OCP (Benguerir) pour des engins d’extraction comme les draglines, bulldozers et chargeuses. J’ai conçu l’application de bout en bout, de l’analyse des besoins à l’architecture.',
        'Données : la télémétrie des capteurs (température, vibration, pression, heures de fonctionnement, régime moteur) est ingérée avec Kafka, traitée avec Spark (analyses batch et prédictions en streaming) et stockée dans MinIO, les données applicatives étant dans MySQL.',
        'Machine learning : un Random Forest scikit-learn classe l’état de chaque machine. Le seuil de décision « Critique » est abaissé à 0,30 pour privilégier le rappel : une fausse alerte coûte moins cher qu’une panne manquée. L’évaluation comprend la matrice de confusion, les courbes ROC et précision-rappel, et l’importance des variables.',
        'Application : backend FastAPI avec authentification JWT et contrôle d’accès par rôles (administrateurs et agents de maintenance), interface React + Tailwind avec un tableau de bord des risques et pannes, rapports PDF automatiques (ReportLab) et alertes e-mail.',
        'Assistant IA : un widget de chat basé sur un LLM Groq avec réponses en streaming. Il répond uniquement via des outils audités et soumis aux rôles qui interrogent les données réelles de l’application (synthèse du parc, état d’une machine, historique capteur, alertes, simulation « what-if »…), plus une recherche documentaire BM25 avec citations : aucune donnée inventée et pas de text-to-SQL libre.',
        'L’ensemble tourne avec Docker Compose (base de données, backend, frontend).',
      ],
      context: 'Projet de stage · Groupe OCP, Benguerir',
    },
    {
      ...project('merhas'),
      title: 'MERHAS — Site e-commerce',
      period: 'Juin 2026',
      pitch: 'Site e-commerce en production pour une marque de foulards : catalogue, panier, commande sans compte et tableau de bord admin.',
      bullets: [
        'Catalogue public et panier persistant ; commande sans création de compte.',
        'Espace admin sécurisé pour gérer les produits, l’upload des photos et le statut des commandes.',
        'Base de données, authentification et stockage Supabase avec Row Level Security ; déployé sur Vercel.',
      ],
      details: [
        'Un site e-commerce réalisé pour MERHAS, une marque de foulards, en production.',
        'Côté client : catalogue avec photos, prix et descriptions ; panier sauvegardé dans le navigateur (ajout, modification des quantités, suppression) ; favoris ; et commande sans compte via un simple formulaire nom / téléphone / adresse.',
        'Côté admin : connexion sécurisée par e-mail et mot de passe, ajout / modification / suppression de produits, upload de photos depuis l’ordinateur, et suivi des commandes avec changement de statut (en attente, confirmée, livrée, annulée).',
        'Stack : Next.js (App Router) avec TypeScript et Tailwind CSS, Supabase pour la base de données, l’authentification et le stockage des images, et Row Level Security (lecture publique du catalogue, écriture réservée à l’admin). Hébergé sur Vercel.',
      ],
    },
    {
      ...project('ebank'),
      title: 'Digital Banking — Application microservices avec agent IA',
      period: 'Févr. 2026 – Mai 2026',
      pitch: 'Une application bancaire découpée en microservices Spring Boot, avec un agent IA qui répond aux questions sur Telegram à partir des données réelles.',
      bullets: [
        'Microservices clients et comptes derrière la découverte Eureka et une Spring Cloud Gateway.',
        'Appels OpenFeign protégés par un circuit breaker Resilience4j avec repli (fallback).',
        'Agent Spring AI utilisant des outils MCP, disponible en REST et sur Telegram, avec une interface Angular.',
      ],
      details: [
        'Architecture : microservices clients et comptes indépendants, chacun avec sa propre base de données, enregistrés dans un service de découverte Eureka et exposés via une Spring Cloud Gateway unique (routage automatique, CORS).',
        'Résilience : le service comptes appelle le service clients via OpenFeign avec un circuit breaker Resilience4j, et continue de répondre avec une valeur de repli quand le service clients est indisponible.',
        'Agent IA : les deux services exposent leurs données sous forme d’outils MCP (Model Context Protocol). Un service chatbot Spring AI s’y connecte en tant que client MCP et répond aux questions en langage naturel en utilisant uniquement ces outils : il n’invente jamais de client, de compte ou de solde. Il garde une mémoire par conversation et fonctionne en local avec Ollama ou en ligne avec Groq.',
        'Canaux : endpoint REST et bot Telegram.',
        'Frontend : Angular 22 (composants standalone, signals, formulaires réactifs, intercepteur HTTP) avec un tableau de bord, la gestion des clients et des comptes, et une page de chat affichant les réponses de l’agent en Markdown.',
      ],
    },
    {
      ...project('mindsync'),
      title: 'MindSync — Agent IA de bien-être',
      pitch: 'Un agent IA qui analyse l’état émotionnel de l’utilisateur et le transforme en actions concrètes et personnalisées pour les étudiants et les professionnels.',
      bullets: [
        'Analyse des émotions et du stress avec un court résumé de l’état de l’utilisateur.',
        'Génère des sessions d’étude avec pauses, une routine quotidienne et des conseils pour la fatigue visuelle.',
        'Suit l’historique émotionnel dans le temps.',
      ],
      details: [
        'Réalisé en binôme (avec Khaoula Baadi) pour le hackathon IA BDCC2. J’ai travaillé sur le développement et la partie IA.',
        'L’agent suit une boucle comprendre → raisonner → décider → agir : il analyse le message de l’utilisateur, raisonne avec l’API OpenAI et propose des actions concrètes.',
        'Fonctionnalités : détection des émotions et du stress, un compagnon de discussion empathique, un coach d’étude générant des sessions travail/pause, une routine quotidienne adaptée au niveau d’énergie, des alertes de fatigue visuelle liée aux écrans, et un historique des états émotionnels.',
        'Stack : frontend React, backend FastAPI, API OpenAI, SQLite.',
      ],
      noLinkNote: 'Code disponible sur demande',
      context: 'Hackathon IA BDCC2 · binôme',
    },
    {
      ...project('bigdata-academic'),
      title: 'Plateforme Big Data pour données académiques',
      period: 'Juin 2026',
      pitch: 'Une plateforme de données en architecture Medallion qui transforme des données académiques brutes en tableaux de bord, déployée sur Oracle Cloud.',
      bullets: [
        'Couches Bronze, Silver et Gold construites avec Spark et Delta Lake sur MinIO.',
        'Pipeline orchestré par Apache Airflow.',
        'Visualisation dans Apache Superset ; déploiement avec Docker sur une VM Oracle Cloud.',
      ],
      details: [
        'Un pipeline de données suivant l’architecture Medallion : les données brutes arrivent dans la couche Bronze, sont nettoyées et harmonisées dans Silver, puis agrégées en tables prêtes à l’analyse dans Gold.',
        'Traitement avec Apache Spark et Delta Lake, stockage objet sur MinIO ; orchestration avec Apache Airflow.',
        'Tableaux de bord dans Apache Superset. Toute la plateforme tourne dans des conteneurs Docker sur une machine virtuelle Oracle Cloud.',
      ],
      noLinkNote: 'Code disponible sur demande',
    },
    {
      ...project('smartedu'),
      title: 'SmartEdu — Système de gestion scolaire',
      period: 'Févr. 2025 – Juin 2025',
      pitch: 'Une application web de gestion scolaire pour les absences, les notes et les cours, réalisée en équipe de 4.',
      bullets: [
        'Suivi des absences, gestion des notes et gestion des cours.',
        'Accès par rôles pour les différents utilisateurs de l’école.',
        'Frontend React, backend Node.js et base de données MySQL.',
      ],
      details: [
        'Une application web pour gérer les absences, les notes et les cours, avec un accès par rôles pour les différents utilisateurs de l’école.',
        'Réalisée en équipe de 4 avec un frontend React, un backend Node.js et une base de données MySQL.',
      ],
      noLinkNote: 'Code disponible sur demande',
      context: 'Projet académique · équipe de 4',
    },
  ],

  skills: en.skills.map((g) => {
    const fr: Record<string, { group: string; items?: string[] }> = {
      languages: { group: 'Langages' },
      backend: { group: 'Backend', items: g.items.map((i) => (i === 'REST APIs' ? 'API REST' : i)) },
      frontend: { group: 'Frontend' },
      databases: { group: 'Bases de données' },
      'data-ai': { group: 'Data & IA', items: g.items.map((i) => ({ 'Machine Learning': 'Machine learning' })[i] ?? i) },
      devops: { group: 'DevOps & Cloud' },
      methods: { group: 'Méthodologies & Outils' },
      soft: { group: 'Savoir-être', items: ['Travail en équipe', 'Communication', 'Esprit critique', 'Autonomie', 'Rigueur'] },
    }
    return { ...g, ...fr[g.key] }
  }),

  // Official certification names stay in English.
  certifications: en.certifications,

  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Avancé' },
    { name: 'Espagnol', level: 'B1 (DELE)' },
  ],

  navItems: [
    { id: 'about', label: 'À propos' },
    { id: 'experience', label: 'Expérience' },
    { id: 'projects', label: 'Projets' },
    { id: 'skills', label: 'Compétences' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'resume', label: 'CV' },
    { id: 'contact', label: 'Contact' },
  ],
}
