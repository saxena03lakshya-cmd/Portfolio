export type ProjectCategory = "All" | "AI & Systems" | "Full-Stack" | "Brand & UI/UX";

export interface ProjectCaseStudy {
  id: string;
  indexCode: string;
  coordinates: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">[];
  year: string;
  status: string;
  deviceType: "laptop" | "mobile" | "terminal";
  accentHue: [number, number, number];
  stack: string[];
  links: {
    live?: string;
    repo?: string;
    demoLabel?: string;
  };
  metrics: { label: string; value: string }[];
  narrative: {
    context: string;
    architecture: string;
    impact: string;
  };
  cadSpec: {
    wireframeLabel: string;
    nodes: string;
    latency: string;
    throughput: string;
  };
  previewImage: string;
}

export interface ExperienceEntry {
  id: string;
  code: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  metricsBadge: string;
  tags: string[];
  previewCaption: string;
  accentColor: string;
}

export interface TrackHighlight {
  title: string;
  channel: string;
  language: string;
  format: "Short" | "Song";
  views: string;
  likes: string;
  url: string;
}

export interface SandboxItem {
  id: string;
  code: string;
  title: string;
  kind: "Audio & Localization" | "Leadership" | "Certification" | "Experiment" | "Visual";
  span: "wide" | "tall" | "square";
  subtitle: string;
  detail: string;
  metric?: string;
  href?: string;
  image?: string;
}

export const PROFILE = {
  name: "Lakshya Saxena",
  monogram: "LS // 01",
  roleLine: "Full-Stack Developer · AI Audio & Dubbing Engineer · Creative Technologist",
  location: "India · Open to UAE Relocation",
  email: "lakshya03saxena@gmail.com",
  phone: "+91-99714-25627",
  linkedin: "https://www.linkedin.com/in/lakshya-saxena-07a662384/",
  github: "https://github.com/saxena03lakshya-cmd",
  youtubeNanu: "https://youtube.com/@nanusonictones",
  youtubeVibes: "https://youtube.com/@vibestonesIndia",
  statement:
    "Computer Science Engineering student and working full-stack developer shipping offline AI systems, real-time 3D web experiences, D2C commerce infrastructure, and 27.35M+ views of localized generative audio.",
  education: {
    degree: "B.Tech — Computer Science Engineering",
    institution: "PWIOI, Medhavi Skills University",
    period: "2025 – 2029",
    cgpa: "8.0 / 10",
    coursework: [
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
    ],
    schooling: "Class XII — SG Public School (CBSE) · Class X — DAV Public School (CBSE)",
  },
  heroStats: [
    { label: "AI AUDIO VIEWS", value: "27.35M+" },
    { label: "PUBLISHED ASSETS", value: "2,959" },
    { label: "REGIONAL DIALECTS", value: "20+" },
    { label: "COMBINED SUBS", value: "38.3K+" },
  ],
  skillsMatrix: [
    {
      group: "01 // SYSTEMS & LANGUAGES",
      items: ["TypeScript", "Java", "Python", "C / C++", "SQL", "JavaScript", "Swift"],
    },
    {
      group: "02 // WEB & COMMERCE",
      items: ["Next.js (App Router)", "React", "Three.js / R3F", "Java Servlets & JDBC", "Apache Tomcat", "Shopify (Liquid)", "DNS & Migrations"],
    },
    {
      group: "03 // AI, VOICE & PRIVACY",
      items: ["Ollama & Local LLMs", "whisper.cpp", "Kokoro ONNX TTS", "Google Gemini API", "Suno AI Pipelines", "PII Redaction / FHIR"],
    },
    {
      group: "04 // AUDIO & GROWTH",
      items: ["AI Dubbing & Lip-Sync", "Dhol / Pepa Sound Design", "Mixing & Loudness", "YouTube SEO", "Multilingual Metadata"],
    },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "friday-voice-os",
    indexCode: "01 //",
    coordinates: "28.6139° N · LOCAL_MACOS_DAEMON",
    title: "FRIDAY — Offline Voice OS",
    subtitle: "Zero-cloud macOS voice assistant with Swift reactor HUD & local speech stack",
    category: ["AI & Systems"],
    year: "2026",
    status: "SHIPPED · LOCAL-FIRST",
    deviceType: "laptop",
    accentHue: [0.0, 0.27, 1.0],
    stack: ["Python", "whisper.cpp", "Ollama (Qwen 2.5 / Llama 3.2)", "Kokoro ONNX", "Swift (FridayHUD)", "macOS Quartz"],
    links: {
      repo: "https://github.com/saxena03lakshya-cmd/friday-voice-assistant",
      demoLabel: "Inspect Source on GitHub",
    },
    metrics: [
      { label: "CLOUD DEPENDENCY", value: "0%" },
      { label: "LOCAL MODELS", value: "3-STAGE" },
      { label: "HOTKEY DAEMON", value: "F5 / WAKE" },
    ],
    narrative: {
      context:
        "Modern voice assistants leak ambient audio and personal macOS intents to remote servers while adding network round-trip latency. FRIDAY was engineered to run wake-word detection, transcription, reasoning, and speech synthesis strictly on-device.",
      architecture:
        "Built a modular Python core (`jarvis/`) chaining `whisper.cpp` (`ggml-small.en-q5_1` / `tiny`), local `Ollama` tool routing (`qwen2.5-coder:7b` & `llama3.2:3b`), and `Kokoro v1.0` ONNX neural TTS. Paired with a native Swift on-screen reactor (`FridayHUD`) and `LaunchAgent` (`FridayKey`) for instant F5 interception and macOS AppleScript/Accessibility automation.",
      impact:
        "Executes WhatsApp/iMessage dispatch, Apple Music playback, alarms, news, and system commands fully offline via declarative `commands.toml` shortcuts and zero cloud API bills.",
    },
    cadSpec: {
      wireframeLabel: "AUDIO_PIPELINE_TOPOLOGY",
      nodes: "MIC -> WHISPER.CPP -> OLLAMA_ROUTER -> KOKORO_ONNX",
      latency: "< 680ms local turn",
      throughput: "100% air-gapped capable",
    },
    previewImage: "/images/portrait-horizon.jpg",
  },
  {
    id: "wardguard-privacy-firewall",
    indexCode: "02 //",
    coordinates: "12.9716° N · YUGAANTAR_DEVFORGE",
    title: "WardGuard — Clinical Privacy Firewall",
    subtitle: "Offline, CPU-only, LLM-free multilingual PII redaction engine for hospital dumps",
    category: ["AI & Systems", "Full-Stack"],
    year: "2026",
    status: "CONTRACT OK · HACKATHON RELEASE",
    deviceType: "terminal",
    accentHue: [0.0, 0.42, 1.0],
    stack: ["Python 3.10+", "FHIR R4 Bundles", "Verhoeff Checksum", "HMAC-SHA256", "k-Anonymity", "Hindi/Hinglish NLP"],
    links: {
      repo: "https://github.com/saxena03lakshya-cmd/Scaler_DevForge",
      demoLabel: "View Architecture Repo",
    },
    metrics: [
      { label: "HOMONYM MERGES", value: "0" },
      { label: "CLINICAL TELEMETRY", value: "100% KEPT" },
      { label: "NETWORK CALLS", value: "ZERO" },
    ],
    narrative: {
      context:
        "Multi-hospital Indian medical exports mix structured CSV/TSV/FHIR R4 records with messy English, Hindi, and Hinglish clinical notes—making cloud LLMs unsafe for HIPAA/DPDP compliance and brittle on regional identifiers.",
      architecture:
        "Co-engineered Team WardGuard's deterministic CPU-only pipeline: validates Aadhaar via Verhoeff checksums, redacts ABHA/UHID/PAN/phones across nested JSON, XML, CSV headers, and base64 payloads, and generates keyed `PSN-XXXXXX` pseudonyms with per-patient HMAC date shifting and targeted k-anonymity coarsening.",
      impact:
        "Passed the Yugaantar DevForge Track 3 ('Secret Wards') evaluation harness with CONTRACT OK status—preserving 100% of dosages (`1-0-1`), vitals, labs, and length-of-stay intervals while emitting SHA-256 audit manifests (`report.json`).",
    },
    cadSpec: {
      wireframeLabel: "ZERO_LEAK_SANITIZER_DAG",
      nodes: "INGEST -> VERHOEFF_SCAN -> HMAC_SHIFT -> AUDIT_JSON",
      latency: "CPU-bound deterministic",
      throughput: "Multi-format batch",
    },
    previewImage: "/images/portrait-beach.jpg",
  },
  {
    id: "nanu-vibes-audio-engine",
    indexCode: "03 //",
    coordinates: "26.1445° N · 20+_INDIC_DIALECTS",
    title: "Nanu & Vibes — AI Audio Localization Engine",
    subtitle: "Repeatable Suno AI dubbing, folk percussion mixing & data-timed distribution pipeline",
    category: ["AI & Systems", "Brand & UI/UX"],
    year: "2025 – 2026",
    status: "LIVE · 27.35M+ VIEWS",
    deviceType: "mobile",
    accentHue: [0.05, 0.3, 1.0],
    stack: ["Suno AI", "AI Vocal Dubbing", "Dhol & Pepa Sound Design", "YouTube SEO", "Multilingual Scripting"],
    links: {
      live: "https://youtube.com/@nanusonictones",
      demoLabel: "Visit @nanusonictones",
    },
    metrics: [
      { label: "TOTAL VIEWS", value: "27.35M+" },
      { label: "UPLOADS SHIPPED", value: "2,959" },
      { label: "UPLOADS > 100K", value: "49" },
    ],
    narrative: {
      context:
        "Generic AI music sounds synthetic and culturally detached. The challenge was building a repeatable creative-engineering workflow that makes generative vocals and regional rhythms feel genuinely native across India's linguistic diversity.",
      architecture:
        "Designed an end-to-end daily production pipeline (~6 uploads/day): trend & festival window modeling -> native-script lyric crafting -> multi-take Suno AI vocal/instrument prompting (dhol, pepa, folk percussion) -> loudness mastering -> native-script thumbnail & SEO packaging across 20+ dialects.",
      impact:
        "Scaled two self-built channels (`Nanu Sonic Tones` & `Vibes Tones India`) to 38,330+ subscribers and 27.35M+ views in ~16 months: top Short at 1.71M (Rajasthani), top long-form song at 996.8K (Assamese), 18.1M views from one cross-lingual Shorts format, and 3.57M during the Rongali Bihu 2026 window.",
    },
    cadSpec: {
      wireframeLabel: "MULTILINGUAL_DUB_PIPELINE",
      nodes: "FESTIVAL_DATA -> LYRICS -> SUNO_STEMS -> MASTER -> SEO",
      latency: "~6 assets / day cadence",
      throughput: "20+ Indic languages",
    },
    previewImage: "/images/portrait-stone.jpg",
  },
  {
    id: "ai-learning-companion",
    indexCode: "04 //",
    coordinates: "12.9716° N · SOCRATIC_ENGINE",
    title: "AI Learning Companion — Teach, Don't Tell",
    subtitle: "Deterministic Socratic Binary Search tutor with Gemini structured outputs & 3D array deck",
    category: ["Full-Stack", "AI & Systems"],
    year: "2026",
    status: "DEPLOYED · 5,000+ TESTS",
    deviceType: "laptop",
    accentHue: [0.0, 0.25, 0.98],
    stack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Google Gemini API", "Zod", "Vitest"],
    links: {
      live: "https://ai-learning-companion-lilac.vercel.app",
      repo: "https://github.com/saxena03lakshya-cmd/ai-learning-companion",
      demoLabel: "Launch Live Tutor",
    },
    metrics: [
      { label: "VITEST CASES", value: "5,000+" },
      { label: "TURN BUDGET", value: "3-STEP FSM" },
      { label: "API TIMEOUT GUARD", value: "12s" },
    ],
    narrative: {
      context:
        "Standard AI chatbots immediately spoil algorithmic problems instead of cultivating intuition. Learners needed a constrained Socratic guide that never leaks answers even under prompt-injection attacks.",
      architecture:
        "Built a serverless Next.js proxy (`/api/tutor`) wrapping `@google/genai` with strict Zod JSON schemas, XML-escaped `<learner_input>` sanitization, a deterministic state machine (`tutorEngine.ts`) capping runs at 3 turns and 2 progressive hints, and a labelled `[Fallback Mode]` deterministic evaluator.",
      impact:
        "Delivered a 4-view learning workspace (3D keycap array deck, step-by-step `low`/`mid`/`high` visualizer, interactive pseudocode trace, and session telemetry) verified across 5 Vitest suites totaling 5,000+ fuzz, state, and API cases.",
    },
    cadSpec: {
      wireframeLabel: "DETERMINISTIC_FSM_GUARD",
      nodes: "INPUT_SANITIZER -> FSM_BUDGET -> GEMINI_JSON -> FALLBACK",
      latency: "12s timeout guard",
      throughput: "5,000+ fuzz assertions",
    },
    previewImage: "/images/portrait-horizon.jpg",
  },
  {
    id: "skateboard-arena",
    indexCode: "05 //",
    coordinates: "00.0000° N · WEBGL_P2P_ARENA",
    title: "Skateboard Arena — 3D Multiplayer Park",
    subtitle: "Real-time Three.js browser skate park synchronized over WebRTC PeerJS",
    category: ["Full-Stack", "Brand & UI/UX"],
    year: "2025",
    status: "PLAYABLE · LIVE DEMO",
    deviceType: "laptop",
    accentHue: [0.0, 0.32, 1.0],
    stack: ["Three.js (0.174)", "PeerJS (WebRTC)", "JavaScript", "Vite", "3D Physics & Camera"],
    links: {
      live: "https://saxena03lakshya-cmd.github.io/Skateboard-Arena/",
      repo: "https://github.com/saxena03lakshya-cmd/Skateboard-Arena",
      demoLabel: "Play in Browser",
    },
    metrics: [
      { label: "MULTIPLAYER", value: "WEBRTC P2P" },
      { label: "RENDER TARGET", value: "60 FPS" },
      { label: "SERVER COST", value: "$0" },
    ],
    narrative: {
      context:
        "Browser-based 3D multiplayer games typically require heavy dedicated WebSocket game servers. Skateboard Arena explores instant-join peer-to-peer spatial gameplay directly in the browser.",
      architecture:
        "Engineered a Three.js 3D skate plaza (`pixel-plaza-skate`) with custom trick physics, responsive follow-cam interpolation, and PeerJS WebRTC data channels broadcasting skater transforms and states directly between peers.",
      impact:
        "Zero-install browser play hosted on GitHub Pages with serverless peer synchronization and smooth 60fps WebGL rendering.",
    },
    cadSpec: {
      wireframeLabel: "P2P_SPATIAL_MESH",
      nodes: "THREE_SCENE -> INPUT_PHYSICS -> PEERJS_MESH -> RENDER",
      latency: "Direct P2P WebRTC",
      throughput: "60Hz state broadcast",
    },
    previewImage: "/images/portrait-beach.jpg",
  },
  {
    id: "apex-commerce-systems",
    indexCode: "06 //",
    coordinates: "12.9716° N · BENGALURU_D2C",
    title: "APEX & Java Enterprise Systems",
    subtitle: "D2C Shopify/DNS architectures, Eclipse offline LLM plugin, FileGuard & Clinic Suite",
    category: ["Full-Stack", "Brand & UI/UX"],
    year: "2025 – 2026",
    status: "PRODUCTION · CERTIFIED",
    deviceType: "terminal",
    accentHue: [0.02, 0.28, 0.95],
    stack: ["Shopify Liquid", "DNS & Redirects", "Java Servlets & JDBC", "MySQL", "Apache Tomcat", "Eclipse Plugin API"],
    links: {
      repo: "https://github.com/saxena03lakshya-cmd",
      demoLabel: "Explore GitHub Profile",
    },
    metrics: [
      { label: "ROLE", value: "CORE TECH" },
      { label: "FILEGUARD FORMATS", value: "5 PARSERS" },
      { label: "RECOGNITION", value: "APEX AWARD" },
    ],
    narrative: {
      context:
        "Production commerce and enterprise tooling demand zero-downtime migrations, clean relational persistence, and pragmatic developer utilities that survive constrained environments.",
      architecture:
        "At APEX Fashion Lab, built and debugged client Shopify/Liquid storefronts, DNS & URL-redirect cutovers, and generative-AI asset pipelines. Independently shipped an offline local-LLM Eclipse IDE plugin, `FileGuard` (CSV/JSON/XML/PDF/DOCX severity scanner backed by SQL), and a multi-module `Clinic Management System` on Apache Tomcat & MySQL.",
      impact:
        "Awarded Certificate of Recognition at APEX Fashion Lab for bridging core engineering execution with direct client technical leadership.",
    },
    cadSpec: {
      wireframeLabel: "COMMERCE_&_SERVLET_CORE",
      nodes: "DNS_EDGE -> SHOPIFY_LIQUID / TOMCAT -> MYSQL_POOL",
      latency: "Zero-drop cutovers",
      throughput: "Multi-client production",
    },
    previewImage: "/images/portrait-stone.jpg",
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "apex-fashion-lab",
    code: "EXP // 01",
    role: "Technical Associate & Full Stack Developer",
    organization: "APEX Fashion Lab (Sheshagiri Industries Pvt Ltd)",
    period: "JUN 2026 – PRESENT",
    location: "Bengaluru · Hybrid / Remote",
    type: "CORE TECH TEAM · FULL-TIME",
    summary:
      "Core operating engineer bridging end-to-end Shopify & web infrastructure, production root-cause debugging, generative-AI brand pipelines, and client technical leadership.",
    highlights: [
      "Architect and maintain client websites and Shopify (Liquid) storefronts end-to-end, including domain, DNS, and zero-loss URL-redirect migrations.",
      "Trace and resolve full-stack and third-party integration faults via logs, error telemetry, and server configuration.",
      "Deploy generative-AI content pipelines for fashion & D2C brands while serving as primary technical point of contact.",
    ],
    metricsBadge: "Certificate of Recognition",
    tags: ["Shopify Liquid", "DNS & Migrations", "Full-Stack Debugging", "GenAI Pipelines"],
    previewCaption: "Core Tech Team · Development & Client Handling",
    accentColor: "#0044FF",
  },
  {
    id: "nanu-sonic-tones",
    code: "EXP // 02",
    role: "Founder, AI Music Producer & Sound Designer",
    organization: "Nanu Sonic Tones (YouTube)",
    period: "AUG 2025 – PRESENT",
    location: "Independent Media Lab",
    type: "FOUNDER · 33.4K SUBSCRIBERS",
    summary:
      "Built a multilingual AI music & localized Shorts studio from zero to 25.79M+ views across 2,169 uploads in 20+ Indian languages.",
    highlights: [
      "Engineered a repeatable Suno AI production pipeline (lyrics -> AI vocals -> dubbing/lip-sync -> mix & master -> native-script SEO) publishing ~6 assets/day.",
      "Scaled one Shorts format across 20+ dialects (Rajasthani 1.71M, Haryanvi 1.52M, Nagpuri 792K, Malayalam 787K, Telugu 728K) totaling 18.1M views.",
      "Directed data-timed Rongali Bihu 2026 campaign (3.57M views across channels) and Zubeen Garg tribute series (352 uploads, 1.68M views).",
    ],
    metricsBadge: "25.79M+ Views · 310 Songs · 1,859 Shorts",
    tags: ["Suno AI", "AI Dubbing", "20+ Languages", "Sound Design"],
    previewCaption: "Top Song: Tumi Diya Gamusa (996.8K) · Top Short: 1.71M",
    accentColor: "#0044FF",
  },
  {
    id: "vibes-tones-india",
    code: "EXP // 03",
    role: "Founder & AI Audio Producer",
    organization: "Vibes Tones India (YouTube)",
    period: "AUG 2025 – PRESENT",
    location: "Independent Media Lab",
    type: "FOUNDER · 4.93K SUBSCRIBERS",
    summary:
      "Created a dedicated devotional, bhakti, and North-East festival audio channel generating 1.56M+ views across 790 uploads.",
    highlights: [
      "Produced devotional bhajans, stotras (Kaal Bhairav Ashtakam), Navratri, Chhath, and Bihu tracks with authentic folk instrumentation.",
      "Four Assamese Bihu releases crossed 100K+ views each, led by 'Gamusa Uraai Monor Xur Gaai' (170K) and 'De Dheki De Dholor Baaje Re' (136K).",
      "Published 411 devotional uploads (457K views) plus a Kamakhya Ambubachi Mela guide Short reaching 75.7K views.",
    ],
    metricsBadge: "1.56M+ Views · 113 Songs · 677 Shorts",
    tags: ["Devotional Audio", "Folk Percussion", "YouTube SEO"],
    previewCaption: "4 Bihu Tracks > 100K Views · 411 Devotional Releases",
    accentColor: "#3B82F6",
  },
  {
    id: "zuzuvi-founders-office",
    code: "EXP // 04",
    role: "Intern — Founder's Office",
    organization: "ZUZUVI",
    period: "6 MONTHS",
    location: "Operations & Strategy",
    type: "INTERNSHIP",
    summary:
      "Operated alongside the founder on cross-functional execution, client management, and senior stakeholder communication.",
    highlights: [
      "Coordinated multi-department workflows across engineering, operations, and client delivery.",
      "Managed executive client communications and structured operational tracking.",
    ],
    metricsBadge: "Cross-Department Ops",
    tags: ["Founder's Office", "Client Operations", "Stakeholder Mgmt"],
    previewCaption: "Direct Founder Partnership · Multi-Team Workflows",
    accentColor: "#60A5FA",
  },
  {
    id: "google-student-ambassador",
    code: "EXP // 05",
    role: "Google Student Ambassador",
    organization: "PWIOI, Medhavi Skills University",
    period: "2025 – PRESENT",
    location: "Campus Leadership",
    type: "SELECTED VIA COMPETITIVE INTERVIEW",
    summary:
      "Representing Google developer ecosystems on campus—organizing technical sessions, peer workshops, and builder community initiatives.",
    highlights: [
      "Selected through a competitive interview process to spearhead campus developer engagement.",
      "Mentored peers on generative AI workflows, version control, and shipping full-stack prototypes.",
    ],
    metricsBadge: "Campus Tech Lead",
    tags: ["Community", "Workshops", "Developer Advocacy"],
    previewCaption: "Google Student Ambassador · Campus Tech Community",
    accentColor: "#0044FF",
  },
];

export const TOP_AUDIO_CATALOG: TrackHighlight[] = [
  {
    title: "Cute Baby Singing Rajasthani Song – Mummy Babu Geet",
    channel: "Nanu Sonic Tones",
    language: "Rajasthani",
    format: "Short",
    views: "1,713,440",
    likes: "12,643",
    url: "https://youtube.com/shorts/W9FDV0SSwrY",
  },
  {
    title: "Haryanvi Baby Singing Song 2026",
    channel: "Nanu Sonic Tones",
    language: "Haryanvi",
    format: "Short",
    views: "1,517,366",
    likes: "10,569",
    url: "https://youtube.com/shorts/DxZ6W20nyL0",
  },
  {
    title: "Tumi Diya Gamusa – Assamese Love Song, Bihu Special",
    channel: "Nanu Sonic Tones",
    language: "Assamese",
    format: "Song",
    views: "996,814",
    likes: "5,272",
    url: "https://youtu.be/2pj4Ho3ohtA",
  },
  {
    title: "O Zubeen O Zubeen – Rongali Bihu 2026",
    channel: "Nanu Sonic Tones",
    language: "Assamese / Hindi",
    format: "Song",
    views: "810,513",
    likes: "8,310",
    url: "https://youtu.be/ExkrAEpeas4",
  },
  {
    title: "Jharkhand Baby Song – Nagpuri Bebi Gaana",
    channel: "Nanu Sonic Tones",
    language: "Nagpuri",
    format: "Short",
    views: "792,372",
    likes: "4,649",
    url: "https://youtube.com/shorts/Lx35pf0talc",
  },
  {
    title: "Malayalam Kunju Pattu – Cute Baby Singing",
    channel: "Nanu Sonic Tones",
    language: "Malayalam",
    format: "Short",
    views: "787,382",
    likes: "3,666",
    url: "https://youtube.com/shorts/TsJxRkYu550",
  },
  {
    title: "New Telangana Telugu Baby Song 2026",
    channel: "Nanu Sonic Tones",
    language: "Telugu",
    format: "Short",
    views: "728,076",
    likes: "3,571",
    url: "https://youtube.com/shorts/GK_2SZrjr-M",
  },
  {
    title: "Gamusa Uraai Monor Xur Gaai – Rongali Bihu 2026",
    channel: "Vibes Tones India",
    language: "Assamese",
    format: "Song",
    views: "170,394",
    likes: "980",
    url: "https://youtu.be/L2TPpxMuFQQ",
  },
];

export const SANDBOX_ITEMS: SandboxItem[] = [
  {
    id: "sb-portrait-study",
    code: "SB // 01",
    title: "Field Study — Goa Laterite & Linen",
    kind: "Visual",
    span: "tall",
    subtitle: "Editorial Portrait · Natural Texture & Monochrome Contrast",
    detail: "Captured on location in Goa; paired with procedural ASCII luminance sampling in the Prologue canvas.",
    image: "/images/portrait-stone.jpg",
  },
  {
    id: "sb-gsa",
    code: "SB // 02",
    title: "Google Student Ambassador",
    kind: "Leadership",
    span: "wide",
    subtitle: "PWIOI, Medhavi Skills University · Competitive Selection",
    detail: "Leading campus builder cohorts, AI engineering showcases, and hands-on developer workshops.",
    metric: "CAMPUS LEAD",
  },
  {
    id: "sb-yugaantar",
    code: "SB // 03",
    title: "Yugaantar DevForge — WardGuard",
    kind: "Experiment",
    span: "square",
    subtitle: "Track 3 'Secret Wards' · Team WardGuard",
    detail: "Offline Hindi/Hinglish/English clinical PII firewall with Verhoeff Aadhaar validation and HMAC date shifting.",
    metric: "CONTRACT OK",
    href: "https://github.com/saxena03lakshya-cmd/Scaler_DevForge",
  },
  {
    id: "sb-certs",
    code: "SB // 04",
    title: "Certifications & Algorithmic Rigor",
    kind: "Certification",
    span: "square",
    subtitle: "APEX Recognition · Cyfrin Updraft · HackerRank",
    detail: "Certificate of Recognition (APEX Fashion Lab), Cyfrin Updraft Blockchain Fundamentals, and 100+ HackerRank problem-solving challenges.",
    metric: "100+ SOLVED",
  },
  {
    id: "sb-skate-lab",
    code: "SB // 05",
    title: "Pixel Plaza Skate — WebGL Lab",
    kind: "Experiment",
    span: "wide",
    subtitle: "Three.js + PeerJS Serverless Multiplayer",
    detail: "3D skate park running in-browser with custom trick geometry, kinetic camera damping, and direct WebRTC peer state sync.",
    metric: "60 FPS P2P",
    href: "https://saxena03lakshya-cmd.github.io/Skateboard-Arena/",
  },
];
