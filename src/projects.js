const base = import.meta.env.BASE_URL || "/";

/**
 * Central project data for both the Featured and Portfolio sections and the
 * case-study modal. This is the only file you need to edit to change a
 * project's content — every card and modal reads from here.
 *
 * Required: slug, title, desc, teaser, tags, image
 *   desc   = short summary, shown as the modal intro when `details` is absent
 *   teaser = problem hook shown on the card (clamped to 2 lines)
 *
 * Optional (each section is hidden when the field is absent):
 *   imageFull     = uncropped poster for the modal hero; cards keep `image`
 *   video         = modal hero video, defaults to the `image` poster
 *   details       = long description for the modal; falls back to `desc`
 *   meta          = [{ label, value }] spec grid (Role, Company, Platform, Stack)
 *   metaTail      = [{ label, value }] same spec grid, rendered after `sections`
 *   problem       = the problem / use case
 *   features      = array of feature strings, rendered as a list
 *   sections      = rich case-study blocks for full write-ups. Each entry:
 *                     { title, text?, itemsTitle?, items?, flow? }
 *                   - text       = paragraph
 *                   - itemsTitle = small label above the bullet list
 *                   - items      = bullet list
 *                   - flow       = ordered chain rendered as arrow chips
 *   contribution  = what you specifically built
 *   challenges    = what was hard
 *   results       = measurable outcome
 *   media         = extra images/videos, shown in the modal ONLY
 *   links         = [{ label, url }] external links
 *   contentFirst  = true moves the hero video and the tag chips to the END of
 *                   the modal, so the written case study reads first
 *
 * Media paths must use `base + "..."` so the GitHub Pages sub-path resolves.
 */
const projects = [
  
  /*
  {
    slug: "scratch-verify-entry",
    title: "SCRATCH VERIFY ENTRY",
    desc: "SCRATCH SHORT DESC",
    details: "SCRATCH LONG DETAILS TEXT that is deliberately much longer than the short card description so we can confirm the modal prefers details over desc when both are present.",
    problem: "SCRATCH PROBLEM",
    features: ["SCRATCH FEATURE ONE", "SCRATCH FEATURE TWO", "SCRATCH FEATURE THREE"],
    media: [
      { src: base + "images/homecare-vr.webp", alt: "scratch a", caption: "SCRATCH CAPTION" },
    ],
    links: [{ label: "SCRATCH LINK", url: "https://example.com" }],
    image: base + "images/homecare-vr.webp",
    tags: ["Scratch"],
  },
  */
  {
    slug: "homecare-safety-vr",
    title: "VR Home Caretaker Simulator",
    desc: "Training home-care professionals with VR and conversational AI.",
    teaser: "Care workers must spot hazards and handle hard talks — a classroom can't.",
    image: base + "images/homecare-vr.webp",
    video: base + "videos/HomeCare_Safety_VR_3.mp4",
    tags: ["Unity", "VR", "AI"],
    contentFirst: true,
    meta: [
      { label: "Company", value: "Codistan Ventures" },
      { label: "Platform", value: "Meta Quest" },
      { label: "Stack", value: "Unity, C#, Convai, XR Interaction, Meta Quest" },
      { label: "Type", value: "VR training app" },
    ],
    metaTail: [
      { label: "Role", value: "VR / Gameplay Programmer (C#, Unity)" },
    ],
    problem: "Home-care professionals need to learn two things before they work with elderly people: how to spot household dangers, and how to communicate with patience and empathy. Classroom training and scripted videos don't let them practice either in a realistic, low-risk setting.",
    sections: [
      {
        title: "The Solution",
        text: "A two-module VR training app on Meta Quest. Trainees practice in a simulated home with an AI-driven elderly character, and get feedback that responds to what they actually do and say.",
      },
      {
        title: "Module 1: Safety Training",
        text: "The trainee walks through a home and must find and remove objects that could harm an elderly person.",
        itemsTitle: "What I built (C#)",
        items: [
          "VR interaction and object validation",
          "Hazard detection and task tracking",
          "Training state and progression management",
          "Scoring and performance evaluation",
          "Event-driven feedback tied to user actions",
          "The bridge between Unity systems and AI NPC behavior",
        ],
      },
      {
        title: "Key challenge: making AI part of the training loop",
        text: "A Convai-powered NPC acts as the instructor. When a trainee removes a hazard, the C# logic validates the action, updates the score, and triggers feedback from the NPC. Instead of a generic \"Correct\", the NPC explains why that hazard mattered and how removing it prevents harm.",
        flow: ["VR Interaction", "C# Validation", "Score Update", "Convai NPC Feedback"],
      },
      {
        title: "Module 2: AI Conversational Training",
        text: "Trainees practice talking with an elderly NPC using free speech, with no dialogue menus. The NPC responds dynamically and reacts to tone. Speak harshly and it responds negatively, which teaches that how you say something matters as much as what you say.",
      },
      {
        title: "Architecture",
        flow: ["Unity VR", "C#", "Training & Scoring", "Convai", "AI NPC Behavior"],
        text: "Convai served two different workflows: system-triggered feedback in Safety Training, and open-ended, tone-aware dialogue in Conversational Training.",
      },
      {
        title: "Outcome",
        text: "A shipped, working training tool on Meta Quest that combines VR interaction, application logic, and conversational AI for a real client use case.",
      },
    ],
  },
  {
    slug: "multiplayer-helicopter-simulator",
    title: "Multiplayer Helicopter Simulator (UE5)",
    desc: "Server-authoritative multiplayer VR helicopter sim with pilot-to-co-pilot control handover.",
    teaser: "Two crew share one VR helicopter, but only one can fly it at a time.",
    image: base + "images/helicopter.webp",
    video: base + "videos/Helicopter_Simulator_3.mp4",
    tags: ["Unreal Engine", "VR", "Multiplayer"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unreal Engine 5" },
      { label: "Stack", value: "C++, Blueprints" },
      { label: "Networking", value: "Server-authoritative multiplayer" },
      { label: "Type", value: "Multiplayer VR sim" },
    ],
    problem: "A VR helicopter has two crew in the same aircraft, but only one headset can drive the flight controls at a time. Control has to hand over between pilot and co-pilot without the aircraft desyncing or the server losing track of who owns it.",
    sections: [
      {
        title: "The Solution",
        text: "A UE5 multiplayer VR helicopter simulator with realistic flight physics. Seat assignment, detachment, and control ownership are handled explicitly instead of being assumed, so both headsets agree on the state of the aircraft.",
      },
      {
        title: "My contribution",
        itemsTitle: "What I built (C++ / Blueprints)",
        items: [
          "Player seat assignment and detachment",
          "Ownership transfer from pilot to co-pilot",
          "Server-authoritative flight controls",
        ],
      },
      {
        title: "Control flow",
        flow: ["Seat Assignment", "Pilot Controls", "Ownership Transfer", "Co-Pilot Controls"],
        text: "The server decides who sits where and who owns the controls, which is what keeps a two-player crew in the same aircraft coherent.",
      },
    ],
  },
  {
    slug: "immersive-mecanno-vr",
    title: "Immersive Mecanno VR (FYP)",
    desc: "Mobile + VR app for assembling and disassembling LEGO/Mecanno models with snapping mechanics.",
    teaser: "A model kit needs physical parts and a manual; every rebuild starts over.",
    image: base + "images/mecano-vr.webp",
    video: base + "videos/Immersive_Mecanno_VR_2.mp4",
    tags: ["Unity", "VR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, XR Interaction" },
      { label: "Type", value: "Final Year Project" },
    ],
    problem: "Building a model kit means having the pieces, a flat surface and a manual on hand — and every rebuild starts from scratch. This project moves the same activity into VR, so a Mecanno model can be assembled, taken apart and rebuilt without any physical parts.",
    sections: [
      {
        title: "The Solution",
        text: "A mobile and VR app for assembling and disassembling LEGO/Mecanno models. Parts snap into place as they get close, so building feels physical without a physical kit.",
      },
      {
        title: "What I built",
        itemsTitle: "System components",
        items: [
          "Assembly and disassembly of Mecanno models",
          "Snapping mechanics for part placement",
          "Dual mobile and VR builds",
        ],
      },
      {
        title: "Interaction flow",
        flow: ["Select Model", "Pick Part", "Snap", "Assemble", "Disassemble"],
        text: "Snapping is what sells the illusion — a part that locks into place on approach reads as physical, and lets the same model be rebuilt as many times as the user wants.",
      },
      {
        title: "Outcome",
        text: "Delivered as a final-year project, covering both mobile and VR builds of the same experience.",
      },
    ],
  },
  {
    slug: "virtual-hajj-tour",
    title: "Virtual Hajj VR Tour",
    desc: "Multilingual Unreal Engine VR experience.",
    teaser: "A Hajj tour must work across languages and for visitors who can't travel.",
    image: base + "images/virtual-hajj-tour.webp",
    imageFull: base + "images/full/virtual-hajj-tour.webp",
    tags: ["Unreal Engine", "VR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unreal Engine" },
      { label: "Platform", value: "VR" },
      { label: "Type", value: "Experience" },
    ],
    problem: "A tour of the Hajj has to work for visitors who speak different languages and may never make the journey in person. The experience has to carry its content across languages while still holding up as a VR tour.",
    sections: [
      {
        title: "The Solution",
        text: "A multilingual VR experience built in Unreal Engine that walks users through the Hajj.",
      },
      {
        title: "How it works",
        flow: ["Select Language", "Enter Tour", "Navigate", "Observe"],
        text: "Language selection comes first, so the same tour reads natively for each audience instead of falling back on subtitles.",
      },
    ],
  },
  {
    slug: "endless-runner-ue5",
    title: "Endless Runner Game (Unreal Engine 5)",
    desc: "UE5 endless runner with dynamic obstacle generation and power-ups.",
    teaser: "A hand-built runner level is fun once, then stale by the fifth run.",
    image: base + "images/runner-game.webp",
    video: base + "videos/EndlessRunnerGame_2.mp4",
    tags: ["Unreal Engine", "Games"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unreal Engine 5" },
      { label: "Stack", value: "C++, Blueprints" },
      { label: "Type", value: "Game demo" },
    ],
    problem: "A hand-built runner level is fun once and stale on the fifth run. To keep replay value without shipping endless new levels, the obstacles themselves have to be generated as the player moves.",
    sections: [
      {
        title: "The Solution",
        text: "A UE5 endless runner that generates obstacles dynamically and hands the player power-ups along the way, so no two runs are the same.",
      },
      {
        title: "What I built",
        itemsTitle: "Game systems",
        items: [
          "Dynamic obstacle generation",
          "Power-up system",
          "Endless run progression",
        ],
      },
      {
        title: "Run flow",
        flow: ["Start Run", "Generate Obstacles", "Dodge", "Power-up", "Repeat"],
        text: "Obstacles spawn ahead of the player rather than being placed by hand, which is what makes the level endless.",
      },
      {
        title: "Outcome",
        text: "A playable demo — recorded gameplay is shown in the media below.",
      },
    ],
  },
  {
    slug: "ar-media-platform",
    title: "AR Media Platform",
    desc: "Upload AR image targets at runtime and choose what plays on them — cloud recognition with OpenCV validation.",
    teaser: "AR image targets are fixed at build time — adding one means a new build.",
    image: base + "images/ar-media-platform.webp",
    imageFull: base + "images/full/ar-media-platform.webp",
    tags: ["Unity", "AR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, OpenCV, cloud recognition" },
      { label: "Type", value: "AR platform" },
    ],
    problem: "Image targets in an AR app are usually fixed when the build is compiled, so adding one means shipping an update. This platform moves target creation to runtime: users upload a target while the app is running and decide what it renders.",
    sections: [
      {
        title: "The Solution",
        text: "A dynamic image target recognition platform with cloud-backed recognition. An uploaded target is validated locally, then recognised in the camera feed and bound to the content the user chose.",
      },
      {
        title: "How a target gets added",
        flow: ["Runtime Upload", "OpenCV Validation", "Cloud Recognition", "Content Rendered"],
        text: "The user picks what the target renders once it is recognised — content rendering currently supports video.",
      },
    ],
  },
  {
    slug: "ar-measurement-app",
    title: "AR Measurement App",
    desc: "AR app that uses plane detection and spatial mapping to measure real-world objects and distances with high accuracy.",
    teaser: "A tape needs you to reach the object; guessing the distance is unreliable.",
    image: base + "images/ar-measurement-app.webp",
    imageFull: base + "images/full/ar-measurement-app.webp",
    tags: ["Unity", "AR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, plane detection, spatial mapping" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Measuring something with a tape means reaching it physically, and eyeballing a distance is unreliable. The camera can do the measuring instead — if it first understands where surfaces are.",
    sections: [
      {
        title: "The Solution",
        text: "An AR app that uses plane detection and spatial mapping to measure real-world objects and distances.",
      },
      {
        title: "What I built",
        itemsTitle: "Capabilities",
        items: [
          "Plane detection for surfaces",
          "Spatial mapping of real-world geometry",
          "Point-to-point distance measurement",
        ],
      },
      {
        title: "Measurement flow",
        flow: ["Detect Plane", "Place Points", "Measure Distance"],
        text: "The app has to recognise a surface before it can measure against it — plane detection is what anchors the measurement to the real room.",
      },
    ],
  },
  {
    slug: "ar-portfolio-contact-card",
    title: "AR Portfolio Contact Card",
    desc: "Scannable AR contact card overlaying 3D portfolio content for interactive networking.",
    teaser: "A printed card gets thrown away; it shows a name, not the work.",
    image: base + "images/ar-contact-card.webp",
    imageFull: base + "images/full/ar-contact-card.webp",
    tags: ["Unity", "AR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, AR image recognition" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "A printed business card gets pocketed, forgotten or thrown away — it carries a name and a number, not a portfolio. Networking would work better if the card itself showed what you do.",
    sections: [
      {
        title: "The Solution",
        text: "A scannable AR contact card that overlays 3D portfolio content when you point a camera at it — the card becomes an interactive portfolio rather than a piece of paper.",
      },
      {
        title: "What I built",
        itemsTitle: "Components",
        items: [
          "AR image target for the printed card",
          "3D portfolio content overlay",
          "Scan-to-content interaction",
        ],
      },
      {
        title: "Interaction flow",
        flow: ["Scan Card", "Recognise Target", "Show 3D Portfolio"],
        text: "Recognition is instant from the printed card alone — no app install is needed beyond the AR client being used.",
      },
    ],
  },
  {
    slug: "ar-weather-app",
    title: "AR Weather App",
    desc: "Fetches weather via API and displays it in an interactive AR interface with 3D weather models.",
    teaser: "Forecasts are numbers on a flat screen; weather reads better at room scale.",
    image: base + "images/ar-weather.webp",
    imageFull: base + "images/full/ar-weather.webp",
    tags: ["Unity", "AR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, weather API, AR" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "A forecast app shows numbers and icons on a flat screen. Weather is easier to read when it appears in front of you at the scale of the room you're standing in.",
    sections: [
      {
        title: "The Solution",
        text: "An AR weather app that fetches live data through an API and displays it in an interactive AR interface with 3D weather models.",
      },
      {
        title: "What I built",
        itemsTitle: "Components",
        items: [
          "Weather API integration",
          "Interactive AR interface",
          "3D weather models",
        ],
      },
      {
        title: "Data flow",
        flow: ["Fetch API", "Parse Data", "Render in AR"],
        text: "The 3D models are driven by live API data, so the scene in front of the user reflects the current forecast rather than static art.",
      },
    ],
  },
  {
    slug: "webar-object-placement",
    title: "Web AR Object Placement",
    desc: "WebAR-based system for interactive 3D model placement using plane detection with WebXR.",
    teaser: "Installing an app to place a 3D model is a wall most people never climb.",
    image: base + "images/webar-object-placement.webp",
    imageFull: base + "images/full/webar-object-placement.webp",
    tags: ["AR"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "WebAR" },
      { label: "Stack", value: "WebXR, plane detection" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Installing an app just to place a 3D model in your room is a wall most people never climb. The same interaction works in a browser, behind a link, with nothing to download.",
    sections: [
      {
        title: "The Solution",
        text: "A WebAR-based system for interactive 3D model placement using plane detection with WebXR — the whole experience runs in the browser.",
      },
      {
        title: "What I built",
        itemsTitle: "Capabilities",
        items: [
          "WebXR integration",
          "Plane detection in the browser",
          "Interactive 3D model placement",
        ],
      },
      {
        title: "Placement flow",
        flow: ["Open URL", "Detect Plane", "Place Model"],
        text: "Plane detection does the heavy lifting here too, but inside a browser session — which is what removes the install step entirely.",
      },
      {
        title: "Outcome",
        text: "No install required — the experience opens from a link on any WebXR-capable device.",
      },
    ],
  },
  {
    slug: "robosync-robot-telemetry",
    title: "RoboSync — Robot Control & Telemetry",
    desc: "Unity PC app controlling Arduino robots with live battle telemetry, Mirror multiplayer, and Firebase sync.",
    teaser: "Robots and the app driving them must share commands and telemetry live.",
    image: base + "images/robot-simulation.webp",
    imageFull: base + "images/full/robot-simulation.webp",
    tags: ["Unity", "Multiplayer", "Simulation"],
    contentFirst: true,
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, Mirror, Firebase Realtime Database" },
      { label: "Hardware", value: "Arduino robots" },
      { label: "Type", value: "Robot control app" },
    ],
    problem: "Physical robots and the desktop application that drives them are separate systems. Control commands and live battle telemetry have to cross between hardware and software in real time, and local multiplayer needs both sides in sync.",
    sections: [
      {
        title: "The Solution",
        text: "A Unity-based PC application that controls Arduino robots and keeps live battle telemetry synchronised through Firebase Realtime Database, with local multiplayer over Mirror Networking.",
      },
      {
        title: "What I built",
        itemsTitle: "System components",
        items: [
          "Unity-based PC application for robot control",
          "Live battle telemetry synchronisation",
          "Local multiplayer through Mirror Networking",
          "Firebase Realtime Database link between the physical robots and the application",
        ],
      },
      {
        title: "Data flow",
        flow: ["Unity PC App", "Firebase Realtime DB", "Arduino Robot", "Live Telemetry"],
        text: "Firebase carries messages in both directions, so the application and the physical robots stay on the same state.",
      },
    ],
  },
  {
    slug: "color-connect-line-puzzle",
    title: "Color Connect – Line Puzzle",
    desc: "Android puzzle game, 10k+ downloads, with load times cut by 20% through Unity Ads and Firebase Analytics.",
    teaser: "A live game with 10k+ downloads had to start faster and fund itself.",
    image: base + "images/color-connect.webp",
    imageFull: base + "images/full/color-connect.webp",
    tags: ["Unity", "Mobile", "Games"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.XRDigital.DotConnect" },
    ],
    contentFirst: true,
    meta: [
      { label: "Platform", value: "Android" },
      { label: "Engine", value: "Unity" },
      { label: "Store", value: "Google Play" },
      { label: "Type", value: "Live mobile game" },
    ],
    problem: "A live Android puzzle game with 10k+ downloads. Once it shipped, the priorities moved to startup time and monetisation — the game needed to start fast and fund itself through ads and analytics.",
    sections: [
      {
        title: "The Solution",
        text: "Optimised startup performance and integrated monetisation and analytics so the game could keep running on Google Play.",
      },
      {
        title: "What I changed",
        itemsTitle: "Focus areas",
        items: ["Load-time optimisation", "Unity Ads integration", "Firebase Analytics"],
      },
      {
        title: "Outcome",
        text: "10k+ downloads on Google Play, with load times optimized by 20% using Unity Ads and Firebase Analytics.",
      },
    ],
  },
  {
    slug: "ricochet-monster",
    title: "Ricochet Monster Mobile Game",
    desc: "Live mobile game on Android/iOS — ad monetisation and analytics maintained post-release.",
    teaser: "After launch, a live game needs ads and analytics kept healthy.",
    image: base + "images/ricochet-monster.webp",
    imageFull: base + "images/full/ricochet-monster.webp",
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DefaultCompany.Monster2" },
    ],
    tags: ["Unity", "Mobile", "Games"],
    contentFirst: true,
    meta: [
      { label: "Platform", value: "Android / iOS" },
      { label: "Engine", value: "Unity" },
      { label: "Type", value: "Live app" },
    ],
    problem: "Shipping a game is not the end of the work. Once Ricochet Monster was live, it needed monetisation kept healthy and player behaviour actually measured — otherwise updates are guesses.",
    sections: [
      {
        title: "The Solution",
        text: "Post-release maintenance on a shipped mobile game: ad integration, analytics, and ongoing store upkeep across Android and iOS.",
      },
      {
        title: "What I maintained",
        itemsTitle: "Live-ops stack",
        items: [
          "Unity Ads and AdMob integration",
          "Firebase Analytics tracking",
          "Ongoing Android and iOS maintenance",
        ],
      },
      {
        title: "Outcome",
        text: "Live on Google Play — ad revenue and analytics wired into a shipped title.",
      },
    ],
  },
  {
    slug: "mob-rushers",
    title: "Mob Rushers Mobile Game",
    desc: "Live runner-style mobile game on Android/iOS — ad monetisation and analytics maintained post-release.",
    teaser: "A live runner lives on retention, so ads and analytics must keep working.",
    image: base + "images/mob-rushers.webp",
    imageFull: base + "images/full/mob-rushers.webp",
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DefaultCompany.RunnerClash" },
    ],
    tags: ["Unity", "Mobile", "Games"],
    contentFirst: true,
    meta: [
      { label: "Platform", value: "Android / iOS" },
      { label: "Engine", value: "Unity" },
      { label: "Type", value: "Live app" },
    ],
    problem: "A live runner lives or dies on retention and revenue. Mob Rushers needed its ads and analytics working properly after release so every update could be judged on real player data.",
    sections: [
      {
        title: "The Solution",
        text: "Post-release maintenance on a shipped mobile game: ad integration, analytics, and ongoing store upkeep across Android and iOS.",
      },
      {
        title: "What I maintained",
        itemsTitle: "Live-ops stack",
        items: [
          "Unity Ads and AdMob integration",
          "Firebase Analytics tracking",
          "Ongoing Android and iOS maintenance",
        ],
      },
      {
        title: "Outcome",
        text: "Live on Google Play — monetisation and analytics running on a shipped title.",
      },
    ],
  },
];

const featured = [
  {
    slug: "homecare-safety-vr",
    title: "VR Home Caretaker Simulator",
    desc: "Training home-care professionals with VR and conversational AI.",
    image: base + "images/homecare-vr.webp",
    video: base + "videos/HomeCare_Safety_VR_3.mp4",
    tags: ["Unity", "VR", "AI"],
  },
  {
    slug: "robosync-robot-telemetry",
    title: "RoboSync — Robot Control & Telemetry",
    desc: "Unity PC app controlling Arduino robots with live battle telemetry, Mirror multiplayer, and Firebase sync.",
    image: base + "images/robot-simulation.webp",
    tags: ["Unity", "Multiplayer", "Simulation"],
  },
  {
    slug: "ar-media-platform",
    title: "AR Media Platform",
    desc: "Upload AR image targets at runtime and choose what plays on them — cloud recognition with OpenCV validation.",
    image: base + "images/ar-media-platform.webp",
    tags: ["Unity", "AR"],
  },
];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const isValidSlug = (slug) =>
  typeof slug === "string" && SLUG_PATTERN.test(slug);

/** First definition wins, so a repeated slug cannot shadow another project. */
const bySlug = new Map();
for (const project of projects) {
  if (!bySlug.has(project.slug)) bySlug.set(project.slug, project);
}

/** Unique, original grid order — drives previous/next navigation. */
export const projectList = [...bySlug.values()];

export const featuredProjects = featured;

export const getProject = (slug) => bySlug.get(slug) ?? null;
