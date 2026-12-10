export interface ChapterMeta {
  num: string;
  id: string;
  title: string;
  subtitle: string;
}

export interface ChessMoveRole {
  id: string;
  notation: string;
  square: string;
  boardCoords: [number, number]; // file 0..7 (a..h), rank 0..7 (1..8)
  year: string;
  role: string;
  organization: string;
  location: string;
  resultMetric: string;
  summary: string;
  highlights: string[];
}

export interface PieceViewSpec {
  tab: string;
  specLabel: string;
  telemetry: string;
  visualFocus: string;
}

export interface ChessPieceProject {
  id: string;
  pieceRank: string;
  pieceSymbol: string;
  title: string;
  role: string;
  stack: string[];
  duration: string;
  hardResult: string;
  poeticSummary: [string, string, string];
  context: string;
  architecture: string;
  impact: string;
  views: [PieceViewSpec, PieceViewSpec, PieceViewSpec];
  image: string;
  accentHue: [number, number, number];
  links: {
    live?: string;
    repo?: string;
    label: string;
  };
}

export interface ArsenalRow {
  index: string;
  name: string;
  category: "AI & VOICE" | "DEVELOPMENT" | "3D & CREATIVE" | "AUDIO & GROWTH";
  spec: string;
  proof: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { num: "01", id: "opening", title: "THE OPENING", subtitle: "Chrome anchor & positioning" },
  { num: "02", id: "player", title: "THE PLAYER", subtitle: "Origin story & fluid portrait" },
  { num: "03", id: "moves", title: "THE MOVES", subtitle: "Career progression on the board" },
  { num: "04", id: "pieces", title: "THE PIECES", subtitle: "Flagship builds & telemetry" },
  { num: "05", id: "hud", title: "THROUGH MY EYES", subtitle: "GitHub proof & system status" },
  { num: "06", id: "arsenal", title: "ARSENAL", subtitle: "12-row capability index" },
  { num: "07", id: "trophies", title: "TROPHIES", subtitle: "Verified numbers & credentials" },
  { num: "08", id: "endgame", title: "ENDGAME", subtitle: "Your move — direct contact" },
  { num: "09", id: "puzzle", title: "MATE IN ONE", subtitle: "Interactive chess finale" },
];

export const PROFILE = {
  name: "Lakshya Saxena",
  monogram: "LS",
  tagline: "Every move was deliberate.",
  positioning: "I build offline AI systems, full-stack commerce & 27.35M+ views of generative sound.",
  roleShort: "FULL-STACK & AI SYSTEMS",
  city: "BENGALURU / INDIA · UAE READY",
  email: "lakshya03saxena@gmail.com",
  phone: "+91-99714-25627",
  githubUsername: "saxena03lakshya-cmd",
  github: "https://github.com/saxena03lakshya-cmd",
  linkedin: "https://www.linkedin.com/in/lakshya-saxena-07a662384/",
  youtubeNanu: "https://youtube.com/@nanusonictones",
  youtubeVibes: "https://youtube.com/@vibestonesIndia",
  education: {
    degree: "B.Tech — Computer Science Engineering",
    institution: "PWIOI, Medhavi Skills University",
    period: "2025 – 2029",
    cgpa: "8.0 / 10",
    coursework: [
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "Data Structures & Algorithms",
      "OOP",
    ],
  },
};

export const ORIGIN_STORY_BEATS = [
  "01 // Started in Computer Science Engineering at PWIOI, Medhavi Skills University (CGPA 8.0 / 10), grounding in OS, networks, DBMS, and algorithms.",
  "02 // Chose local-first engineering: built FRIDAY (offline macOS voice OS) and co-engineered WardGuard (CPU-only multilingual hospital PII firewall).",
  "03 // Applied algorithmic cadence to generative audio—scaling Nanu Sonic Tones & Vibes Tones India to 27.35M+ views across 20+ Indian languages.",
  "04 // Now on the Core Tech Team at APEX Fashion Lab, shipping production Shopify & web architectures while leading client technical execution.",
];

export const CHESS_MOVES: ChessMoveRole[] = [
  {
    id: "move-zuzuvi",
    notation: "1. e4",
    square: "e4",
    boardCoords: [4, 3],
    year: "2025 (6 MO)",
    role: "Intern — Founder's Office",
    organization: "ZUZUVI",
    location: "Operations & Client Delivery",
    resultMetric: "Multi-department workflows & executive stakeholder execution",
    summary:
      "Opening development: partnered directly with the founder on operations, client management, and cross-team delivery pipelines.",
    highlights: [
      "Coordinated multi-department workflows spanning operations and client delivery.",
      "Communicated directly with senior stakeholders to keep execution unblocked.",
    ],
  },
  {
    id: "move-nanu",
    notation: "2. Nf3",
    square: "f3",
    boardCoords: [5, 2],
    year: "AUG 2025 – PRESENT",
    role: "Founder, AI Music Producer & Sound Designer",
    organization: "Nanu Sonic Tones (YouTube)",
    location: "Independent Audio Lab",
    resultMetric: "25,793,938 views · 33.4K subs · 2,169 uploads",
    summary:
      "Built a high-cadence multilingual AI dubbing & sound-design pipeline (~6 uploads/day) across 20+ Indian dialects.",
    highlights: [
      "Top long-form song 'Tumi Diya Gamusa' reached 996,814 views; top Short (Rajasthani) hit 1,713,440 views.",
      "Scaled one Shorts format across 20+ dialects (18.1M views) and ran a festival-timed Rongali Bihu 2026 campaign (3.57M views across channels).",
    ],
  },
  {
    id: "move-vibes",
    notation: "3. Bb5",
    square: "b5",
    boardCoords: [1, 4],
    year: "AUG 2025 – PRESENT",
    role: "Founder & AI Audio Producer",
    organization: "Vibes Tones India (YouTube)",
    location: "Independent Audio Lab",
    resultMetric: "1,559,200 views · 4 Bihu songs > 100K views",
    summary:
      "Expanded the generative audio playbook into devotional bhakti, stotras, and Assamese festival soundscapes.",
    highlights: [
      "Published 113 songs and 677 Shorts (411 devotional uploads totaling 457K views).",
      "Four Assamese Bihu tracks exceeded 100K views each, led by 'Gamusa Uraai Monor Xur Gaai' (170K).",
    ],
  },
  {
    id: "move-gsa",
    notation: "4. O-O",
    square: "g1",
    boardCoords: [6, 0],
    year: "2025 – PRESENT",
    role: "Google Student Ambassador",
    organization: "PWIOI · Medhavi Skills University",
    location: "Campus Leadership",
    resultMetric: "Selected via competitive interview · Campus Tech Lead",
    summary:
      "Castled to strengthen campus builder foundations—leading community workshops, AI prototypes, and peer engineering.",
    highlights: [
      "Selected through a competitive interview to represent Google developer programs on campus.",
      "Organized technical engagement sessions and mentored peers shipping full-stack & AI builds.",
    ],
  },
  {
    id: "move-apex",
    notation: "5. Qd4",
    square: "d4",
    boardCoords: [3, 3],
    year: "JUN 2026 – PRESENT",
    role: "Technical Associate & Full Stack Developer",
    organization: "APEX Fashion Lab (Sheshagiri Industries Pvt Ltd)",
    location: "Bengaluru · Hybrid / Remote",
    resultMetric: "Certificate of Recognition · Core Tech Team",
    summary:
      "Central command of the board: end-to-end client websites, Shopify Liquid stores, DNS migrations, debugging, and GenAI content pipelines.",
    highlights: [
      "Build and maintain D2C Shopify stores and websites end-to-end, including domain, DNS, and zero-drop URL redirects.",
      "Debug production faults across front-end, back-end, and third-party APIs while serving as client technical point of contact.",
    ],
  },
];

export const CHESS_PIECES: ChessPieceProject[] = [
  {
    id: "piece-friday",
    pieceRank: "PIECE 01 // THE QUEEN",
    pieceSymbol: "♛",
    title: "FRIDAY — Offline Voice OS for macOS",
    role: "Systems & Voice Architect",
    stack: ["Python", "whisper.cpp", "Ollama", "Kokoro ONNX", "Swift (FridayHUD)", "macOS Quartz"],
    duration: "2026 · Local Daemon",
    hardResult: "0% Cloud Dependency · < 680ms local turn",
    poeticSummary: [
      "Three local models.",
      "Zero cloud packets.",
      "One voice daemon.",
    ],
    context:
      "Desktop voice assistants normally stream ambient audio to remote APIs. FRIDAY runs wake-word detection, transcription, reasoning, and speech synthesis entirely on local Apple Silicon.",
    architecture:
      "Python core (`jarvis/`) orchestrating `whisper.cpp` (`ggml-small.en-q5_1`), `Ollama` (`qwen2.5-coder:7b` / `llama3.2:3b`), and `Kokoro v1.0` ONNX TTS, paired with a native Swift reactor HUD (`FridayHUD`) and `LaunchAgent` (`FridayKey`) for F5 interception.",
    impact:
      "Automates macOS apps, Apple Music, WhatsApp/iMessage dispatch, alarms, and weather fully offline via declarative `commands.toml` routing.",
    views: [
      {
        tab: "01 / OVERVIEW",
        specLabel: "LOCAL VOICE LOOP",
        telemetry: "WAKE -> WHISPER -> OLLAMA -> KOKORO",
        visualFocus: "Native Swift HUD reactor synchronized with local Python skill router.",
      },
      {
        tab: "02 / PIPELINE",
        specLabel: "ON-DEVICE INFERENCE",
        telemetry: "GGML Q5_1 + QWEN 2.5 CODER 7B + ONNX INT8",
        visualFocus: "Zero external API keys; deterministic fallback to fast 3B intent model.",
      },
      {
        tab: "03 / OS CONTROL",
        specLabel: "MACOS ACCESSIBILITY",
        telemetry: "F5 LAUNCHAGENT · APPLESCRIPT · COMMANDS.TOML",
        visualFocus: "Instant hotkey capture via FridayKey and direct system action execution.",
      },
    ],
    image: "/images/portrait-horizon.jpg",
    accentHue: [0.17, 0.29, 1.0],
    links: {
      repo: "https://github.com/saxena03lakshya-cmd/friday-voice-assistant",
      label: "Inspect FRIDAY Repo",
    },
  },
  {
    id: "piece-wardguard",
    pieceRank: "PIECE 02 // THE ROOK",
    pieceSymbol: "♜",
    title: "WardGuard — Multilingual Clinical Privacy Firewall",
    role: "Co-Architect (Team WardGuard · Yugaantar DevForge)",
    stack: ["Python 3.10+", "FHIR R4", "Verhoeff Checksum", "HMAC-SHA256", "k-Anonymity", "Hindi / Hinglish NLP"],
    duration: "2026 · Track 3 'Secret Wards'",
    hardResult: "CONTRACT OK · 0 Homonym Merges · 100% Telemetry Kept",
    poeticSummary: [
      "Three scripts ingested.",
      "Zero leaks emitted.",
      "One privacy fortress.",
    ],
    context:
      "Hospital exports combine structured FHIR R4/CSV/JSON dumps with unstructured English, Hindi, and Hinglish notes where cloud LLMs violate patient privacy.",
    architecture:
      "Offline, CPU-only, LLM-free engine validating Aadhaar via Verhoeff checksums, scrubbing ABHA/UHID/PAN/phones across nested JSON/base64 payloads, generating `PSN-XXXXXX` pseudonyms, HMAC date shifting, and k-anonymity coarsening.",
    impact:
      "Cleared Yugaantar DevForge evaluation with `CONTRACT OK`—retaining 100% of clinical dosages (`1-0-1`), vitals, labs, and lengths of stay with SHA-256 audit manifests.",
    views: [
      {
        tab: "01 / OVERVIEW",
        specLabel: "ZERO-LEAK SANITIZER",
        telemetry: "CSV · TSV · JSON · FHIR R4 · CLINICAL NOTES",
        visualFocus: "Deterministic air-gapped processing with zero outbound network sockets.",
      },
      {
        tab: "02 / LINKAGE",
        specLabel: "CROSS-SCRIPT PSEUDONYMS",
        telemetry: "PSN-XXXXXX · HMAC DATE SHIFT · 0 MERGES",
        visualFocus: "Links longitudinal patient visits across hospitals without homonym collisions.",
      },
      {
        tab: "03 / AUDIT",
        specLabel: "RELEASE MANIFEST",
        telemetry: "REPORT.JSON · SHA-256 DIGESTS · RECORDS.JSONL",
        visualFocus: "Verifiable compliance output ready for clinical research release.",
      },
    ],
    image: "/images/portrait-beach.jpg",
    accentHue: [0.1, 0.36, 0.98],
    links: {
      repo: "https://github.com/saxena03lakshya-cmd/Scaler_DevForge",
      label: "Inspect WardGuard Repo",
    },
  },
  {
    id: "piece-audio-engine",
    pieceRank: "PIECE 03 // THE BISHOP",
    pieceSymbol: "♝",
    title: "Nanu & Vibes — AI Audio Localization Engine",
    role: "Founder & AI Audio Producer",
    stack: ["Suno AI", "AI Vocal Dubbing", "Folk Percussion Mixing", "YouTube SEO", "Native-Script Packaging"],
    duration: "Aug 2025 – Present",
    hardResult: "27,353,138 Views · 2,959 Uploads · 20+ Languages",
    poeticSummary: [
      "Twenty regional dialects.",
      "Six releases daily.",
      "Twenty-seven million listens.",
    ],
    context:
      "Raw generative audio rarely resonates regionally without authentic dialect phrasing, folk percussion balance, and festival timing.",
    architecture:
      "Built a repeatable daily production workflow: trend/festival calendar modeling -> native-script lyric writing -> multi-take Suno AI vocal & dhol/pepa instrumentation -> loudness mastering -> native-script metadata across 20+ Indian languages.",
    impact:
      "Scaled Nanu Sonic Tones (25.79M+ views) and Vibes Tones India (1.56M+ views) to 38,330+ subscribers, 49 uploads >100K views, 10 >500K, and 1.71M on the top Rajasthani Short.",
    views: [
      {
        tab: "01 / OVERVIEW",
        specLabel: "DUAL-CHANNEL SCALE",
        telemetry: "27.35M+ VIEWS · 38.3K SUBS · 423 SONGS + 2,536 SHORTS",
        visualFocus: "Sustained ~6 uploads/day cadence across kids, folk, and devotional catalogs.",
      },
      {
        tab: "02 / LOCALIZATION",
        specLabel: "20+ INDIC LANGUAGES",
        telemetry: "RAJASTHANI 1.71M · HARYANVI 1.52M · ASSAMESE 996.8K",
        visualFocus: "One winning Shorts format adapted natively across 20+ dialects for 18.1M views.",
      },
      {
        tab: "03 / CAMPAIGNS",
        specLabel: "DATA-TIMED WINDOWS",
        telemetry: "RONGALI BIHU 2026: 3.57M · ZUBEEN TRIBUTE: 1.68M",
        visualFocus: "9 of the top 10 long-form songs landed cleanly inside the festival window.",
      },
    ],
    image: "/images/portrait-stone.jpg",
    accentHue: [0.17, 0.29, 1.0],
    links: {
      live: "https://youtube.com/@nanusonictones",
      label: "Visit @nanusonictones",
    },
  },
  {
    id: "piece-learning-companion",
    pieceRank: "PIECE 04 // THE KNIGHT",
    pieceSymbol: "♞",
    title: "AI Learning Companion — Teach, Don't Tell",
    role: "Full-Stack & AI Engineer",
    stack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Google Gemini API", "Zod", "Vitest"],
    duration: "2026 · Production",
    hardResult: "5,000+ Automated Vitest Cases · 3-Turn Socratic FSM",
    poeticSummary: [
      "Three turns max.",
      "Zero spoiled answers.",
      "One Socratic tutor.",
    ],
    context:
      "Unconstrained LLM tutors spoil Binary Search solutions on turn one or crumble under prompt-injection attempts.",
    architecture:
      "Serverless `/api/tutor` proxy keeping `GEMINI_API_KEY` server-side with a 12s timeout guard, Zod schema validation, XML `<learner_input>` injection sanitization, a deterministic 3-turn / 2-hint state machine, and a labelled `[Fallback Mode]` evaluator.",
    impact:
      "Delivered a 4-view interactive workspace (3D keycap array deck, step trace visualizer, pseudocode breakdown, telemetry) verified across 5,000+ Vitest fuzz and state assertions.",
    views: [
      {
        tab: "01 / OVERVIEW",
        specLabel: "SOCRATIC STATE MACHINE",
        telemetry: "MAX 3 TURNS · 2 HINTS · 1 CLARIFYING Q",
        visualFocus: "Deterministic rules in TypeScript govern pedagogy rather than trusting the prompt.",
      },
      {
        tab: "02 / DEFENSE",
        specLabel: "PROMPT SANITIZATION",
        telemetry: "XML ESCAPING · ZOD STRUCTURED JSON · 12S GUARD",
        visualFocus: "Injection payloads are intercepted and redirected without leaking solutions.",
      },
      {
        tab: "03 / WORKSPACE",
        specLabel: "4-VIEW LEARNING UI",
        telemetry: "TUTOR · VISUALIZER · PSEUDOCODE · DASHBOARD",
        visualFocus: "Interactive 3D keycaps & low/mid/high trace for target 31.",
      },
    ],
    image: "/images/portrait-horizon.jpg",
    accentHue: [0.22, 0.34, 1.0],
    links: {
      live: "https://ai-learning-companion-lilac.vercel.app",
      repo: "https://github.com/saxena03lakshya-cmd/ai-learning-companion",
      label: "Launch Live Tutor",
    },
  },
  {
    id: "piece-skate-arena",
    pieceRank: "PIECE 05 // PROMOTED PAWN",
    pieceSymbol: "♟",
    title: "Skateboard Arena & Enterprise Systems",
    role: "Creative & Full-Stack Engineer",
    stack: ["Three.js (0.174)", "PeerJS WebRTC", "Shopify Liquid", "Java Servlets & JDBC", "Apache Tomcat", "MySQL"],
    duration: "2025 – 2026",
    hardResult: "60fps Serverless P2P 3D + Production Commerce",
    poeticSummary: [
      "Browser WebGL skatepark.",
      "Zero backend servers.",
      "Production commerce shipped.",
    ],
    context:
      "Bridging playful 3D browser craft with rock-solid enterprise & D2C infrastructure across APEX Fashion Lab and Java/SQL systems.",
    architecture:
      "Built `Skateboard Arena` (`Three.js` + `PeerJS` WebRTC peer mesh for multiplayer browser skating), alongside an offline local-LLM Eclipse plugin, `FileGuard` (5-format SQL error classifier), `Clinic Management System` (Tomcat/MySQL), and APEX Shopify migrations.",
    impact:
      "Playable multiplayer 3D arena on GitHub Pages with $0 server overhead, plus Certificate of Recognition at APEX Fashion Lab.",
    views: [
      {
        tab: "01 / 3D ARENA",
        specLabel: "THREE.JS + PEERJS",
        telemetry: "WEBRTC DATA CHANNELS · 60HZ SYNC · VITE",
        visualFocus: "Real-time multiplayer skating directly in-browser with zero dedicated game server.",
      },
      {
        tab: "02 / ENTERPRISE",
        specLabel: "JAVA & SHOPIFY CORE",
        telemetry: "ECLIPSE LLM · FILEGUARD SQL · TOMCAT · LIQUID",
        visualFocus: "Production D2C DNS/URL cutovers and multi-module Java Servlet backends.",
      },
      {
        tab: "03 / PROOF",
        specLabel: "SHIPPED & RECOGNIZED",
        telemetry: "APEX AWARD · LIVE GITHUB PAGES DEMO",
        visualFocus: "Verified live deployment and production reliability.",
      },
    ],
    image: "/images/portrait-beach.jpg",
    accentHue: [0.15, 0.28, 0.96],
    links: {
      live: "https://saxena03lakshya-cmd.github.io/Skateboard-Arena/",
      repo: "https://github.com/saxena03lakshya-cmd/Skateboard-Arena",
      label: "Play 3D Skate Park",
    },
  },
];

export const ARSENAL_INDEX: ArsenalRow[] = [
  {
    index: "01 / 12",
    name: "Local LLMs & Offline Inference",
    category: "AI & VOICE",
    spec: "Ollama (Qwen 2.5 / Llama 3.2) · whisper.cpp · Kokoro ONNX",
    proof: "Powering FRIDAY offline macOS assistant & Eclipse local AI coding plugin.",
  },
  {
    index: "02 / 12",
    name: "AI Audio, Dubbing & Suno Pipelines",
    category: "AUDIO & GROWTH",
    spec: "Suno AI · Lip-Sync · Dhol/Pepa Sound Design · Loudness Mixing",
    proof: "27.35M+ views & 2,959 releases across 20+ Indian languages.",
  },
  {
    index: "03 / 12",
    name: "Next.js, React & TypeScript",
    category: "DEVELOPMENT",
    spec: "App Router · Server Routes · Zod · Vitest (5,000+ cases)",
    proof: "Shipped AI Learning Companion & high-craft interactive frontends.",
  },
  {
    index: "04 / 12",
    name: "Three.js, R3F & Custom GLSL",
    category: "3D & CREATIVE",
    spec: "React Three Fiber · Lathe/Points · Fragment Shaders · GSAP/Lenis",
    proof: "Built 3D multiplayer Skateboard Arena & custom WebGL shaders.",
  },
  {
    index: "05 / 12",
    name: "Java Enterprise & Relational SQL",
    category: "DEVELOPMENT",
    spec: "Java Servlets · JDBC · Apache Tomcat · MySQL · Eclipse API",
    proof: "Built FileGuard error classifier & multi-module Clinic Management System.",
  },
  {
    index: "06 / 12",
    name: "Shopify Liquid & Edge Infrastructure",
    category: "DEVELOPMENT",
    spec: "Shopify Admin/Liquid · DNS · URL Redirects · Site Migrations",
    proof: "Production D2C builds & root-cause debugging at APEX Fashion Lab.",
  },
  {
    index: "07 / 12",
    name: "Clinical Privacy & Security Engineering",
    category: "AI & VOICE",
    spec: "FHIR R4 · Verhoeff Checksums · HMAC-SHA256 · k-Anonymity",
    proof: "Team WardGuard — CONTRACT OK at Yugaantar DevForge Track 3.",
  },
  {
    index: "08 / 12",
    name: "Generative AI APIs & Guardrails",
    category: "AI & VOICE",
    spec: "Google Gemini (@google/genai) · Structured Outputs · Prompt Defense",
    proof: "Deterministic 3-turn Socratic state machine with XML sanitization.",
  },
  {
    index: "09 / 12",
    name: "macOS Automation & Swift Tooling",
    category: "DEVELOPMENT",
    spec: "Swift HUD · Quartz/Accessibility · LaunchAgents · Bash/Zsh",
    proof: "Built FridayHUD reactor and F5 hotkey daemon on macOS.",
  },
  {
    index: "10 / 12",
    name: "Python & C/C++ Systems Foundations",
    category: "DEVELOPMENT",
    spec: "Python 3.10+ · C/C++ · DSA · OS · Computer Networks",
    proof: "100+ HackerRank challenges solved; B.Tech CSE CGPA 8.0 / 10.",
  },
  {
    index: "11 / 12",
    name: "YouTube SEO & Festival Distribution",
    category: "AUDIO & GROWTH",
    spec: "Multilingual Metadata · Native-Script Titles · Cohort Timing",
    proof: "3.57M Rongali Bihu 2026 campaign; 49 uploads > 100K views.",
  },
  {
    index: "12 / 12",
    name: "Founder Ops & Campus Leadership",
    category: "AUDIO & GROWTH",
    spec: "Stakeholder Ops · Client Handling · Technical Advocacy",
    proof: "ZUZUVI Founder's Office, APEX Core Tech, Google Student Ambassador.",
  },
];

export const TROPHY_NUMBERS = [
  { value: 27.35, suffix: "M+", decimals: 2, label: "AI AUDIO VIEWS ACROSS 2 CHANNELS" },
  { value: 2959, suffix: "", decimals: 0, label: "VIDEOS & SHORTS SHIPPED (~6 / DAY)" },
  { value: 20, suffix: "+", decimals: 0, label: "INDIAN LANGUAGES & DIALECTS LOCALIZED" },
];

export const TROPHY_MARQUEE = [
  "APEX FASHION LAB",
  "PWIOI · MEDHAVI SKILLS UNIVERSITY",
  "GOOGLE STUDENT AMBASSADOR",
  "YUGAANTAR DEVFORGE · WARDGUARD",
  "NANU SONIC TONES (25.79M)",
  "VIBES TONES INDIA (1.56M)",
  "ZUZUVI FOUNDER'S OFFICE",
  "CYFRIN UPDRAFT BLOCKCHAIN",
  "HACKERRANK 100+ CHALLENGES",
];

export const HUD_BRAIN_TASKS = [
  { task: "Suno AI 20-Dialect Dubbing Pipeline", state: "RUNNING · 6 ASSETS/DAY" },
  { task: "APEX Shopify & DNS Cutovers", state: "PRODUCTION · ACTIVE" },
  { task: "FRIDAY whisper.cpp + Ollama Local Brain", state: "IDLE · READY ON F5" },
  { task: "B.Tech CSE — OS, DBMS, Networks", state: "IN PROGRESS · 8.0 CGPA" },
  { task: "WardGuard CPU-Only Privacy Engine", state: "CONTRACT OK · M4" },
];

export const HUD_TOOLS = [
  "Next.js 16",
  "TypeScript",
  "Three.js / R3F",
  "Ollama",
  "whisper.cpp",
  "Kokoro ONNX",
  "Google Gemini",
  "Suno AI",
  "Shopify Liquid",
  "Java / Tomcat",
  "MySQL",
  "Swift / Quartz",
];
