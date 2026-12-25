const base = import.meta.env.BASE_URL || "/";

/**
 * Central project data for both the Featured and Portfolio sections and the
 * case-study modal. This is the only file you need to edit to change a
 * project's content — every card and modal reads from here.
 *
 * Required: slug, title, category, desc, tags, image
 *   category = short label shown on the card badge and modal header
 *   desc     = short description shown on the card (3-line clamp) and modal intro
 *
 * Optional (each section is hidden when the field is absent):
 *   imageFull     = uncropped poster for the modal hero; cards keep `image`
 *   video         = modal hero video, defaults to the `image` poster
 *   details       = long description for the modal; falls back to `desc`
 *   meta          = [{ label, value }] spec grid (Role, Company, Platform, Stack)
 *   metaTail      = [{ label, value }] same spec grid, rendered after `sections`
 *   problem       = the problem for a client or production project
 *   objective     = the objective for an experiment or independent prototype
 *   sections      = rich case-study blocks for full write-ups. Each entry:
 *                     { title, text?, itemsTitle?, items?, flow?, flows?, diagrams? }
 *                   - text       = paragraph
 *                   - itemsTitle = small label above the bullet list
 *                   - items      = bullet list
 *                   - flow       = ordered chain rendered as arrow chips
 *                   - flows      = [{ label?, steps }] several chains in one block
 *   media         = extra images/videos, shown in the modal ONLY
 *   links         = [{ label, url }] external links
 *
 * Media paths must use `base + "..."` so the GitHub Pages sub-path resolves.
 */
const projects = [
  {
    slug: "homecare-safety-vr",
    title: "VR Home Caretaker Simulator",
    category: "VR Training & Conversational AI",
    desc: "An immersive VR training application combining household hazard identification, interactive assessments and conversational AI to simulate home-care scenarios.",
    image: base + "images/homecare-vr.webp",
    video: base + "videos/HomeCare_Safety_VR_3.mp4",
    tags: ["Unity", "VR", "AI"],
    meta: [
      { label: "Company", value: "Codistan Ventures" },
      { label: "Platform", value: "Meta Quest" },
      { label: "Stack", value: "Unity, C#, Convai, XR Interaction, Meta Quest" },
      { label: "Type", value: "VR training app" },
    ],
    metaTail: [
      { label: "Role", value: "VR / Gameplay Programmer (C#, Unity)" },
    ],
    problem: "Home-care professionals need practical experience identifying household hazards and communicating effectively with elderly individuals. Conventional training provides limited opportunities to practice these situations interactively.",
    sections: [
      {
        title: "Solution",
        text: "A Meta Quest VR training application featuring two modules: household safety training and AI-powered conversational training. Trainees interact with a simulated home environment and receive contextual feedback from AI-driven characters.",
      },
      {
        title: "Outcome",
        text: "Delivered a functional VR training application combining immersive interaction, performance evaluation and conversational AI for a real-world client use case.",
      },
      {
        title: "My Contributions",
        items: [
          "Developed VR interaction and object validation systems.",
          "Implemented hazard detection and task progression.",
          "Developed scoring and performance evaluation logic.",
          "Integrated Convai-powered NPCs.",
          "Connected training events with contextual AI feedback.",
          "Implemented free-form conversational interactions.",
        ],
      },
      {
        title: "Technical Architecture",
        flows: [
          {
            label: "Training path",
            steps: ["Meta Quest VR", "Unity Interaction System", "C# Training Logic", "Scoring and Validation", "Convai AI Feedback", "Virtual Character"],
          },
          {
            label: "Conversation path",
            steps: ["Meta Quest Speech Interaction", "Convai", "Virtual Character"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, Convai, XR Interaction, Meta Quest.",
      },
    ],
  },
  {
    slug: "multiplayer-helicopter-simulator",
    title: "Multiplayer Helicopter Simulator (UE5)",
    category: "Multiplayer VR Simulation",
    desc: "A networked Unreal Engine 5 VR helicopter simulator featuring synchronized interactions, seat management and server-authoritative pilot control handover.",
    image: base + "images/helicopter.webp",
    video: base + "videos/Helicopter_Simulator_3.mp4",
    tags: ["Unreal Engine", "VR", "Multiplayer"],
    meta: [
      { label: "Engine", value: "Unreal Engine 5" },
      { label: "Stack", value: "C++, Blueprints" },
      { label: "Networking", value: "Server-authoritative multiplayer" },
      { label: "Type", value: "Multiplayer VR sim" },
    ],
    problem: "Multiplayer vehicle simulations require synchronized aircraft state, player positions and control ownership. Without centralized authority, multiple players attempting to control the same aircraft can cause conflicting inputs and inconsistent simulation states.",
    sections: [
      {
        title: "Solution",
        text: "A server-authoritative VR helicopter system that manages player seats, aircraft control permissions and ownership transfer between pilot and co-pilot.",
      },
      {
        title: "Outcome",
        text: "Implemented a multiplayer helicopter simulation with synchronized crew interactions and coordinated transfer of flight control.",
      },
      {
        title: "My Contributions",
        items: [
          "Player seat assignment and detachment.",
          "Pilot and co-pilot control switching.",
          "Server-authoritative flight control management.",
          "Multiplayer state synchronization.",
          "Ownership and control handover logic.",
        ],
      },
      {
        title: "Technical Architecture",
        flow: ["Pilot and Co-Pilot Clients", "Authoritative Server", "Seat and Ownership Manager", "Helicopter Control System", "Replicated Aircraft State", "Both Clients"],
      },
      {
        title: "Technology Stack",
        text: "Unreal Engine 5, C++, Blueprints, Multiplayer Replication, VR.",
      },
    ],
  },
  {
    slug: "immersive-mecanno-vr",
    title: "Immersive Meccano VR (FYP)",
    category: "Educational VR & Interactive Assembly",
    desc: "An interactive educational application for assembling and disassembling virtual mechanical models through mobile and VR experiences.",
    image: base + "images/mecano-vr.webp",
    video: base + "videos/Immersive_Mecanno_VR_2.mp4",
    tags: ["Unity", "VR"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, XR Interaction" },
      { label: "Type", value: "Final Year Project" },
    ],
    problem: "Physical construction kits require individual components, assembly instructions and a dedicated workspace. A virtual environment provides an alternative way to explore and repeatedly assemble mechanical models.",
    sections: [
      {
        title: "Solution",
        text: "An immersive assembly application that enables users to manipulate virtual components and construct mechanical models using proximity-based snapping interactions.",
      },
      {
        title: "Outcome",
        text: "Delivered a final-year university project supporting interactive model assembly and disassembly across mobile and VR platforms.",
      },
      {
        title: "My Contributions",
        items: [
          "Interactive component manipulation.",
          "Proximity-based snapping mechanics.",
          "Assembly and disassembly systems.",
          "Mobile and VR interaction implementation.",
          "Mechanical model interaction workflows.",
        ],
      },
      {
        title: "Interaction Flow",
        flow: ["Model Selection", "Component Interaction", "Snap Detection", "Model Assembly / Disassembly"],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, XR Interaction, Mobile, VR.",
      },
    ],
  },
  {
    slug: "virtual-hajj-tour",
    title: "Virtual Hajj VR Tour",
    category: "Immersive VR Experience",
    desc: "A multilingual Unreal Engine VR walkthrough exploring Hajj environments through immersive virtual navigation.",
    image: base + "images/virtual-hajj-tour.webp",
    imageFull: base + "images/full/virtual-hajj-tour.webp",
    tags: ["Unreal Engine", "VR"],
    meta: [
      { label: "Engine", value: "Unreal Engine" },
      { label: "Platform", value: "VR" },
      { label: "Type", value: "Experience" },
    ],
    problem: "People interested in learning about Hajj may face geographical, physical or language barriers when accessing the relevant environments and educational information.",
    sections: [
      {
        title: "Solution",
        text: "A virtual reality walkthrough providing an immersive representation of Hajj environments, with language selection and virtual navigation.",
      },
      {
        title: "Outcome",
        text: "Developed as an immersive virtual experience supporting exploration of pilgrimage environments in multiple languages.",
      },
      {
        title: "Technical Features",
        items: [
          "Immersive 3D environments.",
          "VR navigation.",
          "Multilingual experience.",
          "Language selection.",
        ],
      },
      {
        title: "Experience Flow",
        flow: ["Language Selection", "Enter VR Environment", "Explore Locations", "Guided Experience"],
      },
      {
        title: "Technology Stack",
        text: "Unreal Engine, VR.",
      },
    ],
  },
  {
    slug: "endless-runner-ue5",
    title: "Endless Runner Game (Unreal Engine 5)",
    category: "Game Development",
    desc: "An Unreal Engine 5 endless-runner game featuring dynamic obstacle generation, power-up mechanics and continuous gameplay progression.",
    image: base + "images/runner-game.webp",
    video: base + "videos/EndlessRunnerGame_2.mp4",
    tags: ["Unreal Engine", "Games"],
    meta: [
      { label: "Engine", value: "Unreal Engine 5" },
      { label: "Stack", value: "C++, Blueprints" },
      { label: "Type", value: "Game demo" },
    ],
    problem: "Manually designed runner levels offer limited variation and require additional level-development effort to expand gameplay.",
    sections: [
      {
        title: "Solution",
        text: "An endless-runner prototype that dynamically generates obstacles as gameplay progresses, combined with player-controlled interactions and power-up systems.",
      },
      {
        title: "Outcome",
        text: "Delivered a playable Unreal Engine 5 game prototype demonstrating dynamic gameplay generation and continuous progression.",
      },
      {
        title: "My Contributions",
        items: [
          "Dynamic obstacle generation.",
          "Power-up implementation.",
          "Endless gameplay progression.",
          "Gameplay interaction systems.",
        ],
      },
      {
        title: "Gameplay Flow",
        flow: ["Start Run", "Dynamic Obstacle Generation", "Player Interaction / Power-ups", "Continue Run"],
      },
      {
        title: "Technology Stack",
        text: "Unreal Engine 5, C++, Blueprints.",
      },
    ],
  },
  {
    slug: "ar-media-platform",
    title: "AR Media Platform",
    category: "Dynamic AR Content Platform",
    desc: "A dynamic AR content platform enabling users to upload image targets, associate digital media and render augmented content without rebuilding the application.",
    image: base + "images/ar-media-platform.webp",
    imageFull: base + "images/full/ar-media-platform.webp",
    tags: ["Unity", "AR"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, OpenCV, cloud recognition" },
      { label: "Type", value: "AR platform" },
    ],
    problem: "Traditional image-target AR applications often rely on predefined image databases. Adding new targets and associated content can require changes to the application or its target database.",
    sections: [
      {
        title: "Solution",
        text: "A runtime AR content platform that allows image targets to be uploaded, validated, recognized and associated with user-selected video content.",
      },
      {
        title: "Outcome",
        text: "Implemented a dynamic AR recognition and content-rendering workflow that enables new target-based experiences without rebuilding the application for each target.",
      },
      {
        title: "Technical Contributions",
        items: [
          "Runtime image target registration.",
          "OpenCV-based image validation.",
          "Cloud-backed target recognition.",
          "Dynamic media association.",
          "AR video rendering.",
        ],
      },
      {
        title: "Technical Architecture",
        flows: [
          {
            label: "Target upload",
            steps: ["Image Target Upload", "OpenCV Validation", "Cloud Recognition / Target Registration"],
          },
          {
            label: "Recognition",
            steps: ["Mobile Camera", "Target Recognition", "AR Video Rendering"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, OpenCV, Cloud Recognition, AR.",
      },
    ],
  },
  {
    slug: "ar-measurement-app",
    title: "AR Measurement App",
    category: "Spatial AR Utility",
    desc: "A mobile augmented reality application enabling point-to-point measurement using real-world surface detection and spatial tracking.",
    image: base + "images/ar-measurement-app.webp",
    imageFull: base + "images/full/ar-measurement-app.webp",
    tags: ["Unity", "AR"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, plane detection, spatial mapping" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Conventional measuring tools require physical access to measurement points. Mobile AR provides an alternative approach for estimating dimensions and distances using spatially tracked reference points.",
    sections: [
      {
        title: "Solution",
        text: "An AR measurement application that detects real-world surfaces, enables users to select measurement points and calculates distances within the augmented environment.",
      },
      {
        title: "Outcome",
        text: "Developed a functional AR measurement prototype demonstrating surface detection and point-to-point distance estimation.",
      },
      {
        title: "My Contributions",
        items: [
          "Real-world plane detection.",
          "Spatial tracking.",
          "Interactive point placement.",
          "Distance calculation.",
        ],
      },
      {
        title: "Interaction Flow",
        flow: ["Camera Tracking", "Plane Detection", "Point Selection", "Distance Calculation", "AR Measurement"],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, AR, Spatial Tracking.",
      },
    ],
  },
  {
    slug: "ar-portfolio-contact-card",
    title: "AR Portfolio Contact Card",
    category: "Interactive AR Marketing",
    desc: "An augmented reality contact card that transforms printed material into an interactive digital portfolio through image recognition and 3D content overlays.",
    image: base + "images/ar-contact-card.webp",
    imageFull: base + "images/full/ar-contact-card.webp",
    tags: ["Unity", "AR"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, AR image recognition" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Traditional printed business cards provide limited information and cannot directly demonstrate interactive digital work.",
    sections: [
      {
        title: "Solution",
        text: "An image-target AR experience that recognizes a printed contact card and overlays digital portfolio content in the camera view.",
      },
      {
        title: "Outcome",
        text: "Developed an interactive portfolio presentation prototype that connects physical promotional material with augmented digital content.",
      },
      {
        title: "My Contributions",
        items: [
          "Image target recognition.",
          "3D content integration.",
          "Target-based content activation.",
          "Scan-to-content interaction.",
        ],
      },
      {
        title: "Interaction Flow",
        flow: ["Printed Contact Card", "Camera Scan", "Target Recognition", "3D Portfolio Overlay"],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, AR Image Tracking.",
      },
    ],
  },
  {
    slug: "ar-weather-app",
    title: "AR Weather App",
    category: "AR & API Integration",
    desc: "An interactive augmented reality weather application integrating live weather API data with 3D environmental visualizations.",
    image: base + "images/ar-weather.webp",
    imageFull: base + "images/full/ar-weather.webp",
    tags: ["Unity", "AR"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, weather API, AR" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Conventional weather applications primarily present information through text, numerical values and static icons. This project explores an alternative spatial interface for presenting weather information.",
    sections: [
      {
        title: "Solution",
        text: "A mobile AR application that retrieves weather information through an external API and displays the corresponding weather conditions using interactive 3D content.",
      },
      {
        title: "Outcome",
        text: "Implemented a working prototype connecting external weather data with augmented reality visualizations.",
      },
      {
        title: "My Contributions",
        items: [
          "Weather API integration.",
          "API response processing.",
          "AR interface development.",
          "3D weather visualization.",
        ],
      },
      {
        title: "Technical Architecture",
        flow: ["Weather API", "Unity Application", "Data Processing", "3D Weather Visualization", "AR Display"],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, REST API, AR.",
      },
    ],
  },
  {
    slug: "webar-object-placement",
    title: "Web AR Object Placement",
    category: "Browser-Based AR",
    desc: "A browser-accessible AR experience enabling users to position virtual 3D objects within real-world environments using WebXR.",
    image: base + "images/webar-object-placement.webp",
    imageFull: base + "images/full/webar-object-placement.webp",
    tags: ["AR"],
    meta: [
      { label: "Engine", value: "WebAR" },
      { label: "Stack", value: "WebXR, plane detection" },
      { label: "Type", value: "Experiment" },
    ],
    problem: "Native AR applications generally require installation before users can interact with the experience, introducing an additional barrier for product visualization and digital demonstrations.",
    sections: [
      {
        title: "Solution",
        text: "A browser-based augmented reality prototype that uses WebXR and real-world surface detection to place interactive 3D objects within the user's environment.",
      },
      {
        title: "Outcome",
        text: "Demonstrated browser-accessible AR object placement without native application installation on compatible devices and browsers.",
      },
      {
        title: "My Contributions",
        items: [
          "WebXR integration.",
          "Real-world plane detection.",
          "Interactive object placement.",
          "Browser-based AR interaction workflow.",
        ],
      },
      {
        title: "Technical Architecture",
        flow: ["Web Browser", "WebXR Session", "Plane Detection", "3D Model Placement", "AR Visualization"],
      },
      {
        title: "Technology Stack",
        text: "WebXR, WebAR, Spatial Tracking, Interactive 3D.",
      },
    ],
  },
  {
    slug: "robosync-robot-telemetry",
    title: "RoboSync — Robot Control & Telemetry",
    category: "Robotics & Connected Systems",
    desc: "A Unity desktop application connecting physical Arduino robots with real-time control commands, synchronized telemetry and local multiplayer.",
    image: base + "images/robot-simulation.webp",
    imageFull: base + "images/full/robot-simulation.webp",
    tags: ["Unity", "Multiplayer", "Simulation"],
    meta: [
      { label: "Engine", value: "Unity" },
      { label: "Stack", value: "C#, Mirror, Firebase Realtime Database" },
      { label: "Hardware", value: "Arduino robots" },
      { label: "Type", value: "Robot control app" },
    ],
    problem: "Physical robotic systems and their desktop control applications require reliable communication to exchange control commands and operational telemetry. Multiplayer interactions introduce additional synchronization requirements.",
    sections: [
      {
        title: "Solution",
        text: "A Unity-based desktop control application integrating Arduino robots through Firebase Realtime Database, alongside Mirror Networking for local multiplayer interactions.",
      },
      {
        title: "Outcome",
        text: "Implemented an integrated software-hardware system supporting robot control, live telemetry exchange and multiplayer functionality within a unified application.",
      },
      {
        title: "My Contributions",
        items: [
          "Unity desktop control application.",
          "Arduino communication integration.",
          "Bidirectional Firebase data exchange.",
          "Live telemetry synchronization.",
          "Mirror multiplayer integration.",
        ],
      },
      {
        title: "Technical Architecture",
        text: "Commands travel from Unity toward the robot; telemetry returns in the opposite direction. Mirror Networking handles local multiplayer in the Unity application.",
        flows: [
          {
            label: "Commands",
            steps: ["Unity Desktop Application", "Firebase Realtime Database", "Arduino Robot"],
          },
          {
            label: "Telemetry",
            steps: ["Arduino Robot", "Firebase Realtime Database", "Unity Desktop Application"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, Arduino, Firebase Realtime Database, Mirror Networking.",
      },
    ],
  },
  {
    slug: "color-connect-line-puzzle",
    title: "Color Connect – Line Puzzle",
    category: "Commercial Mobile Game",
    desc: "A commercially released Unity puzzle game with over 10,000 downloads, featuring performance optimization, advertising and analytics integration.",
    image: base + "images/color-connect.webp",
    imageFull: base + "images/full/color-connect.webp",
    tags: ["Unity", "Mobile", "Games"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.XRDigital.DotConnect" },
    ],
    meta: [
      { label: "Platform", value: "Android" },
      { label: "Engine", value: "Unity" },
      { label: "Store", value: "Google Play" },
      { label: "Type", value: "Live mobile game" },
    ],
    problem: "A published mobile game requires ongoing performance improvements, sustainable monetization and visibility into player behavior after release.",
    sections: [
      {
        title: "Solution",
        text: "Optimized application loading performance and integrated advertising and analytics systems to support the ongoing operation of the game.",
      },
      {
        title: "Outcome",
        items: [
          "10,000+ Google Play downloads.",
          "20% reduction in loading time.",
        ],
      },
      {
        title: "My Contributions",
        items: [
          "Application performance optimization.",
          "Unity Ads integration.",
          "Firebase Analytics implementation.",
          "Post-release application improvements.",
        ],
      },
      {
        title: "System Architecture",
        flows: [
          {
            label: "Gameplay",
            steps: ["Unity Mobile Game", "Gameplay Systems / Player Interactions"],
          },
          {
            label: "Monetization",
            steps: ["Unity Mobile Game", "Unity Ads"],
          },
          {
            label: "Analytics",
            steps: ["Player Interactions", "Firebase Analytics"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, Unity Ads, Firebase Analytics, Android.",
      },
    ],
  },
  {
    slug: "ricochet-monster",
    title: "Ricochet Monster Mobile Game",
    category: "Mobile Game Live Operations",
    desc: "Post-release development and maintenance of a commercial Unity mobile game, focusing on advertising, analytics and ongoing platform support.",
    image: base + "images/ricochet-monster.webp",
    imageFull: base + "images/full/ricochet-monster.webp",
    tags: ["Unity", "Mobile", "Games"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DefaultCompany.Monster2" },
    ],
    meta: [
      { label: "Platform", value: "Android / iOS" },
      { label: "Engine", value: "Unity" },
      { label: "Type", value: "Live app" },
    ],
    problem: "Commercial mobile games require continuous maintenance after launch, particularly for advertising integrations, player analytics and platform compatibility.",
    sections: [
      {
        title: "Solution",
        text: "Maintained and supported the existing Unity game through monetization integrations, analytics tracking and ongoing mobile application updates.",
      },
      {
        title: "Outcome",
        text: "Contributed to the continued operation of a commercially released mobile game with integrated advertising and analytics systems.",
      },
      {
        title: "My Contributions",
        items: [
          "Unity Ads integration and maintenance.",
          "AdMob integration and maintenance.",
          "Firebase Analytics tracking.",
          "Android and iOS application maintenance.",
        ],
      },
      {
        title: "System Architecture",
        flows: [
          {
            label: "Monetization",
            steps: ["Unity Mobile Game", "Unity Ads / AdMob"],
          },
          {
            label: "Analytics",
            steps: ["Unity Mobile Game", "Firebase Analytics"],
          },
          {
            label: "Platform support",
            steps: ["Unity Mobile Game", "Android / iOS"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, Unity Ads, AdMob, Firebase Analytics.",
      },
    ],
  },
  {
    slug: "mob-rushers",
    title: "Mob Rushers Mobile Game",
    category: "Mobile Game Live Operations",
    desc: "Post-release development and technical maintenance of a Unity mobile runner game, including monetization and player analytics integrations.",
    image: base + "images/mob-rushers.webp",
    imageFull: base + "images/full/mob-rushers.webp",
    tags: ["Unity", "Mobile", "Games"],
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.DefaultCompany.RunnerClash" },
    ],
    meta: [
      { label: "Platform", value: "Android / iOS" },
      { label: "Engine", value: "Unity" },
      { label: "Type", value: "Live app" },
    ],
    problem: "Live mobile runner games require reliable advertising and analytics systems to support monetization, monitor player engagement and inform ongoing updates.",
    sections: [
      {
        title: "Solution",
        text: "Provided post-release technical support through advertising integrations, analytics tracking and mobile platform maintenance.",
      },
      {
        title: "Outcome",
        text: "Supported the ongoing operation of a published mobile runner game with integrated monetization and player activity tracking.",
      },
      {
        title: "My Contributions",
        items: [
          "Unity Ads and AdMob support.",
          "Firebase Analytics integration.",
          "Mobile application maintenance.",
          "Post-release technical updates.",
        ],
      },
      {
        title: "System Architecture",
        flows: [
          {
            label: "Analytics",
            steps: ["Unity Runner Game", "Player Engagement", "Firebase Analytics"],
          },
          {
            label: "Monetization",
            steps: ["Unity Runner Game", "Advertising Systems", "Monetization"],
          },
        ],
      },
      {
        title: "Technology Stack",
        text: "Unity, C#, Unity Ads, AdMob, Firebase Analytics.",
      },
    ],
  },
  {
    slug: "360-panorama-apartment-tour",
    title: "360° Panorama Apartment Tour",
    category: "Real Estate & Virtual Tours",
    desc: "A browser-based 360-degree panorama tour that lets prospective buyers explore an apartment before purchase, giving them an interactive view of the property and the spaces they are considering, including the full apartment.",
    image: base + "images/apartment-tour/Modern apartment 360° virtual tour.png",
    imageFull: base + "images/apartment-tour/overview.png",
    hideHeroMedia: true,
    tags: ["360° Virtual Tour", "WebVR", "Keypano"],
    meta: [
      { label: "Type", value: "360° virtual tour" },
      { label: "Platform", value: "Web browser (desktop & mobile), WebVR" },
      { label: "Stack", value: "Keypano, krpano, WebVR" },
    ],
    problem: "An apartment's layout, finishes and flow between rooms are difficult to communicate through flat photos alone, and an in-person visit is not always practical. A 360° panorama tour gives remote viewers a way to look around each space and move between rooms at their own pace.",
    sections: [
      {
        title: "Solution",
        text: "A browser-based 360° panorama tour of the apartment, published on Keypano. Visitors can look around six scenes — Kitchen and Dining Area, Living Room, Terrace, Hallway, Bathroom and Bedroom — and move between them using in-view navigation hotspots or the scene picker. The viewer also provides fullscreen mode, WebVR entry and Normal, Little Planet and Fisheye view modes.",
      },
      {
        title: "Outcome",
        text: "Delivered a publicly accessible six-scene apartment tour that opens from a single link in a web browser, with no application installation required.",
      },
      {
        title: "My Contributions",
        items: [
          "Created the 360° apartment tour on Keypano with six named scenes: Kitchen and Dining Area, Living Room, Terrace, Hallway, Bathroom and Bedroom.",
          "Connected the spaces with navigation hotspots so visitors can move between rooms from inside the panorama.",
          "Published the tour as a shareable web link.",
        ],
      },
      {
        title: "Technical Architecture",
        text: "Keypano hosts the six 360° scenes and delivers them through the krpano viewer running in the visitor's browser. Navigation hotspots and the scene picker load the selected scene in place, without leaving the tour page.",
        flow: ["Visitor Web Browser", "Keypano 360° Viewer (krpano)", "Scene Tiles", "Navigation Hotspots / Scene Picker", "Selected 360° Scene"],
      },
      {
        title: "Technology Stack",
        text: "Keypano (360° tour hosting and viewer), krpano rendering engine, WebVR.",
      },
    ],
    media: [
      {
        src: base + "images/apartment-tour/Sunlit kitchen with urban views.png",
        alt: "Sunlit kitchen with urban city views",
        caption: "Sunlit kitchen with urban views.",
      },
      {
        src: base + "images/apartment-tour/overview.png",
        alt: "Bright living room overview from the 360-degree apartment tour",
        caption: "Apartment overview with the living room, skyline view and open-plan layout.",
      },
      {
        src: base + "images/apartment-tour/kitchen-dining.png",
        alt: "Kitchen and dining area from the 360-degree apartment tour",
        caption: "Kitchen and dining area with panoramic city views.",
      },
      {
        src: base + "images/apartment-tour/Dining_Terrace_View.jpg",
        alt: "Dining terrace with panoramic city views",
        caption: "Dining terrace with panoramic city views.",
      },
      {
        src: base + "images/apartment-tour/Modern high-rise terrace with skyline views-3.png",
        alt: "Modern high-rise terrace with skyline views",
        caption: "Modern high-rise terrace with skyline views.",
      },
      {
        src: base + "images/apartment-tour/city-view.png",
        alt: "Panoramic city view from the apartment windows",
        caption: "Panoramic city view from the apartment's dining area.",
      },
      {
        src: base + "images/apartment-tour/bedroom.webp",
        alt: "Bedroom scene in the 360° apartment tour",
        caption: "Bedroom scene with the scene picker.",
      },
      {
        src: base + "images/apartment-tour/bathroom.webp",
        alt: "Bathroom scene in the 360° apartment tour",
        caption: "Bathroom scene with the scene picker.",
      },
    ],
    links: [
      { label: "Open 360° Tour", url: "https://www.keypano.com/v/1reb_g3396_8r6-1798213178.html" },
    ],
  },
  {
    slug: "webxr-pbr-viewer",
    title: "WebXR Product Viewer & AR Configurator",
    category: "WebXR & Interactive 3D Visualization",
    desc: "A browser-based 3D product visualization and AR configurator featuring physically based rendering, interactive material customization, GLB model loading, adaptive rendering quality, and real-world-scale AR placement without requiring a native application.",
    image: base + "images/webxr-pbr-viewer.png",
    tags: ["WebXR", "Three.js", "WebGPU", "TypeScript", "TSL"],
    meta: [
      { label: "Role", value: "Independent Developer" },
      { label: "Project Type", value: "Independent Technical Prototype" },
      { label: "Platform", value: "Desktop Web, Mobile Web, WebXR" },
      { label: "Technology Stack", value: "TypeScript, Three.js, TSL, WebGPU, WebGL2, WebXR, Vite, GLTFLoader, Vitest, Playwright" },
    ],
    objective: "Conventional online product presentations rely heavily on static images and videos, limiting users' ability to explore product geometry, evaluate material finishes, and understand how a product fits within a physical environment. This project explores a browser-native alternative that combines interactive 3D visualization, physically based rendering, and augmented reality without requiring a dedicated native application.",
    sections: [
      {
        title: "Solution",
        text: "Developed an interactive WebXR product viewer that allows users to load GLB models, inspect their geometry, customize material finishes, review product specifications, and preview products at real-world scale on compatible AR devices. The application integrates a custom physically based rendering pipeline with WebGPU and WebGL2 fallback, automatic model framing, asset validation, adaptive rendering quality, and QR-based mobile handoff.",
      },
      {
        title: "Outcome",
        text: "Delivered a publicly accessible, browser-based prototype demonstrating interactive product visualization, material customization, GLB asset loading, and a real-world-scale AR placement workflow. The project establishes a reusable technical foundation for product configurators, e-commerce visualization, and interactive industrial product presentations while demonstrating browser-native rendering and XR development capabilities.",
      },
      {
        title: "My Contributions",
        items: [
          "Designed a modular, strongly typed XRViewer API for model loading, material variants, sizing, and AR session management.",
          "Implemented a custom metallic-roughness PBR material pipeline using Three.js Shading Language (TSL), incorporating GGX, Smith, Schlick, and procedural image-based lighting.",
          "Developed GLB loading through file selection and drag-and-drop, including decoder integration, model validation, scene traversal, and automatic framing.",
          "Implemented WebGPU renderer selection, WebGL2 fallback, and multiview capability detection.",
          "Integrated WebXR reference spaces, surface hit testing, placement reticles, and real-world-scale object placement.",
          "Developed adaptive rendering quality, texture constraints, and model complexity budgets for browser and mobile rendering.",
          "Implemented interactive material variants, product specifications, and QR-based mobile handoff interfaces.",
          "Added automated unit and browser-based testing using Vitest and Playwright.",
          "Deployed the application as a publicly accessible web demonstration.",
        ],
      },
      {
        title: "Technical Architecture",
        flows: [
          {
            label: "Asset Processing & Rendering",
            steps: ["GLB File Selection / Drag-and-Drop", "Asset Validation", "GLTFLoader & Decoders", "Scene Graph & Model Bounds", "Custom TSL PBR Materials", "WebGPU / WebGL2 Renderer", "Interactive 3D Viewer"],
          },
          {
            label: "WebXR Placement",
            steps: ["WebXR Session", "Reference Spaces & Hit Testing", "Surface Placement Reticle", "User Placement Confirmation", "Real-World-Scale Product Placement", "XR Rendering Loop"],
          },
          {
            label: "Adaptive Rendering Quality",
            steps: ["Frame-Time Monitoring", "Quality Controller", "Pixel Ratio, Texture Budgets & XR Framebuffer Scaling", "Adaptive Rendering Quality"],
          },
        ],
        diagrams: [
          {
            src: base + "images/webxr-architecture-asset-processing.png",
            alt: "Asset processing and rendering workflow from GLB upload through the interactive 3D viewer",
            caption: "Asset Processing & Rendering workflow.",
          },
          {
            src: base + "images/webxr-architecture-xr-placement.png",
            alt: "WebXR placement workflow from an XR session through real-world-scale product placement",
            caption: "WebXR Placement workflow.",
          },
          {
            src: base + "images/webxr-architecture-adaptive-quality.png",
            alt: "Adaptive rendering quality workflow from frame-time monitoring through quality adjustment",
            caption: "Adaptive Rendering Quality workflow.",
          },
        ],
      },
      {
        title: "Key Technical Challenges",
        items: [
          "Cross-Browser Rendering Compatibility — implemented WebGPU-first rendering with WebGL2 fallback to accommodate differences in browser and device graphics capabilities.",
          "Physically Based Material Rendering — developed a custom metallic-roughness material pipeline using TSL to support realistic surface responses, reflective materials, and configurable material finishes.",
          "User-Provided Asset Complexity — implemented GLB validation, model budgets, texture constraints, and texture resampling to manage the rendering demands of user-provided 3D assets.",
          "Adaptive Rendering Performance — implemented frame-time monitoring and quality controls to adjust rendering settings according to device performance.",
          "Real-World-Scale AR Placement — combined WebXR reference spaces, hit testing, placement reticles, and authored model dimensions to support predictable product placement on real-world surfaces.",
        ],
      },
      {
        title: "Technology Stack",
        items: [
          "Language: TypeScript",
          "3D Engine: Three.js",
          "Shader Development: Three.js Shading Language (TSL)",
          "Rendering APIs: WebGPU, WebGL2",
          "XR Integration: WebXR Device API",
          "Asset Pipeline: glTF, GLB, GLTFLoader",
          "Build Tool: Vite",
          "Testing: Vitest, Playwright",
          "Deployment: GitHub Pages",
        ],
      },
    ],
    media: [
      {
        src: base + "images/webxr-mobile-handoff.png",
        alt: "WebXR viewer displaying the QR code mobile sharing interface",
        caption: "QR-based mobile handoff for accessing the product viewer on compatible mobile devices.",
      },
      {
        src: base + "images/webxr-pbr-viewer-ar.png",
        alt: "WebXR product viewer showing the Damaged Helmet with the Enter AR prompt",
        caption: "WebXR augmented reality entry interface for previewing 3D products on compatible devices.",
      },
    ],
    links: [
      { label: "Live Demo", url: "https://uzair045678.github.io/webxr-pbr-viewer/" },
      { label: "GitHub Repository", url: "https://github.com/uzair045678/webxr-pbr-viewer" },
    ],
  },
];

const featured = [
  "homecare-safety-vr",
  "robosync-robot-telemetry",
  "ar-media-platform",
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
