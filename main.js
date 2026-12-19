/**
 * ========================================================
 * @project Marcus Escalona Portfolio
 * @author Marcus Escalona (github.com/MarcusPicazo)
 * @description Core logic, 3D animations, and GSAP transitions.
 * @copyright 2026 Marco Escalona
 * ========================================================
 */

gsap.registerPlugin(ScrollTrigger);

// ACTIVACIÓN DE ACELERACIÓN POR HARDWARE GLOBAL (GPU)
gsap.defaults({ force3D: true });

let currentLang = "en";
let currentOpenProjectIndex = null;
let savedScrollPosition = 0;

const allLangsConfig = [
  { id: "en", short: "EN", long: "GLISH" },
  { id: "es", short: "ES", long: "PAÑOL" },
  { id: "it", short: "IT", long: "ALIANO" },
  { id: "ca", short: "CA", long: "TALÀ" },
];

const translations = {
  en: {
    role: "PRODUCT ENGINEER", resBtn: "Resources", resKicker: "Resources", resTitle: "Claude Skills", resIntro: "Claude skills I built from my real projects in production, shared for free with other developers.", resNote: "The skills are written in Spanish; Claude understands them and builds the result in any language you ask for.", resWhat: "What it does", resExample: "Example request", resInstall: "Install (macOS / Linux)", resInstallHint: "Then start a new Claude Code session so the skill is loaded.", resCopy: "Copy", resCopied: "Copied", resCopyFail: "Select and copy", resLicense: "MIT License", resGithub: "View on GitHub", resRepo: "Full repository on GitHub", resNewTab: "opens in a new tab", aboutBtn: "About Me", aboutTitle: "About Me", techTitle: "Tech Stack", langTitle: "Languages & Communication",
    rscBtn: "Research", rscKicker: "Research", rscTitle: "Physics reviews", rscIntro: "Review articles I write to study physics in depth: they synthesize existing literature with original figures. They are not original research.", rscTypes: { "Review article": "Review article", "Synthesis review": "Synthesis review" }, rscVersion: "Version", rscPages: "Pages", rscFigures: "Figures", rscRefs: "References", rscCite: "Cite", rscCoverAlt: "Cover of the review “{title}”", rscAiNote: "Written by the author, in the author's own words. Claude (Anthropic) was used as a tool to locate passages, help draft, code the calculations and generate the figures; the author reviewed and validated all content and is responsible for it.", rscBib: "BibTeX citations", aboutResearch: 'I also write physics review articles: <a href="#" class="about-research-link" data-open-research>read them in Research</a>.',
    techCat1: "Frontend & Core", techCat2: "AI / LLM & Voice", techCat3: "Integrations & APIs", techCat4: "Cloud & Backend", techCat5: "3D & Performance", techCat6: "Tools & Workflow", techCat7: ".NET Backend", techCat8: "Testing & DevOps", aboutHeadline: "Building products end to end — from the first conversation to production.", aboutMeta: ["Mexico City","Hybrid CDMX / Remote","EN · ES native"], aboutStats: ["Years of experience","Users on platforms I lead","Projects in this portfolio","Languages"], aboutNow: "What I build now", aboutHow: "How I work", expTitle: "Experience", eduTitle: "Education & Certifications",
    contextText: "SELECTED WORK<br>Full-Stack · AI & Voice<br>Real-time 3D · Interactive Products",
    aboutText: "I am a British-Mexican Product & Forward Deployed Engineer with 6+ years across product, systems and infrastructure engineering, and I have taken several products from zero to production. I own problems end to end: scoping with non-technical stakeholders, designing the architecture, building in React, TypeScript, Node.js and Python, integrating third-party APIs and shipping. My background in physics and music shapes how I work: I approach data and systems with scientific rigor, and interfaces with creativity and fluidity.<br><br>I lead engineering for a platform suite used by 500+ students and staff — from real-time multiplayer games to in-browser 3D learning environments — and I build independent products: Tezontle 3D, a real-time 3D sales platform for real-estate developers that I founded and run as CTO; and Taylor, a safe-mobility platform for women that I co-founded and run as CTO and developer. I am also developing Bodega Abierta, an open-source warehouse system for Mexican food banks.<br><br>On the backend side I build C# / ASP.NET Core APIs with EF Core and SQL Server — the multi-tenant core of Bodega Abierta and the CIT-Sync Rules API — covered by automated tests and CI. I work AI-native, directing agentic tools like Claude Code to ship fast without trading off quality. I am open to hybrid (CDMX) or remote roles. This is the ecosystem I work with:",
    closeBtn: "CLOSE", explore: "EXPLORE", visitLink: "Visit Application", visitWebsite: "Visit Website", download: "Download", sourceCode: "GitHub Repo", backToCatalog: "BACK TO CATALOG", email: "Email", linkedin: "LinkedIn", github: "GitHub", resume: "Resume", resumeEs: "Resume (ES)",
    skills: { en: { name: "English", lvl: "Native" }, es: { name: "Spanish", lvl: "Native" }, it: { name: "Italian", lvl: "B2" }, ca: { name: "Catalan", lvl: "B2" } },
  },
  es: {
    role: "PRODUCT ENGINEER", resBtn: "Recursos", resKicker: "Recursos", resTitle: "Claude Skills", resIntro: "Skills de Claude que construí a partir de mis proyectos reales en producción y que comparto gratis con otros desarrolladores.", resNote: "Las skills están escritas en español; Claude las entiende y construye el resultado en el idioma que le pidas.", resWhat: "Qué hace", resExample: "Ejemplo de pedido", resInstall: "Instalación (macOS / Linux)", resInstallHint: "Después abre una sesión nueva de Claude Code para que la skill se cargue.", resCopy: "Copiar", resCopied: "Copiado", resCopyFail: "Selecciona y copia", resLicense: "Licencia MIT", resGithub: "Ver en GitHub", resRepo: "Repositorio completo en GitHub", resNewTab: "se abre en otra pestaña", aboutBtn: "Sobre Mí", aboutTitle: "Sobre Mí", techTitle: "Tecnologías", langTitle: "Idiomas y Comunicación",
    rscBtn: "Investigación", rscKicker: "Investigación", rscTitle: "Revisiones de física", rscIntro: "Artículos de revisión que escribo para estudiar física a fondo: sintetizan la literatura existente con figuras originales. No son investigación original.", rscTypes: { "Review article": "Artículo de revisión", "Synthesis review": "Revisión de síntesis" }, rscVersion: "Versión", rscPages: "Páginas", rscFigures: "Figuras", rscRefs: "Referencias", rscCite: "Citar", rscCoverAlt: "Portada de la revisión «{title}»", rscAiNote: "Escrito por el autor, con sus propias palabras. Se usó Claude (Anthropic) como herramienta para localizar pasajes, apoyar la redacción, programar los cálculos y generar las figuras; el autor revisó y validó todo el contenido y es responsable de él.", rscBib: "Citas en BibTeX", aboutResearch: 'También escribo artículos de revisión de física: <a href="#" class="about-research-link" data-open-research>léelos en Investigación</a>.',
    techCat1: "Frontend y Core", techCat2: "IA / LLM y Voz", techCat3: "Integraciones y APIs", techCat4: "Nube y Backend", techCat5: "3D y Rendimiento", techCat6: "Herramientas y Flujo de trabajo", techCat7: "Backend .NET", techCat8: "Pruebas y DevOps", aboutHeadline: "Construyo productos de punta a punta: de la primera conversación a producción.", aboutMeta: ["Ciudad de México","Híbrido CDMX / Remoto","EN · ES nativo"], aboutStats: ["Años de experiencia","Usuarios en plataformas que dirijo","Proyectos en este portafolio","Idiomas"], aboutNow: "Lo que construyo hoy", aboutHow: "Cómo trabajo", expTitle: "Experiencia", eduTitle: "Formación y Certificaciones",
    contextText: "TRABAJO DESTACADO<br>Full-Stack · IA y Voz<br>3D en Tiempo Real · Productos Interactivos",
    aboutText: "Soy un Product & Forward Deployed Engineer británico-mexicano con más de 6 años en ingeniería de producto, sistemas e infraestructura, y he llevado varios productos de cero a producción. Me hago cargo de los problemas de punta a punta: defino el alcance con personas no técnicas, diseño la arquitectura, desarrollo en React, TypeScript, Node.js y Python, integro APIs de terceros y lo pongo en producción. Mi formación en física y música marca mi forma de trabajar: abordo los datos y los sistemas con rigor científico, y las interfaces con creatividad y fluidez.<br><br>Dirijo la ingeniería de una suite de plataformas con más de 500 usuarios —desde juegos multijugador en tiempo real hasta entornos de aprendizaje 3D en el navegador— y construyo productos independientes: Tezontle 3D, una plataforma 3D en tiempo real para vender preventas inmobiliarias que fundé y dirijo como CTO; y Taylor, una plataforma de movilidad segura para mujeres que cofundé y dirijo como CTO y desarrollador. También desarrollo Bodega Abierta, un sistema de almacén de código abierto para bancos de alimentos en México.<br><br>En backend construyo APIs en C# / ASP.NET Core con EF Core y SQL Server —el núcleo multi-cliente de Bodega Abierta y la API de reglas de CIT-Sync—, con pruebas automatizadas y CI. Trabajo de forma AI-native, dirigiendo herramientas agénticas como Claude Code para entregar rápido sin sacrificar calidad. Estoy disponible para roles híbridos (CDMX) o remotos. Este es el ecosistema con el que trabajo:",
    closeBtn: "CERRAR", explore: "EXPLORAR", visitLink: "Visitar Aplicación", visitWebsite: "Visitar Sitio Web", download: "Descarga", sourceCode: "Repositorio GitHub", backToCatalog: "VOLVER AL CATÁLOGO", email: "Email", linkedin: "LinkedIn", github: "GitHub", resume: "Currículum", resumeEs: "Currículum (ES)",
    skills: { en: { name: "Inglés", lvl: "Nativo" }, es: { name: "Español", lvl: "Nativo" }, it: { name: "Italiano", lvl: "B2" }, ca: { name: "Catalán", lvl: "B2" } },
  },
  it: {
    role: "PRODUCT ENGINEER", resBtn: "Risorse", resKicker: "Risorse", resTitle: "Claude Skills", resIntro: "Skill per Claude che ho costruito a partire dai miei progetti reali in produzione e che condivido gratuitamente con altri sviluppatori.", resNote: "Le skill sono scritte in spagnolo; Claude le capisce e costruisce il risultato nella lingua che preferisci.", resWhat: "Cosa fa", resExample: "Esempio di richiesta", resInstall: "Installazione (macOS / Linux)", resInstallHint: "Poi apri una nuova sessione di Claude Code per caricare la skill.", resCopy: "Copia", resCopied: "Copiato", resCopyFail: "Seleziona e copia", resLicense: "Licenza MIT", resGithub: "Vedi su GitHub", resRepo: "Repository completo su GitHub", resNewTab: "si apre in una nuova scheda", aboutBtn: "Su di Me", aboutTitle: "Su di Me", techTitle: "Tecnologie", langTitle: "Lingue e Comunicazione",
    rscBtn: "Ricerca", rscKicker: "Ricerca", rscTitle: "Rassegne di fisica", rscIntro: "Articoli di rassegna che scrivo per studiare a fondo la fisica: sintetizzano la letteratura esistente con figure originali. Non sono ricerca originale.", rscTypes: { "Review article": "Articolo di rassegna", "Synthesis review": "Rassegna di sintesi" }, rscVersion: "Versione", rscPages: "Pagine", rscFigures: "Figure", rscRefs: "Riferimenti", rscCite: "Cita", rscCoverAlt: "Copertina (in inglese) della rassegna «{title}»", rscAiNote: "Preparato con l'assistenza dell'IA (Claude, Anthropic); rivisto e curato dall'autore.", rscBib: "Citazioni BibTeX", aboutResearch: 'Scrivo anche articoli di rassegna di fisica: <a href="#" class="about-research-link" data-open-research>leggili in Ricerca</a>.',
    techCat1: "Frontend e Core", techCat2: "IA / LLM e Voce", techCat3: "Integrazioni e API", techCat4: "Cloud e Backend", techCat5: "3D e Prestazioni", techCat6: "Strumenti e Flusso di lavoro", techCat7: "Backend .NET", techCat8: "Test e DevOps", aboutHeadline: "Costruisco prodotti dall'inizio alla fine: dalla prima conversazione alla produzione.", aboutMeta: ["Città del Messico","Ibrido CDMX / Remoto","EN · ES madrelingua"], aboutStats: ["Anni di esperienza","Utenti sulle piattaforme che guido","Progetti in questo portfolio","Lingue"], aboutNow: "Cosa costruisco oggi", aboutHow: "Come lavoro", expTitle: "Esperienza", eduTitle: "Formazione e Certificazioni",
    contextText: "LAVORI IN EVIDENZA<br>Full-Stack · IA e Voce<br>3D in Tempo Reale · Prodotti Interattivi",
    aboutText: "Sono un Product & Forward Deployed Engineer britannico-messicano con oltre 6 anni di esperienza in ingegneria di prodotto, sistemi e infrastruttura, e ho portato diversi prodotti da zero alla produzione. Mi occupo dei problemi dall'inizio alla fine: definisco l'ambito con persone non tecniche, progetto l'architettura, sviluppo in React, TypeScript, Node.js e Python, integro API di terze parti e rilascio. La mia formazione in fisica e musica definisce il mio modo di lavorare: affronto dati e sistemi con rigore scientifico, e le interfacce con creatività e fluidità.<br><br>Guido l'ingegneria di una suite di piattaforme usata da oltre 500 persone — dai giochi multiplayer in tempo reale agli ambienti di apprendimento 3D nel browser — e costruisco prodotti indipendenti: Tezontle 3D, una piattaforma 3D in tempo reale per vendere immobili in prevendita che ho fondato e dirigo come CTO; e Taylor, una piattaforma di mobilità sicura per le donne che ho cofondato e dirigo come CTO e sviluppatore. Sto inoltre sviluppando Bodega Abierta, un sistema di magazzino open source per i banchi alimentari messicani.<br><br>Lato backend costruisco API in C# / ASP.NET Core con EF Core e SQL Server — il nucleo multi-cliente di Bodega Abierta e la API di regole di CIT-Sync — con test automatici e CI. Lavoro in modo AI-native, dirigendo strumenti agentici come Claude Code per consegnare in fretta senza sacrificare la qualità. Sono disponibile per ruoli ibridi (CDMX) o da remoto. Questo è l'ecosistema con cui lavoro:",
    closeBtn: "CHIUDI", explore: "ESPLORA", visitLink: "Visita l'App", visitWebsite: "Visita il Sito", download: "Scarica", sourceCode: "Repo GitHub", backToCatalog: "TORNA AL CATALOGO", email: "Email", linkedin: "LinkedIn", github: "GitHub", resume: "Curriculum", resumeEs: "Curriculum (ES)",
    skills: { en: { name: "Inglese", lvl: "Madrelingua" }, es: { name: "Spagnolo", lvl: "Madrelingua" }, it: { name: "Italiano", lvl: "B2" }, ca: { name: "Catalano", lvl: "B2" } },
  },
  ca: {
    role: "PRODUCT ENGINEER", resBtn: "Recursos", resKicker: "Recursos", resTitle: "Claude Skills", resIntro: "Skills de Claude que he construït a partir dels meus projectes reals en producció i que comparteixo de franc amb altres desenvolupadors.", resNote: "Les skills estan escrites en castellà; Claude les entén i construeix el resultat en l'idioma que li demanis.", resWhat: "Què fa", resExample: "Exemple de petició", resInstall: "Instal·lació (macOS / Linux)", resInstallHint: "Després obre una sessió nova de Claude Code perquè la skill es carregui.", resCopy: "Copia", resCopied: "Copiat", resCopyFail: "Selecciona i copia", resLicense: "Llicència MIT", resGithub: "Veure a GitHub", resRepo: "Repositori complet a GitHub", resNewTab: "s'obre en una pestanya nova", aboutBtn: "Sobre Mi", aboutTitle: "Sobre Mi", techTitle: "Tecnologies", langTitle: "Idiomes i Comunicació",
    rscBtn: "Recerca", rscKicker: "Recerca", rscTitle: "Revisions de física", rscIntro: "Articles de revisió que escric per estudiar física a fons: sintetitzen la literatura existent amb figures originals. No són recerca original.", rscTypes: { "Review article": "Article de revisió", "Synthesis review": "Revisió de síntesi" }, rscVersion: "Versió", rscPages: "Pàgines", rscFigures: "Figures", rscRefs: "Referències", rscCite: "Cita", rscCoverAlt: "Portada (en anglès) de la revisió «{title}»", rscAiNote: "Preparat amb l'assistència d'IA (Claude, Anthropic); revisat i editat per l'autor.", rscBib: "Citacions en BibTeX", aboutResearch: 'També escric articles de revisió de física: <a href="#" class="about-research-link" data-open-research>llegeix-los a Recerca</a>.',
    techCat1: "Frontend i Core", techCat2: "IA / LLM i Veu", techCat3: "Integracions i APIs", techCat4: "Núvol i Backend", techCat5: "3D i Rendiment", techCat6: "Eines i Flux de treball", techCat7: "Backend .NET", techCat8: "Proves i DevOps", aboutHeadline: "Construeixo productes de punta a punta: de la primera conversa a producció.", aboutMeta: ["Ciutat de Mèxic","Híbrid CDMX / Remot","EN · ES natiu"], aboutStats: ["Anys d'experiència","Usuaris a plataformes que dirigeixo","Projectes en aquest portafoli","Idiomes"], aboutNow: "El que construeixo avui", aboutHow: "Com treballo", expTitle: "Experiència", eduTitle: "Formació i Certificacions",
    contextText: "TREBALL DESTACAT<br>Full-Stack · IA i Veu<br>3D en Temps Real · Productes Interactius",
    aboutText: "Sóc un Product & Forward Deployed Engineer britànic-mexicà amb més de 6 anys en enginyeria de producte, sistemes i infraestructura, i he portat diversos productes de zero a producció. M'encarrego dels problemes de punta a punta: defineixo l'abast amb persones no tècniques, dissenyo l'arquitectura, desenvolupo en React, TypeScript, Node.js i Python, integro APIs de tercers i ho poso en producció. La meva formació en física i música marca la meva manera de treballar: abordo les dades i els sistemes amb rigor científic, i les interfícies amb creativitat i fluïdesa.<br><br>Dirigeixo l'enginyeria d'una suite de plataformes amb més de 500 usuaris —des de jocs multijugador en temps real fins a entorns d'aprenentatge 3D al navegador— i construeixo productes independents: Tezontle 3D, una plataforma 3D en temps real per vendre immobles en preventa que vaig fundar i dirigeixo com a CTO; i Taylor, una plataforma de mobilitat segura per a dones que vaig cofundar i dirigeixo com a CTO i desenvolupador. També desenvolupo Bodega Abierta, un sistema de magatzem de codi obert per a bancs d'aliments a Mèxic.<br><br>Al backend construeixo APIs en C# / ASP.NET Core amb EF Core i SQL Server —el nucli multiclient de Bodega Abierta i l'API de regles de CIT-Sync—, amb proves automatitzades i CI. Treballo de manera AI-native, dirigint eines agèntiques com Claude Code per lliurar ràpid sense sacrificar la qualitat. Estic disponible per a rols híbrids (CDMX) o en remot. Aquest és l'ecosistema amb què treballo:",
    closeBtn: "TANCAR", explore: "EXPLORAR", visitLink: "Visitar Aplicació", visitWebsite: "Visitar Lloc Web", download: "Descarrega", sourceCode: "Repositori GitHub", backToCatalog: "TORNAR AL CATÀLEG", email: "Correu", linkedin: "LinkedIn", github: "GitHub", resume: "Currículum", resumeEs: "Currículum (ES)",
    skills: { en: { name: "Anglès", lvl: "Natiu" }, es: { name: "Espanyol", lvl: "Natiu" }, it: { name: "Italià", lvl: "B2" }, ca: { name: "Català", lvl: "B2" } },
  },
};


// Experiencia y formación del About (del CV). Los textos van por idioma; empresas y fechas numéricas no cambian.
const experienceData = [
  {
    "org": "Tezontle 3D · Taylor",
    "role": {
      "en": "Founder, CTO & Developer",
      "es": "Fundador, CTO y Desarrollador",
      "it": "Fondatore, CTO e Sviluppatore",
      "ca": "Fundador, CTO i Desenvolupador"
    },
    "desc": {
      "en": "Founder and CTO of Tezontle 3D: built a real-time 3D sales platform for real-estate developers (React Three Fiber, Supabase Realtime and RLS, a sales portal with a lightweight CRM) that cut a new client from about 6 weeks to 1–2. Co-founder, CTO and developer of Taylor, a safe-mobility platform for women with a live Android app and a desktop app for companies.",
      "es": "Fundador y CTO de Tezontle 3D: construí una plataforma 3D en tiempo real para vender preventas inmobiliarias (React Three Fiber, Supabase Realtime y RLS, portal comercial con CRM ligero) que bajó la puesta en marcha de un cliente nuevo de ~6 semanas a 1–2. Cofundador, CTO y desarrollador de Taylor, una plataforma de movilidad segura para mujeres con app Android en producción y app de escritorio para empresas.",
      "it": "Fondatore e CTO di Tezontle 3D: ho costruito una piattaforma 3D in tempo reale per vendere immobili in prevendita (React Three Fiber, Supabase Realtime e RLS, portale commerciale con CRM leggero) che ha ridotto l'avvio di un nuovo cliente da circa 6 settimane a 1–2. Cofondatore, CTO e sviluppatore di Taylor, una piattaforma di mobilità sicura per le donne con app Android attiva e app desktop per le aziende.",
      "ca": "Fundador i CTO de Tezontle 3D: vaig construir una plataforma 3D en temps real per vendre immobles en preventa (React Three Fiber, Supabase Realtime i RLS, portal comercial amb CRM lleuger) que va reduir la posada en marxa d'un client nou d'unes 6 setmanes a 1–2. Cofundador, CTO i desenvolupador de Taylor, una plataforma de mobilitat segura per a dones amb app Android en producció i app d'escriptori per a empreses."
    }
  },
  {
    "org": "Escuela Berta Von Glümer",
    "role": {
      "en": "Lead Product Engineer",
      "es": "Lead Product Engineer",
      "it": "Lead Product Engineer",
      "ca": "Lead Product Engineer"
    },
    "dates": {
      "en": "Oct 2023 – Present",
      "es": "Oct 2023 – Actual",
      "it": "Ott 2023 – Oggi",
      "ca": "Oct 2023 – Actualitat"
    },
    "desc": {
      "en": "Architected and shipped a suite of five React and TypeScript apps for 500+ students and staff, plus three interactive 3D learning environments in Three.js and WebGL (a solar system explorer, a colour-mixing art studio and a parkour game with custom collision physics). Led EBVG-Hoot, a real-time multiplayer platform on Firestore, and built CIT-Sync, a real-time platform for room and equipment reservations with role-based approval, hardware inventory and software requests, replacing manual spreadsheet workflows.",
      "es": "Diseñé y lancé una suite de cinco apps en React y TypeScript para más de 500 alumnos y personal, además de tres entornos de aprendizaje 3D interactivos en Three.js y WebGL (un explorador del sistema solar, un estudio de mezcla de colores y un juego de parkour con física de colisiones propia). Lideré EBVG-Hoot, una plataforma multijugador en tiempo real sobre Firestore, y construí CIT-Sync, una plataforma en tiempo real para reservar salones y equipo, con aprobación por roles, inventario de hardware y solicitudes de software, que reemplazó flujos manuales en hojas de cálculo.",
      "it": "Ho progettato e rilasciato una suite di cinque app in React e TypeScript per oltre 500 studenti e membri del personale, più tre ambienti di apprendimento 3D interattivi in Three.js e WebGL (un esploratore del sistema solare, uno studio di mescolanza dei colori e un gioco di parkour con fisica delle collisioni personalizzata). Ho guidato EBVG-Hoot, una piattaforma multiplayer in tempo reale su Firestore, e costruito CIT-Sync, una piattaforma in tempo reale per prenotare aule e attrezzature, con approvazione per ruoli, inventario hardware e richieste software, che ha sostituito i flussi manuali su fogli di calcolo.",
      "ca": "Vaig dissenyar i llançar una suite de cinc apps en React i TypeScript per a més de 500 alumnes i personal, a més de tres entorns d'aprenentatge 3D interactius en Three.js i WebGL (un explorador del sistema solar, un estudi de barreja de colors i un joc de parkour amb física de col·lisions pròpia). Vaig liderar EBVG-Hoot, una plataforma multijugador en temps real sobre Firestore, i vaig construir CIT-Sync, una plataforma en temps real per reservar aules i equips, amb aprovació per rols, inventari de maquinari i sol·licituds de programari, que va substituir fluxos manuals en fulls de càlcul."
    }
  },
  {
    "org": "Getting Out",
    "role": {
      "en": "Systems Engineer",
      "es": "Ingeniero de Sistemas",
      "it": "Ingegnere di Sistemi",
      "ca": "Enginyer de Sistemes"
    },
    "dates": {
      "en": "2022 – 2023",
      "es": "2022 – 2023",
      "it": "2022 – 2023",
      "ca": "2022 – 2023"
    },
    "desc": {
      "en": "Built Python automation services, REST APIs and microservices for internal data processing, and designed SQL data models and a service-oriented architecture for operational reporting.",
      "es": "Desarrollé servicios de automatización en Python, APIs REST y microservicios para el procesamiento interno de datos, y diseñé modelos de datos SQL y una arquitectura orientada a servicios para los reportes operativos.",
      "it": "Ho sviluppato servizi di automazione in Python, API REST e microservizi per l'elaborazione interna dei dati, e progettato modelli di dati SQL e un'architettura orientata ai servizi per i report operativi.",
      "ca": "Vaig desenvolupar serveis d'automatització en Python, APIs REST i microserveis per al processament intern de dades, i vaig dissenyar models de dades SQL i una arquitectura orientada a serveis per als informes operatius."
    }
  },
  {
    "org": "Black Fox Productions",
    "role": {
      "en": "Audio Engineer (Remote)",
      "es": "Ingeniero de Audio (Remoto)",
      "it": "Ingegnere Audio (Remoto)",
      "ca": "Enginyer d'Àudio (Remot)"
    },
    "dates": {
      "en": "2019 – 2025",
      "es": "2019 – 2025",
      "it": "2019 – 2025",
      "ca": "2019 – 2025"
    },
    "desc": {
      "en": "Broadcast-ready audio post-production for international cinema chains, with asynchronous review cycles and signal routing across Pro Tools, Ableton Live, iZotope RX and Dante.",
      "es": "Postproducción de audio lista para transmisión para cadenas de cine internacionales, con ciclos de revisión asíncronos y ruteo de señal en Pro Tools, Ableton Live, iZotope RX y Dante.",
      "it": "Post-produzione audio pronta per la trasmissione per catene cinematografiche internazionali, con cicli di revisione asincroni e routing del segnale in Pro Tools, Ableton Live, iZotope RX e Dante.",
      "ca": "Postproducció d'àudio llesta per a emissió per a cadenes de cinema internacionals, amb cicles de revisió asíncrons i encaminament de senyal a Pro Tools, Ableton Live, iZotope RX i Dante."
    }
  },
  {
    "org": "Cedros College",
    "role": {
      "en": "IT Systems Engineer",
      "es": "Ingeniero de Sistemas TI",
      "it": "Ingegnere di Sistemi IT",
      "ca": "Enginyer de Sistemes TI"
    },
    "dates": {
      "en": "2021 – 2022",
      "es": "2021 – 2022",
      "it": "2021 – 2022",
      "ca": "2021 – 2022"
    },
    "desc": {
      "en": "Network security and infrastructure administration across the corporate network: Active Directory, Fortinet, Windows Server and Group Policy.",
      "es": "Seguridad de red y administración de infraestructura en la red corporativa: Active Directory, Fortinet, Windows Server y Group Policy.",
      "it": "Sicurezza di rete e amministrazione dell'infrastruttura della rete aziendale: Active Directory, Fortinet, Windows Server e Group Policy.",
      "ca": "Seguretat de xarxa i administració d'infraestructura a la xarxa corporativa: Active Directory, Fortinet, Windows Server i Group Policy."
    }
  },
  {
    "org": "CONACULTA / Secretaría de Cultura",
    "role": {
      "en": "Systems Engineer",
      "es": "Ingeniero de Sistemas",
      "it": "Ingegnere di Sistemi",
      "ca": "Enginyer de Sistemes"
    },
    "dates": {
      "en": "2016 – 2017",
      "es": "2016 – 2017",
      "it": "2016 – 2017",
      "ca": "2016 – 2017"
    },
    "desc": {
      "en": "Technical architecture support, QA testing and debugging of custom government software: Linux, SQL and Bash.",
      "es": "Soporte de arquitectura técnica, pruebas de QA y depuración de software gubernamental a la medida: Linux, SQL y Bash.",
      "it": "Supporto all'architettura tecnica, test di QA e debug di software governativo personalizzato: Linux, SQL e Bash.",
      "ca": "Suport d'arquitectura tècnica, proves de QA i depuració de programari governamental a mida: Linux, SQL i Bash."
    }
  }
];
const educationData = {
  "en": [
    ["Expected Mar 2027", "B.Eng. Systems Engineering, Universidad de México y España (UEM)"],
    ["Completed", "B.Sc. Music & Innovation, Universidad Panamericana"],
    ["Coursework", "B.Sc. Physics, Universidad Autónoma Metropolitana (through final year)"],
    ["Certifications", "IBM Full Stack Developer · IBM Machine Learning & Python · Google Digital Marketing · EF SET C2 English"]
  ],
  "es": [
    ["Concluye mar 2027", "Ingeniería en Sistemas, Universidad de México y España (UEM)"],
    ["Concluida", "Licenciatura en Música e Innovación, Universidad Panamericana"],
    ["Estudios", "Licenciatura en Física, Universidad Autónoma Metropolitana (hasta último año)"],
    ["Certificaciones", "IBM Full Stack Developer · IBM Machine Learning & Python · Google Digital Marketing · EF SET C2 English"]
  ],
  "it": [
    ["Prevista mar 2027", "Ingegneria dei Sistemi, Universidad de México y España (UEM)"],
    ["Completata", "Laurea in Musica e Innovazione, Universidad Panamericana"],
    ["Studi", "Laurea in Fisica, Universidad Autónoma Metropolitana (fino all'ultimo anno)"],
    ["Certificazioni", "IBM Full Stack Developer · IBM Machine Learning & Python · Google Digital Marketing · EF SET C2 English"]
  ],
  "ca": [
    ["Prevista març 2027", "Enginyeria de Sistemes, Universidad de México y España (UEM)"],
    ["Completat", "Grau en Música i Innovació, Universidad Panamericana"],
    ["Estudis", "Grau en Física, Universidad Autónoma Metropolitana (fins a l'últim curs)"],
    ["Certificacions", "IBM Full Stack Developer · IBM Machine Learning & Python · Google Digital Marketing · EF SET C2 English"]
  ]
};


// ===== Sección "Resources": Claude skills de github.com/MarcusPicazo/claude-skills =====
// Las tarjetas del modal #resources-modal se generan SOLO desde este arreglo (no hay que tocar index.html ni styles.css).
// Para agregar una skill nueva:
//   1. Copia uno de los objetos de abajo y cámbiale los datos:
//      - id:      nombre exacto de la carpeta de la skill en el repo (también se usa en el comando de instalación).
//      - url:     carpeta de la skill en GitHub (RESOURCES_REPO + "/tree/main/" + id).
//      - gif:     ruta del GIF de demostración, p. ej. "assets/claude-skills/<id>.gif" (ideal 800×450, proporción 16:9;
//                 otras proporciones se recortan para llenar el marco). Usa null mientras no tengas el GIF: la tarjeta
//                 muestra un marco con el comando de la skill en su lugar y no se pide ningún archivo.
//      - desc:    qué hace, en una línea.            } los tres con los 4 idiomas:
//      - example: un ejemplo de pedido, en una línea.} en, es, it, ca
//      - alt:     descripción del GIF para lectores de pantalla.
//   2. Si tiene GIF, cópialo a esa ruta dentro de assets/ (se descarga solo al abrir el modal).
//   3. Corre `npm run generate:seo` para actualizar el JSON-LD de index.html (scripts/generate-jsonld.js lee este arreglo).
const RESOURCES_REPO = "https://github.com/MarcusPicazo/claude-skills";
const resourcesData = [
  {
    id: "landing-cinematica",
    url: "https://github.com/MarcusPicazo/claude-skills/tree/main/landing-cinematica",
    // Demo: video de la landing de Aura, el proyecto real del que salió esta skill.
    gif: "assets/aura-landing/aura-landing-video.mp4",
    desc: {
      en: "Scroll-driven animated landing pages in two styles: product / startup and cinematic walkthrough.",
      es: "Landings animadas por scroll en dos estilos: producto / startup y recorrido cinematográfico.",
      it: "Landing page animate dallo scroll in due stili: prodotto / startup e percorso cinematografico.",
      ca: "Landings animades amb l'scroll en dos estils: producte / startup i recorregut cinematogràfic."
    },
    example: {
      en: "“I want a cinematic one-page site for a boutique hotel that feels like walking in.”",
      es: "“Quiero una página cinematográfica para un hotel boutique que se sienta como entrar caminando.”",
      it: "“Voglio un sito cinematografico di una pagina per un hotel boutique che faccia sentire come entrarci.”",
      ca: "“Vull una pàgina cinematogràfica per a un hotel boutique que faci sentir que hi entres caminant.”"
    },
    alt: {
      en: "Demo: the Aura landing page, the real project this skill was built from, scrolling as a cinematic journey through a residential tower for a fictional development: aerial view, facade, lobby, pool, apartment and rooftop.",
      es: "Demo: la landing de Aura, el proyecto real del que salió esta skill, recorrida con scroll como un viaje cinematográfico por una torre residencial de un desarrollo ficticio: vista aérea, fachada, lobby, alberca, departamento y roof garden.",
      it: "Demo: la landing page di Aura, il progetto reale da cui nasce questa skill, percorsa con lo scroll come un viaggio cinematografico in una torre residenziale di uno sviluppo fittizio: vista aerea, facciata, lobby, piscina, appartamento e terrazza.",
      ca: "Demo: la landing d'Aura, el projecte real del qual va sortir aquesta skill, recorreguda amb scroll com un viatge cinematogràfic per una torre residencial d'un desenvolupament fictici: vista aèria, façana, vestíbul, piscina, apartament i terrat."
    }
  },
  {
    id: "experiencia-3d-educativa",
    url: "https://github.com/MarcusPicazo/claude-skills/tree/main/experiencia-3d-educativa",
    gif: "assets/claude-skills/experiencia-3d-educativa.gif",
    desc: {
      en: "Turns a class topic into an interactive 3D web experience with a quiz.",
      es: "Convierte un tema de clase en una experiencia web 3D interactiva con quiz.",
      it: "Trasforma un argomento di lezione in un'esperienza web 3D interattiva con quiz.",
      ca: "Converteix un tema de classe en una experiència web 3D interactiva amb qüestionari."
    },
    example: {
      en: "“Make a 3D activity about the phases of the Moon for 5th graders, with a quiz.”",
      es: "“Haz una actividad 3D sobre las fases de la Luna para 5.º de primaria, con quiz.”",
      it: "“Crea un'attività 3D sulle fasi della Luna per la quinta elementare, con quiz.”",
      ca: "“Fes una activitat 3D sobre les fases de la Lluna per a 5è de primària, amb qüestionari.”"
    },
    alt: {
      en: "Demo: a 3D explorer of the inner solar system; the model is dragged to rotate it, Earth is tapped to open its info panel, and a quiz question is answered by tapping Mercury.",
      es: "Demo: explorador 3D del sistema solar interior; se arrastra el modelo para girarlo, se toca la Tierra para abrir su panel de datos y se responde una pregunta del quiz tocando Mercurio.",
      it: "Demo: esploratore 3D del sistema solare interno; si trascina il modello per ruotarlo, si tocca la Terra per aprire il suo pannello e si risponde a una domanda del quiz toccando Mercurio.",
      ca: "Demo: explorador 3D del sistema solar interior; s'arrossega el model per girar-lo, es toca la Terra per obrir el seu panell de dades i es respon una pregunta del qüestionari tocant Mercuri."
    }
  },
  {
    id: "landing-startup",
    url: "https://github.com/MarcusPicazo/claude-skills/tree/main/landing-startup",
    gif: "assets/claude-skills/landing-startup.gif",
    desc: {
      en: "Startup landing pages in the style of apptaylor.com: WebGL background, bento ecosystem, sourced problem figures, traction counters, 3D word spiral, team, platform downloads and Data Room. Bilingual ES/EN, no build step, with a Playwright checker included.",
      es: "Landings de startup al estilo de apptaylor.com: fondo WebGL, ecosistema en bento, cifras del problema con fuentes, contadores de tracción, espiral 3D de palabras, equipo, descargas por plataforma y Data Room. Bilingüe ES/EN, sin build y con un verificador de Playwright incluido.",
      it: "Landing page per startup nello stile di apptaylor.com: sfondo WebGL, ecosistema a bento, dati sul problema con fonti, contatori di trazione, spirale 3D di parole, team, download per piattaforma e Data Room. Bilingue ES/EN, senza build e con un verificatore Playwright incluso.",
      ca: "Landings de startup a l'estil d'apptaylor.com: fons WebGL, ecosistema en bento, xifres del problema amb fonts, comptadors de tracció, espiral 3D de paraules, equip, descàrregues per plataforma i Data Room. Bilingüe ES/EN, sense build i amb un verificador de Playwright inclòs."
    },
    example: {
      en: "“Build a landing like Taylor's for my neighborhood compost app, with a waitlist, team and Android download.”",
      es: "“Hazme una landing como la de Taylor para mi app de composta vecinal, con lista de espera, equipo y descarga para Android.”",
      it: "“Creami una landing come quella di Taylor per la mia app di compostaggio di quartiere, con lista d'attesa, team e download per Android.”",
      ca: "“Fes-me una landing com la de Taylor per a la meva app de compost veïnal, amb llista d'espera, equip i descàrrega per a Android.”"
    },
    alt: {
      en: "Demo: a landing page built with the skill for Brizna, a fictional neighborhood compost app, scrolling over a live green WebGL background: hero with a phone mockup of the app, short phrases over a video of a sprouting plant, the ecosystem bento, a text-only manifesto, problem cards still waiting for a sourced figure, technology, a section for organizations, a 3D word spiral, the team, downloads by platform, and the Data Room.",
      es: "Demo: landing hecha con la skill para Brizna, una app ficticia de composta vecinal, recorrida con scroll sobre un fondo WebGL verde en movimiento: hero con un mockup de celular de la app, frases cortas sobre un video de una planta que brota, el ecosistema en bento, un manifiesto solo de texto, tarjetas del problema esperando una cifra con fuente, tecnología, una sección para organizaciones, una espiral 3D de palabras, el equipo, descargas por plataforma y el Data Room.",
      it: "Demo: landing page creata con la skill per Brizna, un'app fittizia di compostaggio di quartiere, percorsa con lo scroll su uno sfondo WebGL verde in movimento: hero con il mockup di un telefono con l'app, frasi brevi su un video di una pianta che germoglia, l'ecosistema a bento, un manifesto di solo testo, schede del problema in attesa di un dato con fonte, tecnologia, una sezione per le organizzazioni, una spirale 3D di parole, il team, i download per piattaforma e il Data Room.",
      ca: "Demo: landing feta amb la skill per a Brizna, una app fictícia de compost veïnal, recorreguda amb scroll sobre un fons WebGL verd en moviment: hero amb un mockup de mòbil de l'app, frases curtes sobre un vídeo d'una planta que brota, l'ecosistema en bento, un manifest només de text, targetes del problema esperant una xifra amb font, tecnologia, una secció per a organitzacions, una espiral 3D de paraules, l'equip, descàrregues per plataforma i el Data Room."
    }
  }
];

const projectsData = [
  {
    id: "aura-3d",
    title: { en: "AURA 3D", es: "AURA 3D", it: "AURA 3D", ca: "AURA 3D" },
    color: "#6f4e37", category: { en: "Real Estate / 3D Selector", es: "Inmobiliario / Selector 3D", it: "Immobiliare / Selettore 3D", ca: "Immobiliari / Selector 3D" },
    desc: {
      en: "Aura 3D is an interactive 3D unit selector for real-estate developers, built under Tezontle 3D, my studio for 3D sales tools. Buyers explore a masterplan and a tower in the browser, filter units by real-time availability, check sunlight at any hour, step inside a unit, and request a quote - all on a reusable engine where a new client means a config file and a database, not new code.<br><br><strong>Key Features:</strong><br>• Real-time inventory: units are colored by status (available / reserved / sold) and update live through Supabase Realtime.<br>• Sunlight simulation: the real sun position by latitude, date and hour, highlighting the units that get afternoon sun.<br>• View from the unit: 360° photos or a procedurally furnished interior, with free look.<br>• Compare up to 3 units, share favorites by link, and generate a PDF quote with the payment scheme.<br>• Guided presentation tour and a touch-screen showroom mode that resets itself.<br>• Installable PWA that works offline, bilingual ES/EN, plus an admin panel and a sales CRM (private).<br><br><strong>Technologies:</strong><br>React, TypeScript (strict), React Three Fiber &amp; three.js, Zustand, Tailwind CSS, Supabase (Postgres, Auth, Realtime, RLS), Vite, Vercel.<br><br><div class=\"demo-note\"><strong>Note:</strong> Commercial demo with sample data for a fictional development (Torre Aura Del Valle). The source code is private and proprietary.</div>",
      es: "Aura 3D es un selector 3D interactivo de unidades para desarrolladoras inmobiliarias, construido bajo Tezontle 3D, mi estudio de herramientas de venta en 3D. El comprador explora el masterplan y una torre en el navegador, filtra por disponibilidad en tiempo real, revisa el asoleamiento a cualquier hora, entra a una unidad y pide su cotización, todo sobre un motor reutilizable: un cliente nuevo se resuelve con un archivo de configuración y una base de datos, no con código nuevo.<br><br><strong>Características Clave:</strong><br>• Inventario en tiempo real: las unidades se colorean por estado (disponible / apartada / vendida) y se actualizan en vivo con Supabase Realtime.<br>• Simulación de asoleamiento: la posición real del sol según latitud, fecha y hora, resaltando las unidades que reciben sol de tarde.<br>• Vista desde la unidad: fotos 360° o un interior amueblado generado por código, con giro libre.<br>• Comparador de hasta 3 unidades, favoritos que se comparten por liga y cotización en PDF con el esquema de pagos.<br>• Recorrido de presentación guiado y modo showroom para pantalla táctil que se reinicia solo.<br>• PWA instalable que funciona sin conexión, bilingüe ES/EN, más un panel de administración y un CRM de ventas (privados).<br><br><strong>Tecnologías:</strong><br>React, TypeScript (modo estricto), React Three Fiber y three.js, Zustand, Tailwind CSS, Supabase (Postgres, Auth, Realtime, RLS), Vite, Vercel.<br><br><div class=\"demo-note\"><strong>Nota:</strong> Demo comercial con datos de ejemplo de un desarrollo ficticio (Torre Aura Del Valle). El código fuente es privado y propietario.</div>",
      it: "Selettore 3D interattivo di unità per sviluppatori immobiliari, con disponibilità in tempo reale, simulazione solare e preventivo in PDF.", ca: "Selector 3D interactiu d'unitats per a promotors immobiliaris, amb disponibilitat en temps real, simulació solar i pressupost en PDF."
    },
    link: "https://aura-demo-kappa.vercel.app/aura",
    mainImg: "assets/aura-3d/aura-3d-video.mp4",
    previewImg: "assets/aura-3d/aura-3d-1.jpg",
    detailImgs: ["assets/aura-3d/aura-3d-video.mp4", "assets/aura-3d/aura-3d-1.jpg", "assets/aura-3d/aura-3d-2.jpg", "assets/aura-3d/aura-3d-3.jpg"]
  },
  {
    id: "taylor",
    title: { en: "TAYLOR", es: "TAYLOR", it: "TAYLOR", ca: "TAYLOR" },
    color: "#9d174d", category: { en: "Startup / Safe Mobility", es: "Startup / Movilidad Segura", it: "Startup / Mobilità Sicura", ca: "Startup / Mobilitat Segura" },
    desc: {
      en: "Taylor is a safety-first mobility platform for LATAM, built around real-time identity verification, encrypted trip monitoring, and trusted-contact safety tools - with dedicated experiences for riders, drivers, and institutional partners like schools and businesses. I co-founded Taylor and built the marketing site's core architecture and scroll-driven experience.<br><br><strong>Key Features:</strong><br>• Universal Verification: Real-time biometric facial matching linked to official IDs before every trip.<br>• Total Traceability: Encrypted GPS monitoring with consented, active audio assistance.<br>• 911 Integration: Direct connection with authorities on route anomalies.<br>• Social Impact: A share of every trip funds education programs for women in LATAM.<br><br><strong>Technologies:</strong><br>Tailwind CSS, Three.js (WebGL backgrounds), GSAP &amp; ScrollTrigger, Lenis, Chart.js.",
      es: "Taylor es una plataforma de movilidad enfocada en seguridad para LATAM, construida sobre verificación de identidad en tiempo real, monitoreo cifrado de viajes y herramientas de contactos de confianza - con experiencias dedicadas para pasajeros, conductores y socios institucionales como escuelas y empresas. Cofundé Taylor y construí la arquitectura central y la experiencia scroll-driven del sitio.<br><br><strong>Características Clave:</strong><br>• Verificación Universal: Coincidencia biométrica facial en tiempo real vinculada a identificaciones oficiales antes de cada viaje.<br>• Trazabilidad Total: Monitoreo GPS cifrado con asistencia de audio activa y consentida.<br>• Integración con el 911: Conexión directa con autoridades ante anomalías de ruta.<br>• Impacto Social: Parte de cada viaje financia programas educativos para mujeres en LATAM.<br><br><strong>Tecnologías:</strong><br>Tailwind CSS, Three.js (fondos WebGL), GSAP y ScrollTrigger, Lenis, Chart.js.",
      it: "Piattaforma di mobilità sicura per l'America Latina, cofondata e sviluppata con verifica dell'identità e monitoraggio dei viaggi in tempo reale.", ca: "Plataforma de mobilitat segura per a Llatinoamèrica, cofundada i desenvolupada amb verificació d'identitat i seguiment de viatges en temps real."
    },
    link: "https://apptaylor.com/", repo: "https://github.com/MarcusPicazo/Taylor-Website",
    mainImg: "assets/taylor/taylor-video.mp4",
    previewImg: "assets/taylor/taylor-1.jpg",
    detailImgs: ["assets/taylor/taylor-1.jpg", "assets/taylor/taylor-video.mp4", "assets/taylor/taylor-2.jpg", "assets/taylor/taylor-3.jpg", "assets/taylor/taylor-4.jpg"]
  },
  {
    id: "aura-landing",
    title: { en: "AURA LANDING", es: "AURA LANDING", it: "AURA LANDING", ca: "AURA LANDING" },
    color: "#a16207", category: { en: "Real Estate / Landing Page", es: "Inmobiliario / Landing Page", it: "Immobiliare / Landing Page", ca: "Immobiliari / Landing Page" },
    desc: {
      en: "A cinematic landing page for a real-estate pre-sale, built as a scroll-driven journey: as you scroll, the page glides from an aerial view to the facade, the lobby, the pool, the penthouse and the roof garden through video clips scrubbed frame by frame. It is the landing piece of the Tezontle 3D package, next to the 3D selector.<br><br><strong>Key Features:</strong><br>• Scroll-scrubbed video journey across six stops, with a progress rail and copy for each stop.<br>• Sections for typologies (five, from 62 to 180 m²), eight amenities, location, payment scheme, advisor, and FAQ.<br>• Floating WhatsApp button and prefilled messages for booking a visit.<br>• Static and fast: no backend, optimized images (WebP and JPEG) and a privacy notice page.<br><br><strong>Technologies:</strong><br>Astro, Tailwind CSS, GSAP, Lenis, TypeScript, Netlify.<br><br><div class=\"demo-note\"><strong>Note:</strong> Demo with sample content for a fictional development (Torre Aura Del Valle).</div>",
      es: "Una landing page cinematográfica para la preventa de un desarrollo inmobiliario, construida como un recorrido guiado por el scroll: al bajar, la página avanza de una vista aérea a la fachada, el lobby, la alberca, el penthouse y el roof garden mediante clips de video controlados cuadro por cuadro. Es la pieza de landing del paquete de Tezontle 3D, junto al selector 3D.<br><br><strong>Características Clave:</strong><br>• Recorrido en video controlado por el scroll a través de seis paradas, con riel de progreso y texto para cada parada.<br>• Secciones de tipologías (cinco, de 62 a 180 m²), ocho amenidades, ubicación, esquema de pagos, asesora y preguntas frecuentes.<br>• Botón flotante de WhatsApp y mensajes prellenados para agendar una visita.<br>• Estática y rápida: sin backend, imágenes optimizadas (WebP y JPEG) y página de aviso de privacidad.<br><br><strong>Tecnologías:</strong><br>Astro, Tailwind CSS, GSAP, Lenis, TypeScript, Netlify.<br><br><div class=\"demo-note\"><strong>Nota:</strong> Demo con contenido de ejemplo de un desarrollo ficticio (Torre Aura Del Valle).</div>",
      it: "Landing page cinematografica per la prevendita di uno sviluppo immobiliare, con video controllato dallo scroll.", ca: "Landing page cinematogràfica per a la preventa d'un desenvolupament immobiliari, amb vídeo controlat per l'scroll."
    },
    link: "https://demoauradelvalle.netlify.app", repo: "https://github.com/MarcusPicazo/aura-landing",
    mainImg: "assets/aura-landing/aura-landing-video.mp4",
    previewImg: "assets/aura-landing/aura-landing-1.jpg",
    detailImgs: ["assets/aura-landing/aura-landing-video.mp4", "assets/aura-landing/aura-landing-1.jpg", "assets/aura-landing/aura-landing-2.jpg", "assets/aura-landing/aura-landing-3.jpg", "assets/aura-landing/aura-landing-4.jpg", "assets/aura-landing/aura-landing-5.jpg", "assets/aura-landing/aura-landing-6.jpg", "assets/aura-landing/aura-landing-7.jpg"]
  },
  {
    id: "atlas",
    title: { en: "ATLAS", es: "ATLAS", it: "ATLAS", ca: "ATLAS" },
    color: "#1d4ed8", category: { en: "Science / Geography", es: "Ciencias / Geografía", it: "Scienza / Geografia", ca: "Ciències / Geografia" },
    desc: {
      en: "An interactive 3D web application developed to help students explore the world through Earth's continents and countries. Built with a focus on modern UI/UX, real-time data visualization, and seamless bilingual support.<br><br><strong>Key Features:</strong><br>• Dual Exploration Modes: Toggle between a macro 'Continents' view and a detailed 'Countries' view.<br>• Interactive Data Visualization: Custom hover effects, dynamic tooltips, procedural Canvas textures for transcontinental regions, and smooth altitude transitions.<br>• Dynamic Information Panel: Population, area, historical context, and key facts loaded asynchronously per region.<br>• Bilingual Support: Seamless English/Spanish switching without reloading.<br><br><strong>Technologies:</strong><br>HTML5, Vanilla JavaScript, Three.js &amp; Globe.gl, Tailwind CSS, Natural Earth GeoJSON.",
      es: "Una aplicación web 3D interactiva desarrollada para ayudar a los estudiantes a explorar el mundo a través de los continentes y países de la Tierra. Construida con un enfoque en UI/UX moderno, visualización de datos en tiempo real y soporte bilingüe fluido.<br><br><strong>Características Clave:</strong><br>• Modos de Exploración Dual: Alterna entre una vista macro de Continentes y una vista detallada de Países.<br>• Visualización de Datos Interactiva: Efectos hover personalizados, tooltips dinámicos, texturas procedurales (Canvas API) para regiones transcontinentales y transiciones suaves de altitud.<br>• Panel de Información Dinámico: Población, área, contexto histórico y datos clave cargados de forma asíncrona por región.<br>• Soporte Bilingüe: Cambio fluido entre inglés y español sin recargar la página.<br><br><strong>Tecnologías:</strong><br>HTML5, JavaScript Vanilla, Three.js y Globe.gl, Tailwind CSS, Natural Earth GeoJSON.",
      it: "Applicazione web 3D interattiva per esplorare il mondo attraverso continenti e paesi, con Three.js e Globe.gl.", ca: "Aplicació web 3D interactiva per explorar el món a través de continents i països, amb Three.js i Globe.gl."
    },
    link: "https://marcuspicazo.github.io/3d-world-explorer-ebvg/", repo: "https://github.com/MarcusPicazo/atlas-ebvg",
    mainImg: "assets/atlas/atlas-video.mp4",
    previewImg: "assets/atlas/atlas-1.jpg",
    detailImgs: ["assets/atlas/atlas-video.mp4", "assets/atlas/atlas-1.jpg", "assets/atlas/atlas-2.jpg", "assets/atlas/atlas-3.jpg"]
  },
  {
    id: "citsync",
    title: { en: "CIT SYNC", es: "CIT SYNC", it: "CIT SYNC", ca: "CIT SYNC" },
    color: "#0f766e", category: { en: "Tools", es: "Herramientas", it: "Strumenti", ca: "Eines" },
    desc: {
      en: "A Serverless Single Page Application (SPA) designed to manage resources, laboratories, and software requests at the Berta von Glümer IT Center. The platform operates with minimal latency, providing a robust and secure ecosystem for educational administration.<br><br><strong>Key Features:</strong><br>• Lab Management: Reservation system with availability validation.<br>• App Factory: Module for educational software requests using strict data validation.<br>• Equipment Loans: Real-time hardware inventory control.<br>• Admin Dashboard: Centralized interface with role-based access.<br><br><strong>Tech Stack:</strong><br>React, Tailwind CSS, Vite, Firebase (Auth & Firestore).<br><br><div class=\"demo-note\"><strong>Demo Access:</strong> Use password <em>1234</em> for all users.<br>Please sign in with password only (do not use Google Sign-In).<br>This is a public demo version for portfolio viewing.<br>Isolated sandbox instance with mock data — not connected to any production system.</div>",
      es: "Una Single Page Application (SPA) Serverless diseñada para gestionar recursos, laboratorios y solicitudes de software en el Centro de Informática Berta von Glümer. La plataforma opera con latencia mínima, ofreciendo un ecosistema robusto y seguro para la administración educativa.<br><br><strong>Características Clave:</strong><br>• Gestión de Laboratorios: Sistema de reservas con validación de disponibilidad.<br>• Fábrica de Apps: Módulo de solicitudes de software con validación estricta de datos.<br>• Préstamos de Equipo: Control de inventario de hardware en tiempo real.<br>• Dashboard de Administración: Interfaz centralizada con separación de roles.<br><br><strong>Tecnologías:</strong><br>React, Tailwind CSS, Vite, Firebase (Auth & Firestore).<br><br><div class=\"demo-note\"><strong>Acceso Demo:</strong> Usa la contraseña <em>1234</em> para todos los usuarios.<br>Por favor inicia sesión solo con contraseña (no uses Google Sign-In).<br>Esta es una versión demo pública para visualización del portafolio.<br>Instancia sandbox aislada con datos ficticios — sin conexión a ningún sistema en producción.</div>",
      it: "Una Single Page Application (SPA) Serverless progettata per gestire risorse.<br><br><div class=\"demo-note\"><strong>Accesso Demo:</strong> Usa la password <em>1234</em> per tutti gli utenti.<br>Accedi solo con password (non usare Google Sign-In).<br>Questa è una versione demo pubblica per la visualizzazione del portfolio.<br>Istanza sandbox isolata con dati fittizi — non collegata ad alcun sistema di produzione.</div>",
      ca: "Una Single Page Application (SPA) Serverless dissenyada per gestionar recursos.<br><br><div class=\"demo-note\"><strong>Accés Demo:</strong> Utilitza la contrasenya <em>1234</em> per a tots els usuaris.<br>Si us plau, inicia sessió només amb contrasenya (no utilitzis Google Sign-In).<br>Aquesta és una versió de demostració pública per a la visualització del portafoli.<br>Instància sandbox aïllada amb dades fictícies — sense connexió a cap sistema de producció.</div>"
    },
    note: {
      en: "<strong>Developer Note:</strong> All interactive web apps, the digital whiteboard, and other tools integrated into this platform were developed entirely by me (Marcus Escalona) as part of my role creating academic solutions for the institution's classes.<br><br><strong>Backend extension:</strong> a separate C# / ASP.NET Core service (CIT-Sync Rules API, built on this public demo with fictional data) moves the booking rules from the browser to the server: resource and capacity checks, an approve / reject / cancel state machine, EF Core + SQL Server, automated tests and CI. Rule versioning and the evaluation engine are the next phases.",
      es: "<strong>Nota del Desarrollador:</strong> Todas las aplicaciones web interactivas, la pizarra digital y demás herramientas integradas en esta plataforma fueron desarrolladas íntegramente por mí (Marcus Escalona), como parte de mi labor creando soluciones académicas para las clases de la institución.<br><br><strong>Extensión de backend:</strong> un servicio aparte en C# / ASP.NET Core (CIT-Sync Rules API, construido sobre este demo público con datos ficticios) mueve las reglas de reserva del navegador al servidor: validación de recurso y capacidad, máquina de estados (aprobar, rechazar, cancelar), EF Core + SQL Server, pruebas automatizadas y CI. El versionado de reglas y el motor de evaluación son las siguientes fases.",
      it: "<strong>Nota dello Sviluppatore:</strong> Tutte le web app interattive, la lavagna digitale e altri strumenti integrati in questa piattaforma sono stati sviluppati interamente da me (Marcus Escalona) come parte del mio ruolo nella creazione di soluzioni accademiche per l'istituto.<br><br><strong>Estensione backend:</strong> un servizio separato in C# / ASP.NET Core (CIT-Sync Rules API, costruito su questa demo pubblica con dati fittizi) sposta le regole di prenotazione dal browser al server: controllo di risorsa e capacità, stati approva / rifiuta / annulla, EF Core + SQL Server, test automatici e CI.",
      ca: "<strong>Nota del Desenvolupador:</strong> Totes les aplicacions web interactives, la pissarra digital i altres eines integrades en aquesta plataforma van ser desenvolupades íntegrament per mi (Marcus Escalona) com a part de la meva tasca creant solucions acadèmiques per a la institució.<br><br><strong>Extensió de backend:</strong> un servei apart en C# / ASP.NET Core (CIT-Sync Rules API, construït sobre aquesta demo pública amb dades fictícies) mou les regles de reserva del navegador al servidor: validació de recurs i capacitat, màquina d'estats (aprovar, rebutjar, cancel·lar), EF Core + SQL Server, proves automatitzades i CI."
    },
    link: "https://marcuspicazo.github.io/cit-sync/", repo: "https://github.com/MarcusPicazo/cit-sync", repo2: { url: "https://github.com/MarcusPicazo/cit-sync-rules-api", label: { en: "Rules API (.NET)", es: "API de reglas (.NET)", it: "API regole (.NET)", ca: "API de regles (.NET)" } },
    mainImg: "assets/CITSYNC/CitSyncVideo.mp4", 
    previewImg: "assets/previews/citsync.jpg",
    detailImgs: ["assets/CITSYNC/CitSyncVideo.mp4", "assets/CITSYNC/CS1.jpg", "assets/CITSYNC/CS2.jpg", "assets/CITSYNC/CS3.jpg", "assets/CITSYNC/CS4.jpg"]
  },
  {
    id: "solar",
    title: { en: "SOLAR SYSTEM", es: "SISTEMA SOLAR", it: "SISTEMA SOLARE", ca: "SISTEMA SOLAR" },
    color: "#1e1b4b", category: { en: "Science / Physics", es: "Ciencias / Física", it: "Scienza / Fisica", ca: "Ciències / Física" },
    desc: {
      en: 'An interactive 3D web experience developed to explore our stellar neighborhood. This educational project allows users to navigate through the solar system, learn fun facts about planets, and visualize procedurally generated textures in the browser.<br><br><strong>Key Features:</strong><br>• Interactive 3D Environment: Real-time rendering using Three.js.<br>• Procedural Textures: Planets and stars are generated using the Canvas 2D API, eliminating the need to load heavy image assets.<br>• Bilingual Support: Dynamic interface in English and Spanish.<br><br><strong>Technologies:</strong><br>HTML5, CSS3, Vanilla JavaScript, Three.js',
      es: 'Una experiencia web 3D interactiva desarrollada para explorar nuestro vecindario estelar. Este proyecto educativo permite a los usuarios navegar por el sistema solar, aprender datos curiosos sobre los planetas y visualizar texturas generadas procedimentalmente en el navegador.<br><br><strong>Características Clave:</strong><br>• Entorno 3D Interactivo: Renderizado en tiempo real usando Three.js.<br>• Texturas Procedimentales: Planetas y estrellas generados con la API Canvas 2D, eliminando la necesidad de cargar imágenes pesadas.<br>• Soporte Bilingüe: Interfaz dinámica en inglés y español.<br><br><strong>Tecnologías:</strong><br>HTML5, CSS3, Vanilla JavaScript, Three.js',
      it: 'Un\'esperienza web 3D interattiva sviluppata per esplorare il nostro vicinato stellare.', ca: 'Una experiència web 3D interactiva desenvolupada per explorar el nostre veïnatge estel·lar.'
    },
    link: "https://marcuspicazo.github.io/solar-system-ebvg/", repo: "https://github.com/MarcusPicazo/solar-system-ebvg",
    mainImg: "assets/solar-system/solar-ebvg.mp4",
    previewImg: "assets/previews/solar-system.jpg",
    detailImgs: ["assets/solar-system/solar-ebvg.mp4", "assets/solar-system/S1.jpg", "assets/solar-system/S2.jpg"]
  },
  {
    id: "bodega-abierta",
    title: { en: "BODEGA ABIERTA", es: "BODEGA ABIERTA", it: "BODEGA ABIERTA", ca: "BODEGA ABIERTA" },
    color: "#78716c", category: { en: "Backend / Warehouse Management", es: "Backend / Gestión de Almacén", it: "Backend / Gestione del Magazzino", ca: "Backend / Gestió de Magatzem" },
    desc: {
      en: "Bodega Abierta is an open-source (Apache-2.0) warehouse management system for Mexican food banks (RapiJazz A.C.). I wrote the product specification and designed the interface (a full design system and dozens of screens), and I am building the core API in C# / ASP.NET Core; an offline-first Next.js PWA will consume it later.<br><br><strong>Key Features (API, phase 3):</strong><br>• Multi-tenant by food bank: an EF Core global query filter on the tenant isolates each food bank's data, with integration tests that prove tenant A cannot read tenant B.<br>• Donors, products and storage locations; a donation intake creates one inventory lot per line, all or nothing.<br>• Inventory lots in FEFO order (first expired, first out) with filters by status and expiry date.<br>• Versioned policy sets with an approval workflow (Draft, Pending approval, Active, Retired): the submitter cannot approve their own version and only one version can be active.<br>• Automatic audit trail: every create, update and delete is recorded with before/after values, actor and timestamp in the same transaction.<br>• Optimistic concurrency with ETag / If-Match, and RFC 9457 ProblemDetails errors with business-rule codes.<br><br><strong>Designed, not built yet:</strong> barcode and OCR expiry-date scanning, alerts, delivery calendar, donor impact portal and sustainability reports.<br><br><strong>Technologies:</strong><br>C#, ASP.NET Core (.NET 10), EF Core, SQL Server, Docker, xUnit, Testcontainers, GitHub Actions. Interface design in Google Stitch. Planned client: Next.js PWA.<br><br><div class=\"demo-note\"><strong>Note:</strong> In development. The images are interface designs, not the running app; the API is under active development and there is no public demo yet.</div>",
      es: "Bodega Abierta es un sistema de gestión de almacén de código abierto (Apache-2.0) para bancos de alimentos en México (RapiJazz A.C.). Escribí la especificación de producto y diseñé la interfaz (un sistema de diseño completo y decenas de pantallas), y estoy construyendo la API central en C# / ASP.NET Core; más adelante la consumirá una PWA offline-first en Next.js.<br><br><strong>Características Clave (API, fase 3):</strong><br>• Multi-cliente por banco de alimentos: un filtro global de EF Core sobre el cliente aísla los datos de cada banco, con pruebas de integración que demuestran que un cliente A no puede leer los datos de un cliente B.<br>• Donantes, productos y ubicaciones de almacén; una recepción de donativo crea un lote de inventario por línea, todo o nada.<br>• Lotes de inventario en orden FEFO (primero en caducar, primero en salir) con filtros por estado y fecha de caducidad.<br>• Conjuntos de políticas versionados con flujo de aprobación (Borrador, Pendiente de aprobación, Activo, Retirado): quien lo envía no puede aprobar su propia versión y solo puede haber una versión activa.<br>• Bitácora de auditoría automática: cada alta, cambio y baja se registra con valores antes/después, autor y fecha en la misma transacción.<br>• Concurrencia optimista con ETag / If-Match y errores ProblemDetails (RFC 9457) con códigos de regla de negocio.<br><br><strong>Diseñado, aún sin construir:</strong> escaneo de códigos de barras y lectura OCR de fechas de caducidad, alertas, calendario de entregas, portal de impacto para donantes y reportes de sostenibilidad.<br><br><strong>Tecnologías:</strong><br>C#, ASP.NET Core (.NET 10), EF Core, SQL Server, Docker, xUnit, Testcontainers, GitHub Actions. Diseño de interfaz en Google Stitch. Cliente planeado: PWA en Next.js.<br><br><div class=\"demo-note\"><strong>Nota:</strong> En desarrollo. Las imágenes son diseños de la interfaz, no la aplicación en funcionamiento; la API está en desarrollo activo y todavía no hay demo pública.</div>",
      it: "API backend in C# / ASP.NET Core per la gestione del magazzino dei banchi alimentari messicani (RapiJazz A.C.): multi-cliente, lotti FEFO, politiche versionate con approvazione e audit automatico. Interfaccia progettata in Stitch. In sviluppo.", ca: "API de backend en C# / ASP.NET Core per a la gestió de magatzem dels bancs d'aliments de Mèxic (RapiJazz A.C.): multiclient, lots FEFO, polítiques versionades amb aprovació i auditoria automàtica. Interfície dissenyada a Stitch. En desenvolupament."
    },
    repo: "https://github.com/MarcusPicazo/bodega-abierta",
    mainImg: "assets/bodega-abierta/bodega-1.jpg",
    previewImg: "assets/bodega-abierta/bodega-1.jpg",
    detailImgs: ["assets/bodega-abierta/bodega-1.jpg", "assets/bodega-abierta/bodega-3.jpg", "assets/bodega-abierta/bodega-4.jpg", "assets/bodega-abierta/bodega-2.jpg", "assets/bodega-abierta/bodega-5.jpg"]
  },
  {
    id: "lavaebvg",
    title: { en: "LAVA EBVG", es: "LAVA EBVG", it: "LAVA EBVG", ca: "LAVA EBVG" },
    color: "#6b1307", category: { en: "Games / Education", es: "Juegos / Educación", it: "Giochi / Educazione", ca: "Jocs / Educació" },
    desc: {
      en: "An interactive 3D parkour web minigame, developed entirely with native web technologies and Three.js. Created as a gamified educational experience for the Berta von Glümer School (2025), it allows students to learn and answer questions about sci-fi and dystopian books while jumping between platforms. This project reflects the intersection between systems engineering and educational innovation.<br><br><strong>Technologies & Skills:</strong><br>• JavaScript (ES6+): Event-driven logic, custom physics, raycasting collision detection, and real-time i18n.<br>• Three.js / WebGL: Custom meshes, procedurally generated canvas textures, and animated lava shaders.<br>• HTML5 & CSS3: Modular architecture, UI overlays, and native CSS animations.<br>• Game Design: Advanced mechanics like Coyote Time, momentum multipliers, and dynamic death zones.",
      es: "Un minijuego web interactivo en 3D estilo Parkour, desarrollado íntegramente con tecnologías nativas web y Three.js. Creado como una experiencia gamificada para la escuela Berta von Glümer (2025), permite a los estudiantes responder preguntas sobre libros de ciencia ficción mientras saltan entre plataformas. Refleja la intersección entre ingeniería de sistemas e innovación educativa.<br><br><strong>Tecnologías y Habilidades:</strong><br>• JavaScript (ES6+): Lógica orientada a eventos, físicas personalizadas, colisiones por Raycasting e i18n en tiempo real.<br>• Three.js / WebGL: Mallas personalizadas, texturas procedurales (Canvas API) y shaders de lava animada.<br>• HTML5 & CSS3: Arquitectura modular, UI superpuesta y animaciones nativas.<br>• Game Design: Mecánicas avanzadas como Coyote Time, multiplicador de impulso y zonas de muerte dinámicas.",
      it: "Un minigioco web 3D interattivo in stile Parkour.", ca: "Un minijoc web 3D interactiu d'estil Parkour."
    },
    link: "https://marcuspicazo.github.io/lava-parkour-game-EBVG/", repo: "https://github.com/MarcusPicazo/lava-parkour-game-EBVG",
    mainImg: "assets/LAVA/Lava-no-questions.mp4", 
    previewImg: "assets/previews/lava.jpg",
    detailImgs: ["assets/LAVA/lava-questions.mp4", "assets/LAVA/LAVA1.jpg", "assets/LAVA/LAVA2.jpg", "assets/LAVA/LAVA3.jpg", "assets/LAVA/Lava-no-questions.mp4"]
  },
  {
    id: "ebvghoot",
    title: { en: "EBVG HOOT", es: "EBVG HOOT", it: "EBVG HOOT", ca: "EBVG HOOT" },
    color: "#3b0764", category: { en: "Tools / Education", es: "Herramientas / Educación", it: "Strumenti / Educazione", ca: "Eines / Educació" },
    desc: {
      en: "ebvg-hoot is a real-time interactive learning platform (Kahoot clone), developed exclusively to transform computer science education at the Berta von Glümer School.<br><br><strong>Architecture and Refactoring:</strong><br>The project was migrated from a monolithic prototype to a professional, scalable modular structure using Vite:<br>• Separation of Concerns (SoC): UI, business logic, and backend services are strictly separated.<br>• Custom Hooks: Complex Firebase logic (WebSockets, Auth, Storage) extracted into reusable hooks.<br>• Modular Components: UI broken down into clean presentational components.<br>• Asset Optimization: Implementation of Three.js via NPM for high-performance background animations.<br><br><strong>Tech Stack:</strong><br>Frontend: React.js, Tailwind CSS, Three.js, Lucide React.<br>Backend as a Service: Firebase (Anonymous Auth, Firestore, Cloud Storage).<br>Build Tool: Vite.",
      es: "ebvg-hoot es una plataforma de aprendizaje interactivo en tiempo real (clon de Kahoot), desarrollada exclusivamente para transformar la educación informática en la Escuela Berta von Glümer.<br><br><strong>Arquitectura y Refactorización:</strong><br>El proyecto migró de un prototipo monolítico a una estructura modular profesional usando Vite:<br>• Separación de Responsabilidades (SoC): UI, lógica de negocio y backend están estrictamente separados.<br>• Custom Hooks: Lógica compleja de Firebase extraída en hooks reutilizables.<br>• Componentes Modulares: UI dividida en componentes presentacionales limpios.<br>• Optimización de Assets: Implementación de Three.js para animaciones de alto rendimiento.<br><br><strong>Tecnologías:</strong><br>Frontend: React.js, Tailwind CSS, Three.js, Lucide React.<br>Backend: Firebase (Auth Anónimo, Firestore, Cloud Storage).<br>Build Tool: Vite.",
      it: "Piattaforma di apprendimento interattivo in tempo reale (clone di Kahoot).", ca: "Plataforma d'aprenentatge interactiu en temps real (clon de Kahoot)."
    },
    link: "https://marcuspicazo.github.io/ebvg-hoot/", repo: "https://github.com/MarcusPicazo/ebvg-hoot",
    mainImg: "assets/EBVGKAHOOT/EBVGHOOTPRODUCTVIDEO.mp4",
    previewImg: "assets/previews/ebvg-hoot.jpg",
    detailImgs: ["assets/EBVGKAHOOT/EBVGHOOTPRODUCTVIDEO.mp4", "assets/EBVGKAHOOT/K1.jpg", "assets/EBVGKAHOOT/K2.jpg", "assets/EBVGKAHOOT/K3.jpg", "assets/EBVGKAHOOT/K4.jpg", "assets/EBVGKAHOOT/K5.jpg", "assets/EBVGKAHOOT/ebvg-kahoot-demo.mp4"]
  },
  {
    id: "taylor-app",
    title: { en: "TAYLOR APP", es: "TAYLOR APP", it: "TAYLOR APP", ca: "TAYLOR APP" },
    color: "#FF3E81", category: { en: "Startup / Mobile App", es: "Startup / App Móvil", it: "Startup / App Mobile", ca: "Startup / App Mòbil" },
    desc: {
      en: "Taylor's mobile app (Flutter, iOS &amp; Android) is the product I lead as CTO &amp; CPO - a single app with three modes: Passenger, Driver, and Business. The tone is protective but modern: the product communicates protection, never fear.<br><br><strong>Key Features:</strong><br>• Passenger: live map, real address search, three ride tiers (Go / Pro / Max), live driver tracking, and a Safety tab (SOS, live location sharing, emergency contacts).<br>• Driver: online status, ride requests with an acceptance countdown, slide-to-confirm trip lifecycle, transparent earnings breakdown.<br>• Business (B2B): recurring night-shift scheduling and a live \"Tonight\" board, so companies know everyone got home safely.<br><br><strong>Technologies:</strong><br>Flutter &amp; Dart, Riverpod, go_router, Google Maps SDK &amp; Places API, geolocator, Firebase Cloud Firestore, Lottie &amp; custom CustomPainter animations. Identity verification (face + document recognition) is designed into onboarding and planned on the AI roadmap.<br><br><div class=\"demo-note\"><strong>Android only, direct APK install (not on Google Play yet):</strong><br>1. Tap Install APK and wait for the download.<br>2. Open the downloaded file from your notification bar or Downloads folder.<br>3. Allow \"install from this source\" when prompted - normal for apps outside the store.<br>4. Tap Install, then Open.<br>If you see a \"not verified by Play Protect\" warning, choose Install anyway - happens with any app installed outside the store.</div>",
      es: "La app móvil de Taylor (Flutter, iOS y Android) es el producto que lidero como CTO y CPO - una sola app con tres modos: Pasajera, Conductora y Empresas. El tono es protector pero moderno: el producto comunica protección, nunca miedo.<br><br><strong>Características Clave:</strong><br>• Pasajera: mapa en vivo, búsqueda real de direcciones, tres niveles de viaje (Go / Pro / Max), seguimiento en vivo del conductor y una pestaña de Seguridad (SOS, compartir ubicación en vivo, contactos de emergencia).<br>• Conductora: estado en línea, solicitudes de viaje con cuenta regresiva de aceptación, ciclo de vida del viaje por deslizamiento, desglose transparente de ganancias.<br>• Empresas (B2B): programación recurrente de turnos nocturnos y un tablero \"Esta Noche\" en vivo, para que las empresas sepan que todo su equipo llegó bien a casa.<br><br><strong>Tecnologías:</strong><br>Flutter y Dart, Riverpod, go_router, Google Maps SDK y Places API, geolocator, Firebase Cloud Firestore, Lottie y animaciones personalizadas con CustomPainter. La verificación de identidad (reconocimiento facial y de documentos) está diseñada en el onboarding y planeada en el roadmap de IA.<br><br><div class=\"demo-note\"><strong>Solo Android, instalación directa por APK (aún no está en Google Play):</strong><br>1. Toca Install APK y espera a que descargue.<br>2. Abre el archivo descargado desde tu barra de notificaciones o la carpeta de Descargas.<br>3. Permite \"instalar desde esta fuente\" cuando te lo pida - es normal en apps que aún no están en la tienda.<br>4. Toca Instalar y luego Abrir.<br>Si aparece una advertencia de \"no verificada por Play Protect\", elige Instalar de todas formas - pasa con cualquier app instalada fuera de la tienda.</div>",
      it: "L'app mobile di Taylor (Flutter, iOS e Android) con tre modalità: Passeggera, Conducente e Aziende, progettata per la sicurezza delle donne.<br><br><div class=\"demo-note\"><strong>Solo Android, installazione diretta tramite APK (non ancora su Google Play).</strong></div>", ca: "L'app mòbil de Taylor (Flutter, iOS i Android) amb tres modes: Passatgera, Conductora i Empreses, dissenyada per a la seguretat de les dones.<br><br><div class=\"demo-note\"><strong>Només Android, instal·lació directa per APK (encara no a Google Play).</strong></div>"
    },
    link: "https://apptaylor.com/app/taylor-v0.1.0.apk", repo: "https://github.com/MarcusPicazo/Taylor-App",
    mainImg: "assets/taylor-app/taylor-app-1.jpg",
    previewImg: "assets/taylor-app/taylor-app-1.jpg",
    detailImgs: ["assets/taylor-app/taylor-app-1.jpg"]
  },
  {
    id: "taylor-desktop",
    title: { en: "TAYLOR DESKTOP", es: "TAYLOR DESKTOP", it: "TAYLOR DESKTOP", ca: "TAYLOR DESKTOP" },
    color: "#1A1A1A", category: { en: "Startup / Desktop Tool", es: "Startup / Herramienta de Escritorio", it: "Startup / Strumento Desktop", ca: "Startup / Eina d'Escriptori" },
    desc: {
      en: "Taylor Business Desktop is a Windows/macOS panel for the companies and schools that use Taylor, letting the account owner track their team's rides live, schedule recurring routes, manage staff, and review history and billing from one place.<br><br><strong>Key Features:</strong><br>• Tonight: live tracking of the night's rides as a list, kanban board, or real-time map, with no-show alerts.<br>• Schedule: recurring ride series by day/time/route, list or monthly calendar view.<br>• Team: add or deactivate employees/students, search, profile photos.<br>• Account: company details, Taylor Credits wallet, payment methods, dark/light theme, Spanish and English.<br><br><strong>Technologies:</strong><br>Flutter (Windows &amp; macOS desktop), Google Maps via WebView2.<br><br><div class=\"demo-note\"><strong>Note:</strong> Runs on simulated data (no live backend yet) - a fully working, end-to-end panel built for product demos and usability testing, not production use.</div>",
      es: "Taylor Business Desktop es un panel para Windows/macOS pensado para las empresas y escuelas que usan Taylor, permitiendo a la persona responsable de la cuenta rastrear los viajes de su equipo en vivo, programar rutas recurrentes, gestionar personal y revisar historial y facturación desde un solo lugar.<br><br><strong>Características Clave:</strong><br>• Esta Noche: seguimiento en vivo de los viajes de la noche como lista, tablero kanban o mapa en tiempo real, con alertas de inasistencia.<br>• Programación: series de viajes recurrentes por día/hora/ruta, vista de lista o calendario mensual.<br>• Equipo: agregar o desactivar empleados/estudiantes, búsqueda, fotos de perfil.<br>• Cuenta: datos de la empresa, monedero de Taylor Credits, métodos de pago, tema claro/oscuro, español e inglés.<br><br><strong>Tecnologías:</strong><br>Flutter (escritorio Windows y macOS), Google Maps vía WebView2.<br><br><div class=\"demo-note\"><strong>Nota:</strong> Funciona con datos simulados (aún sin backend en vivo) - un panel completamente funcional de principio a fin, construido para demos de producto y pruebas de usabilidad, no para producción.</div>",
      it: "Pannello Windows/macOS per aziende e scuole che usano Taylor, per tracciare le corse del team, programmare turni e gestire il personale.", ca: "Panell Windows/macOS per a empreses i escoles que usen Taylor, per fer seguiment dels trajectes de l'equip, programar torns i gestionar el personal."
    },
    link: "https://apptaylor.com/app/taylor-business-desktop-demo.zip", repo: "https://github.com/MarcusPicazo/Taylor-Desktop",
    mainImg: "assets/taylor-desktop/taylor-desktop-1.jpg",
    previewImg: "assets/taylor-desktop/taylor-desktop-1.jpg",
    detailImgs: ["assets/taylor-desktop/taylor-desktop-dashboard.jpg", "assets/taylor-desktop/taylor-desktop-agenda.jpg"]
  },
  {
    id: "artstudio",
    title: { en: "ART STUDIO", es: "ESTUDIO DE ARTE", it: "STUDIO D'ARTE", ca: "ESTUDI D'ART" },
    color: "#831843", category: { en: "Art", es: "Arte", it: "Arte", ca: "Art" },
    desc: {
      en: 'An interactive 3D web experience built to help elementary school students learn how to mix colors and draw creatively. Developed entirely as a browser-native application, it combines a dynamic UI with 3D rendering to create an engaging, gamified learning environment.<br><br><strong>Features:</strong><br>• 3D Interactive Environment: Built with Three.js to render a stylized nature scene with an interactive easel and an animated 3D owl character.<br>• Dynamic Raycasting Canvas: Raycaster-based interactions allow users to paint directly onto a 3D mesh.<br>• Color Mixing Logic: Logically combine different base colors to generate new ones on the fly.<br>• Bilingual Support & Guided Tutorial.<br><br><strong>Technologies Used:</strong><br>HTML5 & CSS3, JavaScript (ES6 Modules), Three.js / WebGL, HTML Canvas API.',
      es: 'Una experiencia web 3D interactiva construida para ayudar a estudiantes de primaria a aprender a mezclar colores y dibujar creativamente. Combina una UI dinámica con renderizado 3D para crear un entorno gamificado.<br><br><strong>Características:</strong><br>• Entorno 3D Interactivo: Construido con Three.js, incluye un caballete interactivo y un búho 3D animado.<br>• Canvas con Raycasting: Pinta directamente sobre un mesh 3D usando el ratón o toques.<br>• Lógica de Mezcla de Colores: Modo de mezcla incorporado para combinar colores base.<br>• Soporte Bilingüe y Tutorial Guiado.<br><br><strong>Tecnologías Utilizadas:</strong><br>HTML5 & CSS3, JavaScript (ES6 Modules), Three.js / WebGL, HTML Canvas API.',
      it: "Un'esperienza web 3D interattiva creata per aiutare gli studenti.", ca: "Una experiència web 3D interactiva construïda per ajudar els estudiants."
    },
    link: "https://marcuspicazo.github.io/art-studio-ebvg/", repo: "https://github.com/MarcusPicazo/art-studio-ebvg",
    mainImg: "assets/ARTSTUDIO/EBVGARTSTUDIO.mp4", 
    previewImg: "assets/previews/art-studio.jpg",
    detailImgs: ["assets/ARTSTUDIO/EBVGARTSTUDIO.mp4", "assets/ARTSTUDIO/A1.jpg", "assets/ARTSTUDIO/K2.jpg", "assets/ARTSTUDIO/K3.jpg"]
  },
  {
    id: "renaissance",
    title: { en: "RENAISSANCE", es: "RENACIMIENTO", it: "RINASCIMENTO", ca: "RENAIXEMENT" },
    color: "#166534", 
    category: { en: "Art / History", es: "Arte / Historia", it: "Arte / Storia", ca: "Art / Història" },
    desc: {
      en: 'An immersive, interactive 3D web application developed for the art students of the Berta von Glümer School (EBVG). This educational project allows users to navigate through a virtual museum featuring iconic Renaissance masterpieces, learning about history and art techniques through an interactive owl guide.<br><br><strong>Technologies & Technical Skills:</strong><br>• Core: HTML5, CSS3, JavaScript (ES6+)<br>• 3D Library: Three.js (WebGL rendering, Lighting, Raycasting, Physics/Collisions)<br>• Controls: PointerLockControls for first-person navigation (Desktop & Mobile touch support)<br>• Architecture: Modular component-based logic, clean separation of concerns.',
      es: 'Una aplicación web 3D inmersiva e interactiva desarrollada para estudiantes de arte de la Escuela Berta von Glümer (EBVG). Este proyecto educativo permite navegar por un museo virtual con obras maestras del Renacimiento, aprendiendo técnicas de historia y arte a través de un búho guía interactivo.<br><br><strong>Tecnologías y Habilidades:</strong><br>• Core: HTML5, CSS3, JavaScript (ES6+)<br>• Librería 3D: Three.js (Renderizado WebGL, Iluminación, Raycasting, Físicas/Colisiones)<br>• Controles: PointerLockControls para navegación en primera persona.<br>• Arquitectura: Lógica basada en componentes modulares.',
      it: "Museo virtuale 3D interattivo con capolavori.", ca: "Museu virtual 3D interactiu amb obres mestres."
    },
    link: "https://marcuspicazo.github.io/ebvg-renaissance-gallery/", repo: "https://github.com/MarcusPicazo/ebvg-renaissance-gallery",
    mainImg: "assets/RENACIMIENTO/GALLERYVIDEO.mp4", 
    previewImg: "assets/previews/renaissance.jpg",
    detailImgs: ["assets/RENACIMIENTO/GALLERYVIDEO.mp4", "assets/RENACIMIENTO/GALLERY1.jpg", "assets/RENACIMIENTO/GALLERY2.jpg", "assets/RENACIMIENTO/GALLERY3.jpg"]
  },
  {
    id: "dna",
    title: { en: "DNA STRUCTURE", es: "EL ADN", it: "STRUTTURA DEL DNA", ca: "L'ADN" },
    color: "#7f1d1d", 
    category: { en: "Science / Biology", es: "Ciencias / Biología", it: "Scienza / Biologia", ca: "Ciències / Biologia" },
    desc: {
      en: 'DNA Journey is an interactive 3D web application designed to explore the molecular architecture of human DNA. Developed as a high-fidelity digital documentation tool, it allows users to navigate through a meticulously constructed 3D double helix, inspecting key biological components.<br><br><strong>Technical Highlights:</strong><br>• 3D Rendering: Implementation of Three.js for complex geometry generation, dynamic lighting, and particle environments.<br>• Cinematic Animations: Utilization of GSAP to manage precise camera movements and UI interactions tied to scroll events.<br>• Modern UI: Styled with Tailwind CSS to achieve a sci-fi, scientific, and immersive interface.<br>• Modular Architecture: Clean separation of concerns (HTML, CSS, JS).',
      es: 'DNA Journey es una aplicación web 3D interactiva diseñada para explorar la arquitectura molecular del ADN humano. Permite a los usuarios navegar a través de una doble hélice 3D construida meticulosamente para inspeccionar componentes biológicos clave.<br><br><strong>Aspectos Técnicos:</strong><br>• Renderizado 3D: Implementación de Three.js para generación de geometría compleja, iluminación dinámica y partículas.<br>• Animaciones Cinemáticas: Uso de GSAP para gestionar movimientos precisos de cámara ligados a eventos de scroll.<br>• UI Moderna: Estilizado con Tailwind CSS para lograr una interfaz de ciencia ficción inmersiva.<br>• Arquitectura Modular: Separación limpia de código (HTML, CSS, JS).',
      it: "Applicazione web 3D interattiva progettata per esplorare il DNA.", ca: "Aplicació web 3D interactiva dissenyada per explorar l'ADN."
    },
    link: "https://marcuspicazo.github.io/dna-journey-ebvg/", repo: "https://github.com/MarcusPicazo/dna-journey-ebvg",
    mainImg: "assets/DNA/DNAVIDEO.mp4", 
    previewImg: "assets/previews/dna.jpg",
    detailImgs: ["assets/DNA/DNAVIDEO.mp4", "assets/DNA/DNA1.jpg", "assets/DNA/DNA2.jpg"]
  },
  {
    id: "arcade",
    title: { en: "STUDENT ARCADE", es: "STUDENT ARCADE", it: "STUDENT ARCADE", ca: "STUDENT ARCADE" },
    color: "#a21caf", category: { en: "Games / Gallery", es: "Juegos / Galería", it: "Giochi / Galleria", ca: "Jocs / Galeria" },
    desc: {
      en: "An interactive 3D virtual exhibition hall designed to showcase the amazing technical projects created by my elementary and middle school computer science students. As their teacher, I taught them how to build their games and websites from scratch. We then collaboratively built this 3D gallery together, with me leading the development, to highlight our favorite projects. Step inside and explore the creativity of the next generation of developers!<br><br><strong>Features:</strong><br>• First-Person 3D Navigation: Explore using WASD and mouse controls.<br>• Three Interactive Rooms: Dedicated spaces for Arcade Games, Web Development, and UX Design.<br>• Figma-Style UX Canvas: Infinite canvas with drag-to-scroll to explore full-scale app mockups.<br>• Bilingual UI: Real-time toggling between English and Spanish.<br><br><strong>Technologies Used:</strong><br>HTML5, CSS3, JavaScript (ES6+), Three.js (WebGL), Tailwind CSS, Panzoom.",
      es: "Una sala de exposición virtual en 3D diseñada para mostrar los increíbles proyectos técnicos creados por mis estudiantes de primaria y secundaria. Como su profesor, les enseñé a desarrollar sus juegos y sitios web desde cero, y luego construimos colaborativamente esta galería 3D, bajo mi liderazgo técnico, para destacar nuestros proyectos favoritos. ¡Entra y explora la creatividad de la próxima generación de desarrolladores!<br><br><strong>Características:</strong><br>• Navegación 3D en Primera Persona: Controles WASD y ratón.<br>• Tres Salas Interactivas: Espacios para Juegos Arcade, Desarrollo Web y Diseño UX.<br>• Canvas UX estilo Figma: Lienzo infinito interactivo para explorar mockups a escala real.<br>• UI Bilingüe: Alternancia en tiempo real entre Inglés y Español.<br><br><strong>Tecnologías:</strong><br>HTML5, CSS3, JavaScript (ES6+), Three.js (WebGL), Tailwind CSS, Panzoom.",
      it: "Galleria 3D interattiva costruita in collaborazione con i miei studenti.", ca: "Galeria 3D interactiva construïda en col·laboració amb els meus estudiants."
    },
    link: "https://marcuspicazo.github.io/3d-student-portfolio/", repo: "https://github.com/MarcusPicazo/3d-student-portfolio",
    mainImg: "assets/ARCADE/ARCADEVIDEO.mp4",
    previewImg: "assets/previews/arcade.jpg",
    detailImgs: ["assets/ARCADE/ARCADEVIDEO.mp4", "assets/ARCADE/ARC1.jpg", "assets/ARCADE/ARC2.jpg", "assets/ARCADE/ARC3.jpg"]
  },
  {
    id: "nimio",
    title: { en: "NIMIO LEVELS", es: "NIMIO LEVELS", it: "NIMIO LEVELS", ca: "NIMIO LEVELS" },
    color: "#155e75", category: { en: "Tools / Internal Platform", es: "Herramientas / Plataforma Interna", it: "Strumenti / Piattaforma Interna", ca: "Eines / Plataforma Interna" },
    desc: {
      en: "Nimio Levels is a private, full-stack internal platform I built to manage team motivation: point tracking, level progression, custom avatars, and reward redemptions. Sensitive operations and approvals are handled server-side through signed HTTP-only cookies and Postgres row-level security.<br><br><strong>Key Features:</strong><br>• Role-Based Access: Separate flows for Admins (email/password) and Members (hashed personal access codes, never stored in plain text).<br>• Point &amp; Reward Ecosystem: Members submit point requests with private evidence; Admins approve, adjust, or reject them.<br>• Dynamic Progression: Member levels are calculated from historical points, unlocking custom avatars and GIFs without losing progress when points are spent.<br>• Admin Dashboard: User, reward, and point-ledger management with CSV report exports.<br><br><strong>Technologies:</strong><br>Next.js (App Router &amp; Server Actions), TypeScript, Tailwind CSS, Supabase (Postgres, RLS, pgcrypto, Storage).<br><br><div class=\"demo-note\"><strong>Note:</strong> Nimio Levels is a private, internal tool - the live link requires a personal access code and isn't publicly browsable. See the GitHub repo for the full write-up.</div>",
      es: "Nimio Levels es una plataforma interna privada y full-stack que construí para gestionar la motivación del equipo: seguimiento de puntos, progresión de niveles, avatares personalizados y canje de recompensas. Las operaciones sensibles se manejan del lado del servidor mediante cookies HTTP-only firmadas y row-level security en Postgres.<br><br><strong>Características Clave:</strong><br>• Acceso por Roles: Flujos separados para Administradores (correo/contraseña) y Miembros (códigos de acceso personales hasheados, nunca en texto plano).<br>• Ecosistema de Puntos y Recompensas: Los miembros solicitan puntos con evidencia privada; los administradores aprueban, ajustan o rechazan.<br>• Progresión Dinámica: Los niveles se calculan según el historial de puntos, desbloqueando avatares y GIFs sin perder progreso al gastar puntos.<br>• Dashboard de Administración: Gestión de usuarios, recompensas y libro de puntos, con exportación de reportes CSV.<br><br><strong>Tecnologías:</strong><br>Next.js (App Router y Server Actions), TypeScript, Tailwind CSS, Supabase (Postgres, RLS, pgcrypto, Storage).<br><br><div class=\"demo-note\"><strong>Nota:</strong> Nimio Levels es una herramienta interna y privada - el enlace en vivo requiere un código de acceso personal y no es navegable públicamente. Consulta el repositorio de GitHub para el detalle completo.</div>",
      it: "Piattaforma interna privata per gestire punti, livelli, avatar e ricompense del team, con accesso tramite codici hashati.", ca: "Plataforma interna privada per gestionar punts, nivells, avatars i recompenses de l'equip, amb accés mitjançant codis hashejats."
    },
    link: "https://nimio-levels.netlify.app/login", repo: "https://github.com/MarcusPicazo/NIO-INTERNAL",
    mainImg: "assets/nimio/nimio-1.jpg",
    previewImg: "assets/nimio/nimio-1.jpg",
    detailImgs: ["assets/nimio/nimio-2.jpg"]
  }
];

function renderLangOptions() {
  const container = document.getElementById("lang-options-container");
  if(!container) return;
  container.innerHTML = "";
  allLangsConfig.forEach((lang) => {
    if (lang.id !== currentLang) container.innerHTML += `<button type="button" class="lang-opt animated-underline" data-lang="${lang.id}">${lang.short}${lang.long}</button>`;
  });
  document.querySelectorAll(".lang-opt").forEach((btn) => {
    btn.addEventListener("click", (e) => { e.preventDefault(); const selectedLang = btn.getAttribute("data-lang"); if (selectedLang === currentLang) return; triggerLanguageWipe(selectedLang); });
    btn.addEventListener("mouseover", () => { if(cursor) cursor.classList.add("hovered"); });
    btn.addEventListener("mouseout", () => { if(cursor) cursor.classList.remove("hovered"); });
  });
}

// Portada, cifras y tarjetas del About a partir de los textos del idioma activo (aboutText se divide en sus 3 párrafos).
function renderAboutIntro() {
  const t = translations[currentLang];
  const parts = t.aboutText.split("<br><br>");
  let how = (parts[2] || "").trim();
  if (how.endsWith(":")) how = how.slice(0, how.lastIndexOf(". ") + 1);
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.innerHTML = val; };
  setEl("about-headline", t.aboutHeadline);
  setEl("about-lead", parts[0] || "");
  setEl("about-now-title", t.aboutNow); setEl("about-now", parts[1] || ""); setEl("about-now-research", t.aboutResearch);
  setEl("about-how-title", t.aboutHow); setEl("about-how", how);
  setEl("about-title-tech", t.techTitle);
  setEl("about-chips", t.aboutMeta.map((c) => `<span>${c}</span>`).join(""));
  const stats = [{ v: 6, s: "+" }, { v: 500, s: "+" }, { v: projectsData.length, s: "" }, { v: 4, s: "" }];
  setEl("about-stats", stats.map((st, i) => `<div class="about-stat"><div class="about-stat-num" data-val="${st.v}" data-suf="${st.s}">${st.v}${st.s}</div><div class="about-stat-label">${t.aboutStats[i]}</div></div>`).join(""));
}

function renderAboutLists() {
  const expList = document.getElementById("exp-list"), eduList = document.getElementById("edu-list");
  if (expList) expList.innerHTML = experienceData.map((e) => `<div class="exp-item"><div class="exp-meta">${e.dates ? e.dates[currentLang] : ""}</div><div class="exp-body"><div class="exp-role">${e.role[currentLang]}</div><div class="exp-org">${e.org}</div><p class="exp-desc">${e.desc[currentLang]}</p></div></div>`).join("");
  if (eduList) eduList.innerHTML = educationData[currentLang].map(([label, text]) => `<div class="edu-item"><span class="edu-label">${label}</span><span class="edu-text">${text}</span></div>`).join("");
}

// Tarjetas del modal Resources: la estructura se arma una sola vez (así la animación lang-wipe-target funciona al cambiar
// de idioma) y updateResourcesText() solo cambia los textos.
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const GITHUB_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>';
function buildResourcesCards() {
  const grid = document.getElementById("res-grid");
  if (!grid) return;
  grid.innerHTML = resourcesData.map((r, i) => {
    const install = `git clone ${RESOURCES_REPO}.git\nmkdir -p ~/.claude/skills && cp -r claude-skills/${r.id} ~/.claude/skills/`;
    return `<article class="res-card" aria-labelledby="res-name-${i}">
      <div class="res-media">${r.gif
        ? (/\.(mp4|webm)$/i.test(r.gif)
          ? `<video data-src="${r.gif}" aria-label="" data-res-alt="${i}" muted loop playsinline preload="none" width="800" height="450"></video>`
          : `<img data-src="${r.gif}" alt="" data-res-alt="${i}" loading="lazy" decoding="async" width="800" height="450">`)
        : `<div class="res-media-placeholder" aria-hidden="true"><span class="res-prompt">&gt;</span><code>/${escapeHtml(r.id)}</code><span class="res-caret"></span></div>`}</div>
      <div class="res-body">
        <h3 class="res-name" id="res-name-${i}"><code>${escapeHtml(r.id)}</code></h3>
        <div class="res-field"><span class="res-label lang-wipe-target" data-res-t="resWhat"></span><p class="res-text lang-wipe-target" data-res-field="desc" data-res-i="${i}"></p></div>
        <div class="res-field"><span class="res-label lang-wipe-target" data-res-t="resExample"></span><p class="res-text res-example lang-wipe-target" data-res-field="example" data-res-i="${i}"></p></div>
        <div class="res-field">
          <span class="res-label lang-wipe-target" data-res-t="resInstall"></span>
          <div class="res-code"><pre><code id="res-code-${i}">${escapeHtml(install)}</code></pre><button type="button" class="res-copy" data-copy-target="res-code-${i}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg><span class="res-copy-label" data-res-t="resCopy"></span></button></div>
          <p class="res-hint lang-wipe-target" data-res-t="resInstallHint"></p>
        </div>
        <div class="res-footer">
          <span class="res-license lang-wipe-target" data-res-t="resLicense"></span>
          <a class="res-github" href="${r.url}" target="_blank" rel="noopener noreferrer">${GITHUB_ICON}<span class="lang-wipe-target" data-res-t="resGithub"></span><span class="sr-only" data-res-t="resNewTab"></span></a>
        </div>
      </div>
    </article>`;
  }).join("") + '<p class="sr-only" id="res-live" aria-live="polite"></p>';
}

function updateResourcesText() {
  const t = translations[currentLang];
  const modal = document.getElementById("resources-modal");
  if (!modal) return;
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl("res-kicker", t.resKicker); setEl("res-title", t.resTitle); setEl("res-intro", t.resIntro); setEl("res-note", t.resNote); setEl("res-repo-text", t.resRepo);
  modal.querySelectorAll("[data-res-t]").forEach((el) => { el.textContent = el.classList.contains("sr-only") ? ` (${t[el.dataset.resT]})` : t[el.dataset.resT]; });
  modal.querySelectorAll("[data-res-field]").forEach((el) => { el.textContent = resourcesData[+el.dataset.resI][el.dataset.resField][currentLang]; });
  modal.querySelectorAll("[data-res-alt]").forEach((el) => { const t = resourcesData[+el.dataset.resAlt].alt[currentLang]; if (el.tagName === "VIDEO") el.setAttribute("aria-label", t); else el.alt = t; });
  modal.querySelectorAll(".res-copy").forEach((btn) => btn.classList.remove("copied"));
  const repoLink = document.getElementById("res-repo-link"); if (repoLink) repoLink.setAttribute("aria-label", `${t.resRepo} (${t.resNewTab})`);
}
buildResourcesCards();

// ===== Sección "Research": artículos de revisión de física =====
// Los datos vienen SOLO de assets/research/research.json (copiado tal cual de MarcusPicazo/FISICAWEB/public/research).
// No se edita ese archivo: si sus rutas apuntan a otra carpeta (p. ej. "public/research/..." o "/research/..."),
// researchPath() las reescribe a assets/research/. Para actualizar un artículo, vuelve a copiar la carpeta completa
// y corre `npm run generate:seo` (scripts/generate-jsonld.js lee el mismo JSON para el JSON-LD ScholarlyArticle).
const RESEARCH_DIR = "assets/research/";
let researchData = [];
const researchPath = (p) => {
  if (!p) return p;
  if (/^(https?:)?\/\//.test(p) || p.startsWith(RESEARCH_DIR)) return p;
  const m = p.match(/(?:^|\/)research\/(.+)$/);
  return RESEARCH_DIR + (m ? m[1] : p.replace(/^\.?\//, ""));
};
// it y ca usan la portada en inglés; es usa la suya.
const researchDocLang = () => (currentLang === "es" ? "es" : "en");
function researchCitation(a) {
  const lang = researchDocLang();
  const year = String(a.date || a.firstPublished || "").slice(0, 4);
  const doi = a.doi ? String(a.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, "") : null;
  return `Escalona, M. (${year}). ${a.title[lang] || a.title.en}. ${lang === "es" ? "Versión" : "Version"} ${a.version}.${doi ? ` Zenodo. https://doi.org/${doi}` : ""}`;
}
function researchDate(a) {
  const [y, m] = String(a.date || "").split("-").map(Number);
  if (!y) return "";
  if (!m) return String(y);
  // Mes abreviado + año armados a mano: Intl en catalán produce "des. del 2026".
  try { return `${new Intl.DateTimeFormat(currentLang, { month: "short" }).format(new Date(y, m - 1, 1))} ${y}`; } catch (e) { return a.date; }
}

// Igual que Resources: la estructura se arma una vez y updateResearchText() solo cambia textos (para el lang-wipe).
function buildResearchCards() {
  const grid = document.getElementById("rsc-grid");
  if (!grid) return;
  grid.innerHTML = researchData.map((a, i) => {
    const doi = a.doi ? String(a.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, "") : null;
    return `<article class="res-card rsc-card" aria-labelledby="rsc-name-${i}">
      <div class="rsc-cover"><img data-src="" alt="" data-rsc-cover="${i}" loading="lazy" decoding="async" width="720" height="1018"></div>
      <div class="rsc-head">
        <p class="rsc-meta"><span class="res-label lang-wipe-target" data-rsc-type="${i}"></span><span class="res-label rsc-meta-sep" aria-hidden="true">·</span><span class="res-label lang-wipe-target" data-rsc-version="${i}"></span><span class="res-label rsc-meta-sep" aria-hidden="true">·</span><span class="res-label lang-wipe-target" data-rsc-date="${i}"></span></p>
        <h3 class="rsc-name lang-wipe-target" id="rsc-name-${i}" data-rsc-field="title" data-rsc-i="${i}"></h3>
      </div>
      <div class="rsc-main">
        <p class="res-text lang-wipe-target" data-rsc-field="summary" data-rsc-i="${i}"></p>
        <dl class="rsc-stats">
          <div><dt class="res-label lang-wipe-target" data-rsc-t="rscPages"></dt><dd data-rsc-pages="${i}"></dd></div>
          <div><dt class="res-label lang-wipe-target" data-rsc-t="rscFigures"></dt><dd>${escapeHtml(a.figures ?? "—")}</dd></div>
          <div><dt class="res-label lang-wipe-target" data-rsc-t="rscRefs"></dt><dd>${escapeHtml(a.references ?? "—")}</dd></div>
        </dl>
        <div class="rsc-actions">
          ${a.files && a.files.en ? `<a class="res-pill" href="${escapeHtml(researchPath(a.files.en))}" target="_blank" rel="noopener" hreflang="en"><span lang="en">Read PDF (EN)</span><span class="sr-only" data-rsc-t="resNewTab"></span></a>` : ""}
          ${a.files && a.files.es ? `<a class="res-pill" href="${escapeHtml(researchPath(a.files.es))}" target="_blank" rel="noopener" hreflang="es"><span lang="es">Leer PDF (ES)</span><span class="sr-only" data-rsc-t="resNewTab"></span></a>` : ""}
          <button type="button" class="res-pill rsc-cite" data-rsc-cite="${i}"><span class="rsc-cite-label lang-wipe-target" data-rsc-t="rscCite"></span></button>
          ${doi ? `<a class="rsc-doi animated-underline" href="https://doi.org/${escapeHtml(doi)}" target="_blank" rel="noopener">DOI: ${escapeHtml(doi)}<span class="sr-only" data-rsc-t="resNewTab"></span></a>` : ""}
        </div>
        <p class="res-hint rsc-ai-note lang-wipe-target" data-rsc-t="rscAiNote"></p>
      </div>
    </article>`;
  }).join("") + '<p class="sr-only" id="rsc-live" aria-live="polite"></p>';
}

function loadResearchCovers(modal) {
  modal.querySelectorAll("img[data-src]").forEach((el) => { if (el.dataset.src) { el.src = el.dataset.src; el.removeAttribute("data-src"); } });
}

function updateResearchText() {
  const t = translations[currentLang];
  const modal = document.getElementById("research-modal");
  if (!modal) return;
  const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setEl("rsc-kicker", t.rscKicker); setEl("rsc-title", t.rscTitle); setEl("rsc-intro", t.rscIntro); setEl("rsc-bib-text", t.rscBib);
  const docLang = researchDocLang();
  modal.querySelectorAll("[data-rsc-t]").forEach((el) => { el.textContent = el.classList.contains("sr-only") ? ` (${t[el.dataset.rscT]})` : t[el.dataset.rscT]; });
  modal.querySelectorAll("[data-rsc-field]").forEach((el) => { const f = researchData[+el.dataset.rscI][el.dataset.rscField]; el.textContent = f[currentLang] || f.en; });
  modal.querySelectorAll("[data-rsc-type]").forEach((el) => { const type = researchData[+el.dataset.rscType].type; el.textContent = (t.rscTypes && t.rscTypes[type]) || type; });
  modal.querySelectorAll("[data-rsc-version]").forEach((el) => { el.textContent = `${t.rscVersion} ${researchData[+el.dataset.rscVersion].version}`; });
  modal.querySelectorAll("[data-rsc-date]").forEach((el) => { el.textContent = researchDate(researchData[+el.dataset.rscDate]); });
  modal.querySelectorAll("[data-rsc-pages]").forEach((el) => { const p = researchData[+el.dataset.rscPages].pages || {}; el.textContent = p[docLang] ?? p.en ?? "—"; });
  modal.querySelectorAll("[data-rsc-cover]").forEach((img) => {
    const a = researchData[+img.dataset.rscCover];
    const src = researchPath((a.covers && (a.covers[docLang] || a.covers.en)) || "");
    // Mientras el modal no se haya abierto, la portada queda en data-src (no se descarga).
    if (img.hasAttribute("data-src")) img.dataset.src = src; else if (img.getAttribute("src") !== src) img.src = src;
    img.alt = t.rscCoverAlt.replace("{title}", a.title[currentLang] || a.title.en);
  });
  modal.querySelectorAll(".rsc-cite").forEach((btn) => { btn.classList.remove("copied"); clearTimeout(btn._resetTimer); });
  const bib = document.getElementById("rsc-bib-link"); if (bib) bib.setAttribute("aria-label", t.rscBib);
}

fetch(RESEARCH_DIR + "research.json")
  .then((r) => { if (!r.ok) throw new Error(`research.json ${r.status}`); return r.json(); })
  .then((json) => {
    researchData = Array.isArray(json.articles) ? json.articles : [];
    buildResearchCards(); updateResearchText();
    const modal = document.getElementById("research-modal");
    if (modal && modal.getAttribute("aria-hidden") === "false") loadResearchCovers(modal);
  })
  .catch((err) => { console.warn("Research: no se pudo cargar research.json", err); });

function updateUI_Language() {
  const t = translations[currentLang];
  const setEl = (id, val) => { const el = document.getElementById(id); if(el) el.innerHTML = val; };
  setEl("pl-role", t.role); setEl("open-about-btn", t.aboutBtn); setEl("about-title", t.aboutTitle); setEl("open-resources-btn", t.resBtn); updateResourcesText(); setEl("open-research-btn", t.rscBtn); updateResearchText();
  setEl("tech-cat-1", t.techCat1); setEl("tech-cat-2", t.techCat2); setEl("tech-cat-3", t.techCat3);
  setEl("tech-cat-4", t.techCat4); setEl("tech-cat-5", t.techCat5); setEl("tech-cat-6", t.techCat6); setEl("tech-cat-7", t.techCat7); setEl("tech-cat-8", t.techCat8);
  setEl("about-title-exp", t.expTitle); setEl("about-title-edu", t.eduTitle); renderAboutLists();
  setEl("about-title-lang", t.langTitle); renderAboutIntro(); setEl("context-text", t.contextText);
  setEl("skill-1-name", t.skills.en.name); setEl("skill-1-lvl", t.skills.en.lvl); setEl("skill-2-name", t.skills.es.name); setEl("skill-2-lvl", t.skills.es.lvl);
  setEl("skill-3-name", t.skills.it.name); setEl("skill-3-lvl", t.skills.it.lvl); setEl("skill-4-name", t.skills.ca.name); setEl("skill-4-lvl", t.skills.ca.lvl);

  document.querySelectorAll(".about-btn-text").forEach((el) => el.innerText = t.closeBtn);
  document.querySelectorAll(".btn-text").forEach((el) => el.innerText = t.backToCatalog);
  document.querySelectorAll(".det-link-text-node").forEach(el => el.innerText = t.visitLink);
  document.querySelectorAll(".det-repo-text-node").forEach(el => el.innerText = t.sourceCode);
  setEl("footer-email", t.email); setEl("footer-linkedin", t.linkedin); setEl("footer-github", t.github); setEl("footer-resume", t.resume); setEl("footer-resume-es", t.resumeEs);

  const activeLangConfig = allLangsConfig.find((l) => l.id === currentLang);
  if(activeLangConfig) { setEl("lang-short", activeLangConfig.short); setEl("lang-long", activeLangConfig.long); }

  document.querySelectorAll(".gallery-item").forEach((item, index) => {
    const data = projectsData[index];
    if(!data) return;
    const cat = item.querySelector(".item-category"); if(cat) cat.innerText = data.category[currentLang];
    const tit = item.querySelector(".item-title"); if(tit) tit.innerText = data.title[currentLang];
    const exp = item.querySelector(".explore-text"); if(exp) exp.innerText = t.explore;
  });

  if (currentOpenProjectIndex !== null) {
    const data = projectsData[currentOpenProjectIndex];
    setEl("det-title", data.title[currentLang]);
    setEl("det-desc", data.desc[currentLang]);
    const noteEl = document.getElementById("det-note");
    if (noteEl && data.note) { noteEl.innerHTML = data.note[currentLang]; }
    updateDetLinkVariant(data);
  }
}

const DET_LINK_ICON_DEFAULT = '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>';
const DET_LINK_ICON_DOWNLOAD = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>';
function updateDetLinkVariant(data) {
  const link = document.getElementById("det-link");
  if (!link || !data) return;
  const repo2 = document.getElementById("det-repo2");
  if (repo2 && data.repo2) repo2.querySelectorAll(".det-repo2-text-node").forEach((el) => { el.innerText = data.repo2.label[currentLang]; });
  const t = translations[currentLang];
  const isDownload = data.id === "taylor-desktop" || data.id === "taylor-app";
  const label = isDownload ? t.download : (data.id === "taylor" || data.id === "aura-landing" ? t.visitWebsite : t.visitLink);
  link.querySelectorAll(".det-link-text-node").forEach((el) => { el.innerText = label; });
  link.querySelectorAll("svg").forEach((el) => { el.innerHTML = isDownload ? DET_LINK_ICON_DOWNLOAD : DET_LINK_ICON_DEFAULT; });
}

function triggerLanguageWipe(newLang) {
  const targets = document.querySelectorAll(".lang-wipe-target");
  gsap.fromTo(targets, 
    { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", webkitClipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
    { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)", webkitClipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)", duration: 0.4, ease: "power3.inOut",
    onComplete: () => {
      currentLang = newLang; document.documentElement.lang = newLang; updateUI_Language(); renderLangOptions();
      gsap.fromTo(targets, 
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", webkitClipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }, 
        { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", webkitClipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 0.4, ease: "power3.inOut" }
      );
    },
  });
}

const cursor = document.getElementById("custom-cursor");
let cursorVisible = false, mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2, cursorX = mouseX, cursorY = mouseY;
window.addEventListener("mousemove", (e) => {
  if (cursor && !cursorVisible) { gsap.to(cursor, { opacity: 1, duration: 0.3 }); cursorVisible = true; }
  mouseX = e.clientX; mouseY = e.clientY;
});
gsap.ticker.add(() => {
  if(!cursor || isTouchLayout()) return;
  cursorX += (mouseX - cursorX) * 0.6; cursorY += (mouseY - cursorY) * 0.6;
  cursor.style.transform = `translate(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%))`;
});
document.addEventListener("mouseover", (e) => {
  if (cursor && e.target.closest("a, button, .gallery-item, .thumb-item, .nav-info, .close-btn, .close-about-btn, .visit-link, .lang-opt, .tech-tag")) { cursor.classList.add("hovered"); } else if (cursor) { cursor.classList.remove("hovered"); }
});
const pCanvas = document.getElementById("project-particles"); const pCtx = pCanvas ? pCanvas.getContext("2d") : null;
const aCanvas = document.getElementById("about-particles"); const aCtx = aCanvas ? aCanvas.getContext("2d") : null;
const rCanvas = document.getElementById("resources-particles"); const rCtx = rCanvas ? rCanvas.getContext("2d") : null;
let rWidth, rHeight, resParticles = [], resourcesParticlesActive = false;
const sCanvas = document.getElementById("research-particles"); const sCtx = sCanvas ? sCanvas.getContext("2d") : null;
let sWidth, sHeight, rscParticles = [], researchParticlesActive = false;
let pWidth, pHeight, projParticles = [], aWidth, aHeight, aboutParticles = [];
// Cada lienzo de partículas solo se dibuja mientras su vista está visible (detalle de proyecto / modal About), no a 60 fps todo el tiempo.
let projParticlesActive = false, aboutParticlesActive = false;

function initParticlesSystems() {
  if(pCanvas) { pWidth = pCanvas.width = window.innerWidth; pHeight = pCanvas.height = window.innerHeight; projParticles = []; for (let i = 0; i < 90; i++) projParticles.push({ x: Math.random() * pWidth, y: Math.random() * pHeight, r: Math.random() * 1.5 + 0.5, vx: (Math.random() - 0.5) * 0.3, vy: -0.2 - Math.random() * 0.4, baseAlpha: Math.random() * 0.4 + 0.2 }); }
  if(aCanvas) { aWidth = aCanvas.width = window.innerWidth; aHeight = aCanvas.height = window.innerHeight; aboutParticles = []; for (let i = 0; i < 80; i++) aboutParticles.push({ x: Math.random() * aWidth, y: Math.random() * aHeight, r: Math.random() * 1.5 + 0.5, vx: (Math.random() - 0.5) * 0.3, vy: -0.1 - Math.random() * 0.3, baseAlpha: Math.random() * 0.4 + 0.1 }); }
  if(sCanvas) { sWidth = sCanvas.width = window.innerWidth; sHeight = sCanvas.height = window.innerHeight; rscParticles = []; for (let i = 0; i < 80; i++) rscParticles.push({ x: Math.random() * sWidth, y: Math.random() * sHeight, r: Math.random() * 1.5 + 0.5, vx: (Math.random() - 0.5) * 0.3, vy: -0.1 - Math.random() * 0.3, baseAlpha: Math.random() * 0.4 + 0.1 }); }
  if(rCanvas) { rWidth = rCanvas.width = window.innerWidth; rHeight = rCanvas.height = window.innerHeight; resParticles = []; for (let i = 0; i < 80; i++) resParticles.push({ x: Math.random() * rWidth, y: Math.random() * rHeight, r: Math.random() * 1.5 + 0.5, vx: (Math.random() - 0.5) * 0.3, vy: -0.1 - Math.random() * 0.3, baseAlpha: Math.random() * 0.4 + 0.1 }); }
}
function drawParticles() {
  if(pCtx && projParticlesActive) { pCtx.clearRect(0, 0, pWidth, pHeight); projParticles.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = pWidth; if (p.x > pWidth) p.x = 0; if (p.y < 0) p.y = pHeight; if (p.y > pHeight) p.y = 0; pCtx.beginPath(); pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); pCtx.fillStyle = `rgba(255, 255, 255, ${p.baseAlpha * Math.pow(1 - p.y / pHeight, 1.5)})`; pCtx.fill(); }); }
  if(aCtx && aboutParticlesActive) { aCtx.clearRect(0, 0, aWidth, aHeight); aboutParticles.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = aWidth; if (p.x > aWidth) p.x = 0; if (p.y < 0) p.y = aHeight; if (p.y > aHeight) p.y = 0; aCtx.beginPath(); aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); aCtx.fillStyle = `rgba(255, 255, 255, ${p.baseAlpha})`; aCtx.fill(); }); }
  if(rCtx && resourcesParticlesActive) { rCtx.clearRect(0, 0, rWidth, rHeight); resParticles.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = rWidth; if (p.x > rWidth) p.x = 0; if (p.y < 0) p.y = rHeight; if (p.y > rHeight) p.y = 0; rCtx.beginPath(); rCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); rCtx.fillStyle = `rgba(255, 255, 255, ${p.baseAlpha})`; rCtx.fill(); }); }
  if(sCtx && researchParticlesActive) { sCtx.clearRect(0, 0, sWidth, sHeight); rscParticles.forEach((p) => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = sWidth; if (p.x > sWidth) p.x = 0; if (p.y < 0) p.y = sHeight; if (p.y > sHeight) p.y = 0; sCtx.beginPath(); sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); sCtx.fillStyle = `rgba(255, 255, 255, ${p.baseAlpha})`; sCtx.fill(); }); }
  requestAnimationFrame(drawParticles);
}
initParticlesSystems(); drawParticles(); window.addEventListener("resize", initParticlesSystems);

const track = document.querySelector(".gallery-track");
const bgLayer = document.querySelector(".bg-layer");
const titleContainer = document.getElementById("dynamic-title");

// Modo táctil / celular: pantallas angostas o sin hover (teléfonos y tablets). Ahí no hay cursor: la galería es vertical (scroll normal
// de la página, sin pin) y se abre la tarjeta que está en el centro de la pantalla (ver "Galería vertical"). El escritorio con mouse no entra aquí.
const touchLayoutQuery = window.matchMedia("(max-width: 820px), (hover: none)");
const isTouchLayout = () => touchLayoutQuery.matches;

if (track) {
  // Se arma todo el HTML y se asigna una sola vez (con `+=` el navegador re-parseaba y recreaba las tarjetas anteriores en cada vuelta).
  track.innerHTML = projectsData.map((proj, index) => {
    const isVideo = proj.mainImg.match(/\.(mp4|webm)$/i);
    const posterImg = proj.previewImg;

    let mediaContent = `<img src="${posterImg}" alt="${proj.title.en}" class="gallery-poster" decoding="async">`;
    if (isVideo) {
        mediaContent += `<video src="${proj.mainImg}" loop muted playsinline preload="metadata" class="gallery-video"></video>`;
    }

    return `<div class="gallery-item" data-index="${index}" data-id="${proj.id}"><div class="img-wrapper">${mediaContent}</div><div class="explore-indicator lang-wipe-target"><div class="explore-bg"></div><span class="explore-text">EXPLORE</span></div><div class="item-info"><span class="item-category lang-wipe-target">${proj.category.en}</span><h2 class="item-title lang-wipe-target">${proj.title.en}</h2></div></div>`;
  }).join("");
}

const items = document.querySelectorAll(".gallery-item");

if (titleContainer) gsap.to(titleContainer, { y: "-=15", duration: 5.5, repeat: -1, yoyo: true, ease: "sine.inOut" });

let floatTweens = [];

function startFloating() {
  floatTweens.forEach(t => t.kill());
  floatTweens = [];
  if (isTouchLayout()) return;
  document.querySelectorAll(".img-wrapper").forEach((wrapper, index) => {
    const tween = gsap.to(wrapper, { y: -17, rotationZ: index % 2 === 0 ? 0.45 : -0.45, duration: 3.2 + (index % 2) * 0.9, repeat: -1, yoyo: true, ease: "sine.inOut", delay: index * 0.3 });
    floatTweens.push(tween);
  });
}

function stopFloatingAndAlign() {
  floatTweens.forEach(t => t.kill());
  floatTweens = [];
  gsap.to(".img-wrapper", { y: 0, rotationZ: 0, duration: 0.6, ease: "power2.out" });
}

startFloating();

const lenis = new Lenis({ duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smooth: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0, 0);

// Velocidad real de la pista (px/s, suavizada). El scroll de Lenis + el scrub de GSAP dejan la pista deslizándose
// más de un segundo después de soltar la rueda, pero a velocidades bajas ya no cambia de tarjeta bajo el cursor:
// se considera "en movimiento" solo por encima de GALLERY_SETTLE_SPEED, así el hover abre en cuanto desacelera.
const GALLERY_SETTLE_SPEED = 260;
let trackFastAt = 0;
let trackLastX = 0, trackLastT = performance.now(), trackSpeed = 0;
gsap.ticker.add(() => {
  if (!track) return;
  const now = performance.now(), x = gsap.getProperty(track, "x"), dt = now - trackLastT;
  if (dt > 0) trackSpeed += (Math.abs(x - trackLastX) / dt * 1000 - trackSpeed) * 0.4;
  trackLastX = x; trackLastT = now;
  if (trackSpeed > GALLERY_SETTLE_SPEED) trackFastAt = now;
  if (isTouchLayout()) updateMobileGallery(); else updateScrollFx();
});
const galleryIsMoving = () => trackSpeed > GALLERY_SETTLE_SPEED || performance.now() - trackFastAt < 220;

// Efecto de lente al hacer scroll: mientras la galería se mueve, las tarjetas que pasan por el centro de la pantalla crecen en
// altura, se inclinan un poco y recuperan el color; al detenerse todo se relaja a la fila plana en gris. La intensidad sigue la
// velocidad de la pista. Con una tarjeta abierta (hover) manda el hover; si se empieza a hacer scroll, esa tarjeta se cierra.
const FX_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FX_REST_FILTER = "grayscale(100%) brightness(0.6)";
let fxI = 0, fxActive = false, fxMin = 0;
const fxWrappers = [...items].map((el) => el.querySelector(".img-wrapper"));
const fxLast = new Array(items.length).fill(-1);
// El marco crece de verdad (alto + posición) en lugar de estirarse con scale: la imagen se recorta con object-fit y no se deforma.
function fxSet(i, w) {
  const st = fxWrappers[i].style;
  if (w <= 0) { st.height = ""; st.top = ""; } else { st.height = (100 + 38 * w) + "%"; st.top = (-19 * w) + "%"; }
}
function updateScrollFx() {
  if (FX_REDUCED_MOTION || !track) return;
  if (hoveredItem) {
    if (trackSpeed > GALLERY_SETTLE_SPEED * 1.6) { resetGalleryHover(); gsap.killTweensOf(items, "filter"); gsap.killTweensOf(fxWrappers, "scale,scaleX,scaleY"); }
    else {
      if (fxActive) { fxActive = false; fxI = 0; fxLast.fill(-1); fxWrappers.forEach((_, i) => fxSet(i, 0)); }
      return;
    }
  }
  const target = Math.max(fxMin, Math.min(1, trackSpeed / 650));
  fxI += (target - fxI) * (target > fxI ? 0.22 : 0.05);
  if (fxI < 0.004) {
    if (fxActive) { fxActive = false; fxI = 0; items.forEach((el, i) => { fxSet(i, 0); el.style.filter = FX_REST_FILTER; fxLast[i] = -1; }); }
    return;
  }
  fxActive = true;
  const vw = window.innerWidth / 100, step = 14 * vw, padL = 5 * vw, mid = window.innerWidth / 2;
  const x = gsap.getProperty(track, "x") || 0;
  for (let i = 0; i < items.length; i++) {
    const d = (padL + i * step + 6 * vw + x - mid) / step;
    if (Math.abs(d) > 4.5) {
      if (fxLast[i] !== 0) { fxSet(i, 0); items[i].style.filter = FX_REST_FILTER; fxLast[i] = 0; }
      continue;
    }
    const w = Math.exp(-(d / 1.5) * (d / 1.5)) * fxI;
    fxSet(i, w);
    const c = Math.round(w * 50) / 50;
    if (c !== fxLast[i]) { fxLast[i] = c; items[i].style.filter = `grayscale(${100 - c * 100}%) brightness(${0.6 + 0.4 * c})`; }
  }
}

// Barras del espectro (header, solo escritorio): se crean una vez; el ScrollTrigger horizontal solo las enciende.
const SPECTRUM_BARS = 40;
let spectrumBars = [], lastActiveBars = -1;
(function initSpectrum() {
  const spectrumContainer = document.getElementById("spectrum");
  if (!spectrumContainer) return;
  for (let i = 0; i < SPECTRUM_BARS; i++) {
    const bar = document.createElement("div"); bar.className = "spectrum-bar"; bar.style.height = `${6 + Math.random() * 12}px`; spectrumContainer.appendChild(bar);
  }
  spectrumBars = [...spectrumContainer.querySelectorAll(".spectrum-bar")];
})();

// Escritorio con mouse: la sección se fija (pin) y el scroll vertical mueve la pista en horizontal. Se crea dentro de un gsap.context
// (ver applyGalleryMode) para que al pasar a modo táctil se revierta por completo: tween, ScrollTrigger, pin-spacer y estilos en línea.
function initGalleryScroll() {
  const itemsContainer = document.querySelector(".horizontal-section");
  if(!itemsContainer || !track) return;
  lastActiveBars = -1;
  const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
  gsap.to(track, { x: getScrollAmount, ease: "none", scrollTrigger: { trigger: itemsContainer, pin: true, scrub: 1, end: () => `+=${Math.abs(getScrollAmount()) * 2.5}`, invalidateOnRefresh: true, id: "galleryScroll", onUpdate: (self) => { const activeCount = Math.floor(self.progress * SPECTRUM_BARS); if (activeCount === lastActiveBars) return; lastActiveBars = activeCount; spectrumBars.forEach((bar, index) => { if (index <= activeCount) bar.classList.add("active"); else bar.classList.remove("active"); }); } } });
}

// ===== Galería vertical (modo táctil) =====
// Réplica vertical del escritorio, con el scroll normal de la página (sin pin). Cada tarjeta ocupa un espacio de alto fijo (el paso
// entre centros, --slot-h en CSS) y NUNCA cambia su alto real, así el scroll no salta: lo que cambia en cada frame es su escala
// (transform) y su filtro, según la distancia de su centro al centro de la pantalla:
//  - a un paso o más del centro: escala MG_MIN_SCALE y grayscale(100%) brightness(0.6), como las tarjetas en reposo de escritorio;
//  - en el centro: escala 1 y a color.
// La curva es un smoothstep de la distancia medida en pasos. Como smoothstep(t) + smoothstep(1 - t) = 1, la suma de las escalas de
// dos vecinas es siempre 1 + MG_MIN_SCALE; con un paso = (1 + MG_MIN_SCALE) / 2 del alto de la tarjeta + un hueco (ver CSS), dos
// tarjetas nunca se enciman, ni siquiera a la mitad del camino.
// El gesto lo maneja este código en lugar del scroll nativo con inercia (que en iOS recorría 3 o 4 tarjetas y nunca se detenía en
// una): el dedo mueve la página 1:1 y, al soltar, se elige la tarjeta de destino según la velocidad (un swipe normal avanza una, uno
// fuerte varias) y Lenis la centra con una animación corta. Al terminar el snap la tarjeta se "abre" (video, nombre y fondo del
// proyecto, como el hover de escritorio); en cuanto el dedo vuelve a mover la página, se "cierra" y el fondo regresa a #141414.
const MG_MIN_SCALE = 0.55;        // escala de las tarjetas lejos del centro (debe coincidir con el 0.775 = (1 + 0.55) / 2 de --slot-h en CSS)
const MG_REST_FILTER = "grayscale(100%) brightness(0.6)";
const MG_SNAP_DURATION = 0.7;     // s: snap a la tarjeta vecina (y al tocar una tarjeta)
const MG_SNAP_EXTRA = 0.1;        // s extra por cada tarjeta adicional en un swipe fuerte...
const MG_SNAP_MAX = 1.0;          // ...hasta este máximo
const MG_FLING = 0.1;             // s de "inercia": al soltar, el destino es la posición + velocidad del dedo × MG_FLING
const MG_FLICK_SPEED = 300;       // px/s: por debajo, al soltar se centra la más cercana; por encima, avanza al menos una tarjeta
const MG_DRAG_SLOP = 6;           // px que debe moverse el dedo para que cuente como arrastre (por debajo es un toque)
const MG_IDLE_MS = 140;           // scroll quieto (rueda, teclado) antes de centrar la tarjeta más cercana
const mgEaseOut = (t) => 1 - Math.pow(1 - t, 3);                                            // power3.out (al soltar el dedo)
const mgEaseInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);  // power3.inOut (al tocar una tarjeta)

const mg = { mounted: false, open: -1, centers: [], slot: 1, vh: 0, vw: 0, maxScroll: 0, lastY: null, movedAt: 0, snapping: false, snapTarget: -1, touch: null, lastTouch: null, prefetchTimer: null };
const mgParts = [...items].map((el) => ({ el, wrap: el.querySelector(".img-wrapper"), info: el.querySelector(".item-info"), vid: el.querySelector(".gallery-video"), poster: el.querySelector(".gallery-poster"), setSX: null, setSY: null, s: -1, c: -1 }));
const mgGalleryVisible = () => !!(track && track.offsetParent);
const mgClamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Posición de layout (sin transforms) desde el inicio del documento.
const mgLayoutTop = (el) => { let t = 0; while (el) { t += el.offsetTop; el = el.offsetParent; } return t; };

// Mide una sola vez (al montar, al volver y al cambiar el tamaño de la ventana): el centro de cada tarjeta y el paso entre ellas.
// --mg-vh es el alto real de la ventana: así el relleno de la pista deja la primera y la última tarjeta exactamente al centro.
function mgMeasure() {
  mg.vh = window.innerHeight; mg.vw = window.innerWidth;
  track.style.setProperty("--mg-vh", mg.vh + "px");
  mg.centers = mgParts.map((p) => mgLayoutTop(p.el) + p.el.offsetHeight / 2);
  mg.slot = mg.centers.length > 1 ? mg.centers[1] - mg.centers[0] : 1;
  mg.maxScroll = Math.max(0, document.documentElement.scrollHeight - mg.vh);
}
const mgTargetY = (i) => mgClamp(Math.round(mg.centers[i] - mg.vh / 2), 0, mg.maxScroll);
const mgFloatIndex = (y) => (y + mg.vh / 2 - mg.centers[0]) / mg.slot;
const mgNearest = (y) => mgClamp(Math.round(mgFloatIndex(y)), 0, mgParts.length - 1);

// Un solo paso por frame: escala (gsap.quickSetter de scaleX/scaleY, sin crear tweens; pasa por la caché de transform de GSAP,
// así se combina con el giro de los modales) y filtro de cada tarjeta. Solo escribe lo que cambió
// (el filtro va cuantizado en 40 pasos para no repintar en cada frame). Con "reducir movimiento" no hay escala continua:
// la tarjeta más cercana al centro está a escala 1 y las demás a MG_MIN_SCALE.
function mgRender(force) {
  const mid = window.scrollY + mg.vh / 2, near = FX_REDUCED_MOTION ? mgNearest(window.scrollY) : -1;
  for (let i = 0; i < mgParts.length; i++) {
    const p = mgParts[i];
    const t = Math.min(1, Math.abs(mg.centers[i] - mid) / mg.slot);
    const k = FX_REDUCED_MOTION ? (i === near ? 0 : 1) : t * t * (3 - 2 * t); // 0 = en el centro, 1 = a un paso o más
    const s = Math.round((1 - (1 - MG_MIN_SCALE) * k) * 1000) / 1000;
    if (force || s !== p.s) { p.s = s; p.setSX(s); p.setSY(s); }
    const c = Math.round((1 - k) * 40) / 40;
    if (force || c !== p.c) { p.c = c; p.wrap.style.filter = c >= 1 ? "none" : c <= 0 ? MG_REST_FILTER : `grayscale(${100 - c * 100}%) brightness(${0.6 + 0.4 * c})`; }
  }
}

// Fondo: #141414 mientras se hace scroll; el color del proyecto solo con una tarjeta abierta. --mg-bg lo usan los degradados
// del header y de .footer-links (CSS) para que sigan al fondo con la misma transición.
function mgSetBg(color) {
  if (!bgLayer || currentOpenProjectIndex !== null) return;
  gsap.killTweensOf(bgLayer);
  bgLayer.style.backgroundColor = color;
  document.documentElement.style.setProperty("--mg-bg", color);
}

function mgStopVideo(p) {
  if (p.vid) { p.vid.pause(); p.vid.currentTime = 0; p.vid.style.opacity = 0; }
  if (p.poster) p.poster.style.opacity = 1;
}

// Cerrar: se oculta el nombre (0.4s, como escritorio), se pausa el video, vuelve el póster y el fondo regresa a #141414.
function mgClose(instant) {
  const i = mg.open;
  if (i < 0) return;
  mg.open = -1;
  clearTimeout(mg.prefetchTimer);
  const p = mgParts[i];
  p.el.classList.remove("is-open");
  gsap.killTweensOf(p.info);
  if (instant || FX_REDUCED_MOTION) gsap.set(p.info, { opacity: 0, y: 20 });
  else gsap.to(p.info, { opacity: 0, y: 20, duration: 0.4, ease: "power4.out" });
  mgStopVideo(p);
  mgSetBg("#141414");
}

// Abrir (solo con la tarjeta ya centrada y la página quieta): nombre y categoría (mismas curvas que el hover de escritorio),
// video en lugar del póster (sin autoplay con "reducir movimiento") y el fondo con el color del proyecto.
function mgOpen(i, instant) {
  if (i < 0 || i === mg.open) return;
  if (mg.open >= 0) mgClose(true);
  mg.open = i;
  const p = mgParts[i];
  p.el.classList.add("is-open");
  gsap.killTweensOf(p.info);
  if (instant || FX_REDUCED_MOTION) gsap.set(p.info, { opacity: 1, y: 0 });
  else gsap.to(p.info, { opacity: 1, y: 0, duration: 0.5, delay: 0.1, ease: "power4.out" });
  if (p.vid && !FX_REDUCED_MOTION) {
    p.vid.currentTime = 0;
    p.vid.play().then(() => { if (mg.open !== i || !mg.mounted) { mgStopVideo(p); return; } p.vid.style.opacity = 1; if (p.poster) p.poster.style.opacity = 0; }).catch(() => {});
  }
  mgSetBg(projectsData[i].color);
  // Las imágenes del detalle se precargan solo si la tarjeta se queda abierta un momento.
  mg.prefetchTimer = setTimeout(() => { if (mg.open === i) prefetchProject(projectsData[i]); }, 700);
}

// Lleva la tarjeta i al centro y la abre al llegar. Con "reducir movimiento" el salto es directo.
function mgSnapTo(i, easing) {
  i = mgClamp(i, 0, mgParts.length - 1);
  const y = mgTargetY(i), from = window.scrollY;
  mgClose();
  mg.snapTarget = i;
  if (FX_REDUCED_MOTION || Math.abs(from - y) < 1) {
    mg.snapping = false;
    if (Math.abs(from - y) >= 1) window.scrollTo(0, y);
    mg.lastY = window.scrollY; mgRender(); mgOpen(i);
    return;
  }
  mg.snapping = true;
  const cards = Math.max(1, Math.round(Math.abs(y - from) / mg.slot));
  const duration = Math.min(MG_SNAP_MAX, MG_SNAP_DURATION + MG_SNAP_EXTRA * (cards - 1));
  lenis.scrollTo(y, { duration, easing: easing || mgEaseOut, onComplete: () => {
    if (!mg.snapping || mg.snapTarget !== i) return;
    mg.snapping = false;
    if (Math.abs(window.scrollY - y) >= 1) window.scrollTo(0, y);
    mg.lastY = window.scrollY; mgRender(); mgOpen(i);
  } });
}
const mgSettle = () => mgSnapTo(mgNearest(window.scrollY), mgEaseInOut);

// Se llama en cada tick de GSAP en modo táctil. Si cambió el scroll, actualiza escala y filtro. Si la página se movió por otro
// medio que no es el dedo (rueda en una ventana angosta, teclado) y se quedó quieta MG_IDLE_MS, centra la tarjeta más cercana.
function updateMobileGallery() {
  if (!mg.mounted || currentOpenProjectIndex !== null || !mgGalleryVisible()) return;
  if (window.innerHeight !== mg.vh || window.innerWidth !== mg.vw) { mgSync(); return; }
  const y = window.scrollY, now = performance.now();
  if (y !== mg.lastY) {
    mg.lastY = y; mg.movedAt = now; mgRender();
    if (!mg.snapping && mg.open >= 0 && Math.abs(y - mgTargetY(mg.open)) > 2) mgClose();
    return;
  }
  if (mg.open < 0 && !mg.snapping && !mg.touch && now - mg.movedAt > MG_IDLE_MS && !lenis.isStopped) mgSettle();
}

// Estado al entrar en modo táctil, al cargar, al volver del detalle o al cambiar el tamaño: se centra (sin animación) la tarjeta
// que estaba abierta, o la más cercana, y se abre.
function mgSync() {
  if (!mg.mounted || !mgGalleryVisible()) return;
  mgMeasure();
  const keep = mg.open >= 0 ? mg.open : mgNearest(window.scrollY);
  mg.snapping = false; mg.touch = null;
  mgClose(true);
  window.scrollTo(0, mgTargetY(keep));
  mg.lastY = window.scrollY; mg.movedAt = 0;
  mgRender(true);
  mgOpen(keep, true);
}

function mountMobileGallery() {
  // Los setters se crean aquí (no al cargar): crearlos ya escribe estilos en línea, y el escritorio debe quedar intacto.
  mgParts.forEach((p) => { if (!p.setSX) { p.setSX = gsap.quickSetter(p.el, "scaleX"); p.setSY = gsap.quickSetter(p.el, "scaleY"); } });
  mg.mounted = true; mg.open = -1; mg.lastY = null;
  mgSync();
}

function unmountMobileGallery() {
  if (!mg.mounted) return;
  mgClose(true);
  mg.mounted = false; mg.open = -1; mg.lastY = null; mg.snapping = false; mg.touch = null;
  mgParts.forEach((p) => {
    gsap.killTweensOf(p.info);
    gsap.set(p.el, { clearProps: "transform,translate,rotate,scale" });
    gsap.set(p.info, { clearProps: "all" });
    p.wrap.style.removeProperty("filter");
    mgStopVideo(p);
    p.el.classList.remove("is-open");
    if (p.vid) p.vid.style.removeProperty("opacity");
    if (p.poster) p.poster.style.removeProperty("opacity");
    p.s = p.c = -1;
  });
  if (track) track.style.removeProperty("--mg-vh");
  document.documentElement.style.removeProperty("--mg-bg");
  if (bgLayer && currentOpenProjectIndex === null) bgLayer.style.backgroundColor = "#141414";
}

// ----- Gesto táctil -----
// Solo en la galería (sin detalle, sin modales, sin preloader). Un segundo dedo (zoom) se deja al navegador.
const mgCanGesture = () => mg.mounted && currentOpenProjectIndex === null && !activeModal && !modalBusy && !lenis.isStopped && mgGalleryVisible();

window.addEventListener("touchstart", (e) => {
  if (e.touches.length !== 1 || !mgCanGesture()) { mg.touch = null; return; }
  const p = e.touches[0], now = performance.now();
  // Un dedo que llega mientras la página aún se mueve la detiene ahí (y ese toque no abre nada).
  const interrupted = mg.snapping || now - mg.movedAt < 120;
  if (mg.snapping) { mg.snapping = false; lenis.scrollTo(window.scrollY, { immediate: true }); }
  mg.touch = { x0: p.clientX, y0: p.clientY, scroll0: window.scrollY, moved: false, interrupted, samples: [{ t: now, y: p.clientY }] };
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  const t = mg.touch;
  if (!t) return;
  if (e.touches.length !== 1 || !mgCanGesture()) { mg.touch = null; return; }
  e.preventDefault();
  const p = e.touches[0], now = performance.now();
  t.samples.push({ t: now, y: p.clientY }); if (t.samples.length > 8) t.samples.shift();
  if (!t.moved) {
    if (Math.abs(p.clientY - t.y0) < MG_DRAG_SLOP && Math.abs(p.clientX - t.x0) < MG_DRAG_SLOP) return;
    t.moved = true; t.y0 = p.clientY; t.scroll0 = window.scrollY;
    mgClose();
  }
  window.scrollTo(0, mgClamp(t.scroll0 - (p.clientY - t.y0), 0, mg.maxScroll));
}, { passive: false });

function mgRelease() {
  const t = mg.touch;
  mg.touch = null;
  if (!t) return;
  t.end = performance.now(); mg.lastTouch = t;
  if (!mgCanGesture()) return;
  if (!t.moved) { if (t.interrupted) mgSettle(); return; }
  // Velocidad del scroll (px/s) con los últimos ~100 ms del dedo; si el dedo se quedó quieto antes de soltar, es 0.
  const s = t.samples, last = s[s.length - 1];
  let v = 0;
  if (t.end - last.t < 80) {
    let first = last;
    for (let k = s.length - 1; k >= 0 && last.t - s[k].t <= 100; k--) first = s[k];
    if (last.t > first.t) v = -(last.y - first.y) / (last.t - first.t) * 1000;
  }
  const f = mgFloatIndex(window.scrollY);
  let target;
  if (Math.abs(v) < MG_FLICK_SPEED) target = Math.round(f);
  else {
    const projected = Math.round(f + (v * MG_FLING) / mg.slot);
    target = v > 0 ? Math.max(Math.floor(f) + 1, projected) : Math.min(Math.ceil(f) - 1, projected);
  }
  mgSnapTo(target, mgEaseOut);
}
window.addEventListener("touchend", mgRelease, { passive: true });
window.addEventListener("touchcancel", mgRelease, { passive: true });

// Toques: tocar una tarjeta no centrada la lleva al centro (y ahí se abre); tocar la abierta abre el detalle. Un toque que
// detuvo la página en movimiento, o que fue un arrastre, no abre nada.
function mgHandleTap(i) {
  if (!mg.mounted) return true;
  const t = mg.lastTouch;
  if (t && (t.moved || t.interrupted) && performance.now() - t.end < 600) return false;
  if (mg.snapping) return false;
  if (i === mg.open) return true;
  if (Math.abs(mgTargetY(i) - window.scrollY) < 2) { mgOpen(i); return true; }
  mgSnapTo(i, mgEaseInOut);
  return false;
}

// Monta el modo que corresponde (escritorio horizontal o táctil vertical) y desmonta el otro por completo.
let galleryModeCtx = null;
function applyGalleryMode() {
  if (galleryModeCtx) { galleryModeCtx.revert(); galleryModeCtx = null; }
  unmountMobileGallery();
  if (isTouchLayout()) { if (track) gsap.set(track, { clearProps: "transform" }); mountMobileGallery(); }
  else galleryModeCtx = gsap.context(initGalleryScroll);
}

let hoverIntentTimer;
let pendingHoverItem = null, hoveredItem = null;
const hoverStarters = new Map();
const prefetchedProjects = new Set();

// Mientras el cursor está sobre una tarjeta se precargan las imágenes del detalle, para que al abrir el proyecto ya estén en caché.
function prefetchProject(data) {
  if (prefetchedProjects.has(data.id)) return;
  prefetchedProjects.add(data.id);
  data.detailImgs.forEach((src) => { if (!/\.(mp4|webm)$/i.test(src)) { const img = new Image(); img.decoding = "async"; img.src = src; } });
}

// Al abrir una tarjeta se ensancha a 36vw hacia la DERECHA: las anteriores no se mueven y solo las siguientes se recorren
// (el borde izquierdo de la tarjeta queda en su lugar de reposo, así no hay deriva ni acumulación al ir de una a otra).
// Solo cuando su borde derecho se saldría de la pantalla, la pista se corre a la izquierda lo justo (máx. 24vw) y siempre
// se asegura de que la tarjeta contenga el punto donde está el cursor. Es un valor ABSOLUTO (no lee tweens en curso).
const itemIndex = new Map([...items].map((el, i) => [el, i]));
function openCardOffset(item) {
  const idx = itemIndex.get(item);
  const vw = window.innerWidth / 100;
  const padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const x = gsap.getProperty(track, "x") || 0;
  const openW = 36 * vw, slotW = 12 * vw, edge = 2 * vw;
  const restLeft = padL + idx * 14 * vw + x;
  let offset = -Math.max(0, Math.min(restLeft + openW - (window.innerWidth - edge), openW - slotW));
  if (lastPointer) {
    const left = restLeft + offset;
    offset += Math.max(lastPointer.x - openW + vw, Math.min(left, lastPointer.x - vw)) - left;
  }
  return offset;
}

// El nombre (.item-info) y el botón EXPLORE se animan con retraso al abrir; si el cursor sale antes de que arranque esa animación,
// el "overwrite" de GSAP no la cancela y el nombre reaparecía debajo de una tarjeta ya cerrada. Se matan antes de crear las nuevas.
function killCardLabelTweens() {
  items.forEach((el) => gsap.killTweensOf([el.querySelector(".item-info"), el.querySelector(".explore-indicator")]));
}

function activateHover(item, data) {
  if (isTouchLayout()) return;
  hoveredItem = item;
  killCardLabelTweens();
  if (fxActive) { fxActive = false; fxI = 0; fxLast.fill(-1); fxWrappers.forEach((_, i) => fxSet(i, 0)); items.forEach((el) => { el.style.filter = FX_REST_FILTER; }); }
  stopFloatingAndAlign();
  prefetchProject(data);

  const vid = item.querySelector(".gallery-video");
  const poster = item.querySelector(".gallery-poster");
  if (vid) {
    vid.currentTime = 0;
    vid.play().then(() => { vid.style.opacity = 1; if (poster) poster.style.opacity = 0; }).catch(e => console.log("Autoplay mitigado"));
  }

  if(bgLayer) bgLayer.style.backgroundColor = data.color;
  if(titleContainer) {
    titleContainer.innerText = data.title[currentLang]; titleContainer.style.transform = "scale(1)"; titleContainer.style.fontSize = "100px";
    titleContainer.style.fontSize = `${100 * ((window.innerWidth * 0.99) / titleContainer.getBoundingClientRect().width)}px`;
    gsap.fromTo(titleContainer, { clipPath: "inset(0 50% 0 50%)", webkitClipPath: "inset(0 50% 0 50%)", opacity: 0 }, { clipPath: "inset(0 0% 0 0%)", webkitClipPath: "inset(0 0% 0 0%)", opacity: 1, duration: 0.8, ease: "power4.out", overwrite: "auto" });
  }

  gsap.to(track, { marginLeft: `${openCardOffset(item)}px`, duration: 0.8, ease: "power4.out", overwrite: "auto" });
  gsap.to(items, { width: (i, el) => (el === item ? "36vw" : "12vw"), filter: (i, el) => el === item ? "grayscale(0%) brightness(1)" : "grayscale(100%) brightness(0.3)", duration: 0.8, ease: "power4.out", overwrite: "auto" });

  items.forEach((other) => {
    const imgWrap = other.querySelector(".img-wrapper");
    const info = other.querySelector(".item-info");
    const explore = other.querySelector(".explore-indicator");

    if (other === item) {
      if(imgWrap) gsap.to(imgWrap, { scale: 1, duration: 0.8, ease: "power4.out", overwrite: "auto" });
      if(info) gsap.to(info, { opacity: 1, y: 0, duration: 0.5, delay: 0.1, ease: "power4.out", overwrite: "auto" });
      if(explore) gsap.to(explore, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)", overwrite: "auto" });
    } else {
      if(imgWrap) gsap.to(imgWrap, { scale: 1, duration: 0.8, ease: "power4.out", overwrite: "auto" });
      if(info) gsap.to(info, { opacity: 0, y: 20, duration: 0.4, ease: "power4.out", overwrite: "auto" });
      if(explore) gsap.to(explore, { opacity: 0, scale: 0.5, duration: 0.4, ease: "power4.out", overwrite: "auto" });
    }
  });
}

// Pone en cola el hover de una tarjeta. Si la pista aún se desliza rápido (scroll o cola del scrub) se espera y se reintenta
// en lugar de descartarlo: la tarjeta que quede bajo el cursor se abre en cuanto la galería desacelera.
function queueHover(item, data) {
  if (isTouchLayout()) return;
  clearTimeout(hoverIntentTimer);
  pendingHoverItem = item;
  const tryActivate = () => {
    if (pendingHoverItem !== item || currentOpenProjectIndex !== null) return;
    if (galleryIsMoving()) { hoverIntentTimer = setTimeout(tryActivate, 40); return; }
    pendingHoverItem = null;
    activateHover(item, data);
  };
  hoverIntentTimer = setTimeout(tryActivate, 40);
}

items.forEach((item, index) => {
  const data = projectsData[index];
  hoverStarters.set(item, () => queueHover(item, data));

  item.addEventListener("mouseenter", () => queueHover(item, data));

  item.addEventListener("mouseleave", () => {
    // En táctil el navegador emula mouseleave al tocar otra cosa: no debe detener el video de la tarjeta abierta.
    if (isTouchLayout()) return;
    clearTimeout(hoverIntentTimer);
    if (pendingHoverItem === item) pendingHoverItem = null;
    if (hoveredItem === item) hoveredItem = null;
    const vid = item.querySelector(".gallery-video");
    const poster = item.querySelector(".gallery-poster");
    if (vid) { vid.pause(); vid.currentTime = 0; vid.style.opacity = 0; }
    if (poster) poster.style.opacity = 1;
  });

  item.addEventListener("click", () => {
    if (isTouchLayout() && !mgHandleTap(index)) return;
    currentOpenProjectIndex = index; history.pushState({ detail: true, projectId: data.id }, "", "#" + data.id); openDetailView(data);
  });
});

// Respaldo: el navegador no siempre lanza mouseenter cuando la pista se desliza bajo un cursor quieto o se detiene justo debajo de él.
// Con la galería en reposo se consulta qué tarjeta hay realmente bajo el último punto del cursor y, si no está abierta, se abre.
let lastPointer = null, resolveHoverAt = 0;
window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") lastPointer = { x: e.clientX, y: e.clientY }; }, { passive: true });
document.documentElement.addEventListener("mouseleave", () => { lastPointer = null; });
gsap.ticker.add(() => {
  const now = performance.now();
  if (now < resolveHoverAt) return;
  resolveHoverAt = now + 100;
  if (!lastPointer || currentOpenProjectIndex !== null || isTouchLayout() || galleryIsMoving()) return;
  const el = document.elementFromPoint(lastPointer.x, lastPointer.y);
  const item = el ? el.closest(".gallery-item") : null;
  if (item && item !== hoveredItem && item !== pendingHoverItem) hoverStarters.get(item)();
});

// Estado de reposo de la galería: fondo oscuro, tarjetas al 12vw en gris, título oculto y flotación activa.
function resetGalleryHover() {
  clearTimeout(hoverIntentTimer); pendingHoverItem = null; hoveredItem = null;
  if (isTouchLayout()) { mgSync(); return; }
  startFloating();
  killCardLabelTweens();

  if(bgLayer) bgLayer.style.backgroundColor = "#141414";
  if(titleContainer) gsap.to(titleContainer, { clipPath: "inset(0 50% 0 50%)", webkitClipPath: "inset(0 50% 0 50%)", opacity: 0, duration: 0.4, ease: "power2.in", overwrite: "auto" });
  gsap.to(items, { width: "12vw", filter: "grayscale(100%) brightness(0.6)", duration: 0.8, ease: "power4.out", overwrite: "auto" });
  gsap.to(track, { marginLeft: "0px", duration: 0.8, ease: "power4.out", overwrite: "auto" });

  items.forEach((other) => {
    const imgWrap = other.querySelector(".img-wrapper");
    const info = other.querySelector(".item-info"), exp = other.querySelector(".explore-indicator");
    const vid = other.querySelector(".gallery-video"); const poster = other.querySelector(".gallery-poster");
    if(vid) { vid.pause(); vid.currentTime = 0; vid.style.opacity = 0; }
    if(poster) poster.style.opacity = 1;

    if(imgWrap) gsap.to(imgWrap, { scale: 1, duration: 0.8, ease: "power4.out", overwrite: "auto" });
    if(info) gsap.to(info, { opacity: 0, y: 20, duration: 0.4, ease: "power4.out", overwrite: "auto" });
    if(exp) gsap.to(exp, { opacity: 0, scale: 0.5, duration: 0.4, ease: "power4.out", overwrite: "auto" });
  });
}

if(track) {
  track.addEventListener("mouseleave", () => {
    clearTimeout(hoverIntentTimer); pendingHoverItem = null; hoveredItem = null;
    if (currentOpenProjectIndex !== null || isTouchLayout()) return;
    resetGalleryHover();
  });
}

// Al cruzar el umbral (girar el teléfono, cambiar el tamaño de la ventana) se desmonta el modo anterior (ScrollTrigger horizontal
// o galería vertical), se limpian los estilos en línea que dejó el hover de escritorio y se monta el modo nuevo, sin recargar.
touchLayoutQuery.addEventListener("change", () => {
  if (galleryModeCtx) { galleryModeCtx.revert(); galleryModeCtx = null; }
  unmountMobileGallery();
  floatTweens.forEach(t => t.kill()); floatTweens = [];
  clearTimeout(hoverIntentTimer); pendingHoverItem = null; hoveredItem = null;
  gsap.set(items, { clearProps: "width,filter,marginLeft,marginRight,zIndex" });
  gsap.set(track, { clearProps: "marginLeft" });
  gsap.set(document.querySelectorAll(".img-wrapper, .item-info, .explore-indicator"), { clearProps: "all" });
  if (titleContainer) gsap.set(titleContainer, { opacity: 0 });
  applyGalleryMode();
  if (currentOpenProjectIndex === null) resetGalleryHover();
  ScrollTrigger.refresh();
});
applyGalleryMode();

// Selector de idioma: un toque abre/cierra la lista (en táctil no existe :hover) y el enlace "#" ya no manda la página arriba.
const langBtn = document.getElementById("lang-display-btn");
const langWrapper = langBtn ? langBtn.closest(".lang-dropdown-wrapper") : null;
if (langBtn && langWrapper) {
  langBtn.addEventListener("click", (e) => { e.preventDefault(); langWrapper.classList.toggle("open"); });
  document.addEventListener("click", (e) => { if (!langWrapper.contains(e.target)) langWrapper.classList.remove("open"); });
  langWrapper.addEventListener("click", (e) => { if (e.target.closest(".lang-opt")) langWrapper.classList.remove("open"); });
}

const galleryView = document.getElementById("gallery-view"), detailView = document.getElementById("detail-view"), giantLayer = document.getElementById("giant-layer"), closeBtnWrapper = document.getElementById("close-btn-wrapper"), mainHeader = document.getElementById("main-header"), contextText = document.getElementById("context-text"), footerLinks = document.getElementById("footer-links");
let detailScrollTriggers = [];
let detailResizeObserver = null;

function openDetailView(data) {
  savedScrollPosition = window.scrollY; lenis.stop();
  document.querySelectorAll(".gallery-item video").forEach(v => { v.pause(); v.currentTime = 0; });
  
  const setEl = (id, val) => { const el = document.getElementById(id); if(el) el.innerHTML = val; };
  setEl("det-title", data.title[currentLang]); setEl("det-desc", data.desc[currentLang]);
  const link = document.getElementById("det-link"); if(link) { if(data.link) { link.href = data.link; link.style.display = "inline-flex"; } else link.style.display = "none"; }
  updateDetLinkVariant(data);
  const repo2Btn = document.getElementById("det-repo2"); if (repo2Btn) { if (data.repo2) { repo2Btn.href = data.repo2.url; repo2Btn.style.display = "inline-flex"; } else repo2Btn.style.display = "none"; }
  const repoBtn = document.getElementById("det-repo"); if (repoBtn) { if(data.repo) { repoBtn.href = data.repo; repoBtn.style.display = "inline-flex"; } else repoBtn.style.display = "none"; }
  if(bgLayer) bgLayer.style.backgroundColor = "#141414";

  const noteEl = document.getElementById("det-note");
  if (noteEl) {
    if (data.note) {
      noteEl.innerHTML = data.note[currentLang];
      noteEl.style.display = "block";
      gsap.fromTo(noteEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.4, ease: "power4.out" });
    } else {
      noteEl.style.display = "none";
    }
  }

  const imgContainer = document.getElementById("det-images"), thumbsContainer = document.getElementById("det-thumbs");
  if(imgContainer && thumbsContainer) {
    let boxesHtml = "", thumbsHtml = "";
    data.detailImgs.forEach((src, idx) => {
      const isVideo = src.match(/\.(mp4|webm)$/i);
      const mediaElement = isVideo ? `<video src="${src}" autoplay loop muted playsinline></video>` : `<img src="${src}" alt="${data.title.en} - ${idx + 1}" decoding="async">`;
      const thumbElement = isVideo ? `<video src="${src}" muted preload="metadata"></video>` : `<img src="${src}" alt="" decoding="async">`;
      boxesHtml += `<div class="detail-img-box" id="img-${idx}">${mediaElement}</div>`;
      thumbsHtml += `<div class="thumb-item ${idx === 0 ? "active" : ""}" data-target="img-${idx}">${thumbElement}</div>`;
    });
    imgContainer.innerHTML = boxesHtml; thumbsContainer.innerHTML = thumbsHtml;
  }

  gsap.to(track, { filter: "blur(15px)", scale: 0.95, opacity: 0, duration: 1.2, ease: "power4.inOut" });
  if(giantLayer) gsap.to(giantLayer, { opacity: 0, scale: 0.9, duration: 1.2, ease: "power4.inOut" });
  gsap.to([mainHeader, contextText, footerLinks], { opacity: 0, duration: 0.6, pointerEvents: "none" });

  setTimeout(() => {
    const st = ScrollTrigger.getById("galleryScroll"); if(st) st.disable();
    if(galleryView) galleryView.style.display = "none";
    if(detailView) { detailView.style.display = "block"; window.scrollTo(0, 0); gsap.fromTo(detailView, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2, ease: "power4.out" }); }
    if(closeBtnWrapper) { closeBtnWrapper.style.display = "flex"; closeBtnWrapper.style.opacity = "0"; gsap.to(closeBtnWrapper, { opacity: 1, duration: 1, delay: 0.4 }); }
    if(pCanvas) { projParticlesActive = true; gsap.to(pCanvas, { opacity: 1, duration: 1.2, delay: 0.2 }); }

    gsap.fromTo(".detail-img-box", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: "power4.out", delay: 0.1, onComplete: () => gsap.to(".detail-img-box img, .detail-img-box video", { y: -8, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: { each: 0.2, from: "start" } }) });
    lenis.start(); setupDetailScrollSpy(); ScrollTrigger.refresh();

    const dCenter = document.getElementById("det-images");
    if(dCenter) { if(detailResizeObserver) detailResizeObserver.disconnect(); detailResizeObserver = new ResizeObserver(() => ScrollTrigger.refresh()); detailResizeObserver.observe(dCenter); }
  }, 800);
}

function closeDetailView() {
  lenis.stop(); currentOpenProjectIndex = null;
  detailScrollTriggers.forEach((st) => st.kill()); detailScrollTriggers = [];
  if(detailResizeObserver) { detailResizeObserver.disconnect(); detailResizeObserver = null; }
  if(pCanvas) gsap.to(pCanvas, { opacity: 0, duration: 0.6, onComplete: () => { projParticlesActive = false; } });
  if(bgLayer) gsap.to(bgLayer, { backgroundColor: "#141414", duration: 0.8, ease: "power4.inOut" });
  
  gsap.to([detailView, closeBtnWrapper], { opacity: 0, y: 30, duration: 0.8, ease: "power4.inOut", onComplete: () => {
      if(detailView) detailView.style.display = "none";
      if(closeBtnWrapper) closeBtnWrapper.style.display = "none";
      if(galleryView) galleryView.style.display = "block";
      // En táctil la galería vertical vuelve a centrar y abrir la misma tarjeta (mgSync, vía resetGalleryHover).
      if (isTouchLayout()) resetGalleryHover();
      else { resetGalleryHover(); window.scrollTo(0, savedScrollPosition); }
      const st = ScrollTrigger.getById("galleryScroll"); if(st) st.enable();
      
      gsap.to(track, { scale: 1, filter: "blur(0px)", opacity: 1, duration: 1.2, ease: "power4.out" });
      
      gsap.to([giantLayer, mainHeader, contextText, footerLinks], { opacity: 1, duration: 1, ease: "power4.out", pointerEvents: "auto" });
      lenis.start(); ScrollTrigger.refresh();
    }
  });
}

const cb = document.getElementById("close-btn"); if(cb) cb.addEventListener("click", () => { history.replaceState(null, "", window.location.pathname); closeDetailView(); });
window.addEventListener("popstate", (event) => { if (!event.state || !event.state.detail) { if (detailView && detailView.style.display === "block") closeDetailView(); } });

function setupDetailScrollSpy() {
  const boxes = document.querySelectorAll(".detail-img-box"), thumbs = document.querySelectorAll(".thumb-item");
  boxes.forEach((box, index) => { detailScrollTriggers.push(ScrollTrigger.create({ trigger: box, start: "top center", end: "bottom center", onToggle: (self) => { if (self.isActive && thumbs[index]) { thumbs.forEach(t => t.classList.remove("active")); thumbs[index].classList.add("active"); } } })); });
  thumbs.forEach(thumb => { thumb.addEventListener("click", () => { const target = document.getElementById(thumb.dataset.target); if(target) lenis.scrollTo(target, { offset: -50, duration: 1.2 }); }); });
}

// === PRELOADER EXACTAMENTE COMO EL CÓDIGO FUENTE ORIGINAL ===
document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const plName = document.getElementById("pl-name");
  const plRole = document.getElementById("pl-role");

  if(typeof lenis !== "undefined") lenis.stop();

  // 1. Reseteo forzado para que Ctrl+R funcione siempre y no parpadee
  gsap.set(preloader, { opacity: 1, display: "flex" });
  gsap.set(plName, { opacity: 0, y: 0 });
  gsap.set(plRole, { opacity: 0, y: 0 });

  // 2. Tu línea de tiempo (timeline) EXACTA del código fuente original
  const tl = gsap.timeline();

  tl.to(plName, {
    opacity: 1,
    y: -10,
    duration: 1.5,
    ease: "power2.out",
    delay: 0.3,
  })
  .to(plRole, {
    opacity: 1,
    y: -5,
    duration: 1.5,
    ease: "power2.out",
  }, "-=1")
  .to(preloader, {
    opacity: 0,
    duration: 1.2,
    ease: "power2.inOut",
    delay: 0.8,
    onComplete: () => {
      if (preloader) preloader.style.display = "none";
      if (typeof lenis !== "undefined") lenis.start();
    },
  });

  // 3. Cargamos la interfaz al instante para que no haya retrasos
  renderLangOptions();
  updateUI_Language();
});
// === FIN DEL BLOQUE ===

const btnAbout = document.getElementById("open-about-btn"), modalAbout = document.getElementById("about-modal");
let aboutScrollTriggers = [];

const aboutChrome = [contextText, footerLinks, giantLayer];

// Al abrir el About toda la galería gira como una carta: las tarjetas se voltean una tras otra (de adentro hacia afuera) y, al
// quedar de canto, el About gira desde el otro lado. Al cerrar el giro se hace en sentido inverso.
function setupAboutReveals() {
  aboutScrollTriggers.forEach((st) => st.kill()); aboutScrollTriggers = [];
  const techTags = document.querySelectorAll(".tech-tag"); gsap.set(techTags, { opacity: 0, y: 15 });
  aboutScrollTriggers.push(ScrollTrigger.create({ trigger: ".tech-container", scroller: "#about-modal", start: "top 90%", once: true, onEnter: () => gsap.to(techTags, { opacity: 1, y: 0, duration: 0.9, stagger: 0.02, ease: "back.out(1.5)" }) }));

  const reveal = document.querySelectorAll(".exp-item, .edu-item, .about-card, .about-stat");
  gsap.set(reveal, { opacity: 0, y: 24 });
  aboutScrollTriggers.push(...ScrollTrigger.batch(reveal, { scroller: "#about-modal", start: "top 94%", once: true, onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", overwrite: true }) }));

  document.querySelectorAll(".about-stat-num").forEach((el) => {
    const target = +el.dataset.val, suf = el.dataset.suf || "", o = { v: 0 }; el.textContent = "0" + suf;
    aboutScrollTriggers.push(ScrollTrigger.create({ trigger: el, scroller: "#about-modal", start: "top 94%", once: true, onEnter: () => gsap.to(o, { v: target, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }) }));
  });

  document.querySelectorAll(".skill-fill").forEach((fill) => {
    const scaleVal = parseInt(fill.getAttribute("data-width")) / 100;
    gsap.set(fill, { scaleX: 0 });
    aboutScrollTriggers.push(ScrollTrigger.create({ trigger: fill.closest(".skill-item"), scroller: "#about-modal", start: "top 95%", once: true, onEnter: () => gsap.to(fill, { scaleX: scaleVal, duration: 2, ease: "power4.out" }) }));
  });
}

// Apertura / cierre compartidos por los modales del header (About, Resources y Research): misma animación de carta,
// mismo cierre, Escape, foco que entra al modal y regresa al enlace que lo abrió, y Tab atrapado dentro.
let modalBusy = false, activeModal = null, modalReturnFocus = null;

function openFlipModal(modal, trigger, { onShow, onDone } = {}) {
  if (!modal || modalBusy || activeModal || currentOpenProjectIndex !== null) return;
  modalBusy = true; activeModal = modal; modalReturnFocus = trigger || null;
  const wrapper = modal.querySelector(".about-wrapper");
  lenis.stop(); if (!isTouchLayout()) resetGalleryHover();
  gsap.set(items, { transformPerspective: 1000 });
  const tl = gsap.timeline({ onComplete: () => { modalBusy = false; if (onDone) onDone(); } });
  tl.to(items, { rotationY: -90, duration: 0.45, ease: "power2.in", stagger: { amount: 0.3, from: "center" } }, 0)
    .to(aboutChrome, { opacity: 0, duration: 0.35 }, 0)
    .add(() => {
      modal.style.display = "block"; modal.scrollTop = 0; modal.setAttribute("aria-hidden", "false");
      if (onShow) onShow();
      gsap.set(modal, { opacity: 1 });
      gsap.set(wrapper, { transformPerspective: 1600, transformOrigin: "50% 40vh", rotationY: 90, opacity: 1 });
      const focusTarget = modal.querySelector("[data-modal-focus]") || modal;
      focusTarget.focus({ preventScroll: true });
    }, 0.7)
    .to(wrapper, { rotationY: 0, duration: 0.75, ease: "power3.out" }, 0.7);
}

function closeFlipModal(modal, { onHide, onClosed } = {}) {
  if (!modal || modalBusy || activeModal !== modal) return;
  modalBusy = true;
  const wrapper = modal.querySelector(".about-wrapper");
  const tl = gsap.timeline({ onComplete: () => { modalBusy = false; activeModal = null; lenis.start(); gsap.set(items, { clearProps: "rotationY,transformPerspective" }); if (mg.mounted) mgRender(true); gsap.set(wrapper, { clearProps: "all" }); if (onClosed) onClosed(); } });
  tl.to(wrapper, { rotationY: 90, duration: 0.5, ease: "power2.in" }, 0)
    .add(() => {
      modal.style.display = "none"; modal.setAttribute("aria-hidden", "true"); gsap.set(modal, { opacity: 0 });
      if (onHide) onHide();
      gsap.set(items, { transformPerspective: 1000, rotationY: -90 });
      if (modalReturnFocus) modalReturnFocus.focus({ preventScroll: true });
      modalReturnFocus = null;
    }, 0.5)
    .to(items, { rotationY: 0, duration: 0.55, ease: "power3.out", stagger: { amount: 0.3, from: "edges" } }, 0.5)
    .to(aboutChrome, { opacity: 1, duration: 0.5 }, 0.7);
}

const openAbout = () => openFlipModal(modalAbout, btnAbout, { onShow: () => { aboutParticlesActive = true; }, onDone: setupAboutReveals });
const closeAbout = ({ onClosed } = {}) => {
  if (modalBusy || activeModal !== modalAbout) return;
  aboutScrollTriggers.forEach((st) => st.kill()); aboutScrollTriggers = [];
  closeFlipModal(modalAbout, { onHide: () => { aboutParticlesActive = false; }, onClosed });
};
if (btnAbout && modalAbout) btnAbout.addEventListener("click", (e) => { e.preventDefault(); openAbout(); });
const cab = document.getElementById("close-about-btn");
if (cab && modalAbout) cab.addEventListener("click", () => closeAbout());

// ===== Resources (Claude skills) =====
const btnResources = document.getElementById("open-resources-btn"), modalResources = document.getElementById("resources-modal");
const openResources = () => openFlipModal(modalResources, btnResources, {
  onShow: () => {
    resourcesParticlesActive = true;
    // Los GIF (varios MB) solo se descargan la primera vez que se abre el modal.
    modalResources.querySelectorAll("img[data-src], video[data-src]").forEach((el) => { el.src = el.dataset.src; el.removeAttribute("data-src"); });
    // Los videos de demo solo se reproducen con el modal abierto (sin sonido, en bucle).
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) modalResources.querySelectorAll(".res-media video").forEach((v) => { v.play().catch(() => {}); });
    gsap.fromTo(modalResources.querySelectorAll(".res-card"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, delay: 0.45, ease: "power3.out" });
  },
});
const closeResources = () => closeFlipModal(modalResources, { onHide: () => { resourcesParticlesActive = false; modalResources.querySelectorAll(".res-media video").forEach((v) => v.pause()); } });
if (btnResources && modalResources) btnResources.addEventListener("click", (e) => { e.preventDefault(); openResources(); });
const crb = document.getElementById("close-resources-btn");
if (crb && modalResources) crb.addEventListener("click", closeResources);

// ===== Research (artículos de revisión) =====
const btnResearch = document.getElementById("open-research-btn"), modalResearch = document.getElementById("research-modal");
const openResearch = () => openFlipModal(modalResearch, btnResearch, {
  onShow: () => {
    researchParticlesActive = true;
    loadResearchCovers(modalResearch); // las portadas solo se descargan al abrir el modal
    gsap.fromTo(modalResearch.querySelectorAll(".rsc-card"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, delay: 0.45, ease: "power3.out" });
  },
});
const closeResearch = () => closeFlipModal(modalResearch, { onHide: () => { researchParticlesActive = false; } });
if (btnResearch && modalResearch) btnResearch.addEventListener("click", (e) => { e.preventDefault(); openResearch(); });
const crsb = document.getElementById("close-research-btn");
if (crsb && modalResearch) crsb.addEventListener("click", closeResearch);
// Enlace de la tarjeta "Now" del About: cierra About y, al terminar, abre Research (el foco regresa al enlace del header).
if (modalAbout && modalResearch) modalAbout.addEventListener("click", (e) => {
  if (!e.target.closest("[data-open-research]")) return;
  e.preventDefault();
  closeAbout({ onClosed: openResearch });
});

document.addEventListener("keydown", (e) => {
  if (!activeModal) return;
  if (e.key === "Escape") {
    e.preventDefault();
    if (activeModal === modalAbout) closeAbout(); else if (activeModal === modalResources) closeResources(); else if (activeModal === modalResearch) closeResearch();
    return;
  }
  if (e.key !== "Tab") return;
  const focusables = [...activeModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
  if (!focusables.length) { e.preventDefault(); return; }
  const first = focusables[0], last = focusables[focusables.length - 1];
  const inside = activeModal.contains(document.activeElement);
  if (e.shiftKey && (document.activeElement === first || !inside || document.activeElement === activeModal)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first.focus(); }
});

async function copyToClipboard(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (err) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
    (activeModal || document.body).appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
    ta.remove(); return ok;
  }
}

if (modalResources) {
  modalResources.addEventListener("click", async (e) => {
    const btn = e.target.closest(".res-copy");
    if (!btn) return;
    const code = document.getElementById(btn.dataset.copyTarget);
    if (!code) return;
    const t = translations[currentLang];
    const ok = await copyToClipboard(code.textContent);
    const label = btn.querySelector(".res-copy-label"), live = document.getElementById("res-live");
    btn.classList.toggle("copied", ok);
    if (label) label.textContent = ok ? t.resCopied : t.resCopyFail;
    if (live) live.textContent = ok ? t.resCopied : t.resCopyFail;
    btn.focus({ preventScroll: true });
    clearTimeout(btn._resetTimer);
    btn._resetTimer = setTimeout(() => { btn.classList.remove("copied"); if (label) label.textContent = translations[currentLang].resCopy; }, 2000);
  });
}

// Botón "Cite" de Research: copia la cita en texto y muestra "Copied" (mismos textos y comportamiento que Copy de Resources).
if (modalResearch) {
  modalResearch.addEventListener("click", async (e) => {
    const btn = e.target.closest(".rsc-cite");
    if (!btn) return;
    const article = researchData[+btn.dataset.rscCite];
    if (!article) return;
    const t = translations[currentLang];
    const ok = await copyToClipboard(researchCitation(article));
    const label = btn.querySelector(".rsc-cite-label"), live = document.getElementById("rsc-live");
    btn.classList.toggle("copied", ok);
    if (label) label.textContent = ok ? t.resCopied : t.resCopyFail;
    if (live) live.textContent = ok ? t.resCopied : t.resCopyFail;
    btn.focus({ preventScroll: true });
    clearTimeout(btn._resetTimer);
    btn._resetTimer = setTimeout(() => { btn.classList.remove("copied"); if (label) label.textContent = translations[currentLang].rscCite; }, 2000);
  });
}
