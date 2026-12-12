// Single source of truth for all copy. Edit here, then run `node build.mjs`.
export const SITE = {
  url: "https://dynaliteconsulting.com",
  name: "Dynalite Consulting",
  legalName: "LineSpotting AB",
  email: "info@linespotting.com",
  lastmod: "2026-12-13",
  office: "Global Head Office",
  locality: "Stockholm",
  country: "SE",
  linkedin: "https://www.linkedin.com/in/catalyser/",
  linkedinPage: "https://www.linkedin.com/company/dynaliteconsulting/",
  person: "David Radszuweit",
};

export const SERVICES = [
  {
    slug: "design",
    name: "Dynalite system design and scoping",
    short: "Area, channel and network planning before anything is installed.",
    body:
      "A clear design makes the rest of the job quick. We read the architect's and lighting designer's drawings and turn them into a Dynalite plan: areas, channels, DALI and DMX lines, load controllers, keypads, sensors, gateways and the network between them. You get a written scope, a bill of control points, and a scene concept in plain words, so the electrical contractor, the integrator and the owner all agree before work starts.",
    points: ["Area and channel schedules", "DALI and DMX line planning", "Keypad, sensor and gateway layout", "Scene concept written in the owner's words"],
  },
  {
    slug: "programming",
    name: "Dynalite programming and scene design",
    short: "Presets, schedules, keypads and logic that make a building feel finished.",
    body:
      "Programming is where a Dynalite installation becomes a place people want to be in. We configure areas, channels, presets, joins, schedules, sensor behaviour and keypad logic in Signify's Dynalite configuration software. The target is a system that behaves predictably: a pressed keypad is never contradicted by a sensor a moment later, large rooms fade together, and a night path lights only what it should.",
    points: ["Presets, fades and joins", "Occupancy, daylight and schedules", "Keypad and interface logic", "DALI group and scene mapping"],
  },
  {
    slug: "commissioning",
    name: "Commissioning and handover",
    short: "On-site commissioning, testing and a documented handover.",
    body:
      "Commissioning means making every input lead to the right output, then proving it on site. We enumerate and address DALI drivers, assign them to areas and channels, test every keypad, sensor and schedule, and fix what the walk-through finds. The job ends with a handover: the final job file for the owner, a short scene card in ordinary language, and a list of what was tested.",
    points: ["DALI enumeration and addressing", "Functional test of every control point", "Final job file for the owner", "One-page scene card for staff and users"],
  },
  {
    slug: "integration",
    name: "Integration with blinds, HVAC, AV and security",
    short: "One system that coordinates light with the rest of the building.",
    body:
      "Dynalite can sit alongside blinds, air conditioning, audio-visual, security and building-management systems. We plan and configure the interfaces so one scene can set the light and the shade together, and so third-party systems can recall Dynalite scenes through a gateway. What can be joined depends on the interfaces actually installed, so we confirm that in the design stage.",
    points: ["Blinds and shading in the same presets", "Gateway and third-party control", "HVAC, AV and security hand-offs", "Remote access over the local network"],
  },
  {
    slug: "upgrades",
    name: "Upgrades, extensions and job recovery",
    short: "Extend, modernise or take over an existing Dynalite system.",
    body:
      "Many Dynalite systems outlive their original programmer. We survey an existing installation, recover or rebuild the job when the file is missing, add new areas and fixtures, and plan staged upgrades that keep the building running. If the system has grown messy, we tidy the structure and document it so the next change starts from facts instead of a fresh survey.",
    points: ["Survey of existing systems", "Job recovery and documentation", "Extensions and new areas", "Staged migration planning"],
  },
  {
    slug: "support",
    name: "Service, troubleshooting and remote support",
    short: "Fault finding, changes and ongoing support for installed systems.",
    body:
      "When a keypad does nothing, a scene looks wrong or a DALI line misbehaves, we find the cause and fix it. We work on site or remotely where the system has a network gateway, and we keep every change documented. Support can be a one-off visit or an ongoing arrangement with a named contact who knows your job.",
    points: ["Fault finding on DyNet and DALI", "Scene and schedule changes", "Remote support where a gateway allows", "Change log after every visit"],
  },
];

export const FAQS = [
  {
    id: "what-is-dynalite",
    q: "What is Signify Dynalite?",
    a: "Signify Dynalite is a networked lighting control system. Keypads, sensors and load controllers recall scenes locally, so one central processor does not have to run every room. Philips Lighting acquired Dynalite in 2009. The company Philips Lighting N.V. became Signify N.V. on 16 May 2018. The product kept the Philips Dynalite name until 17 February 2026, when Signify renamed that brand Signify Dynalite. It is used in homes, hotels, offices and larger buildings.",
  },
  {
    id: "what-consultant-does",
    q: "What does a Dynalite consultant do?",
    a: "A Dynalite consultant designs, programs, commissions and supports Dynalite lighting control. The work is the plan of areas, channels and DALI or DMX lines, the presets and schedules in System Builder, on-site commissioning, joins to blinds and other systems, and a documented job file for the owner.",
  },
  {
    id: "commissioning",
    q: "What does commissioning a Dynalite system mean?",
    a: "Commissioning means configuring and testing the devices so every input leads to the right output. A keypad, sensor or schedule must recall the channels and levels that the room should have. It includes addressing DALI drivers, assigning them to areas and channels, setting presets, and proving each control point on site.",
  },
  {
    id: "preset",
    q: "What is a lighting scene or preset in Dynalite?",
    a: "A preset, commonly called a scene, stores a level for each channel in an area. Recalling it fades those channels to the stored levels together. A channel can be excluded from a preset so that light stays untouched. Levels are set as percentages.",
  },
  {
    id: "dali",
    q: "What is DALI and how does it work with Dynalite?",
    a: "DALI (Digital Addressable Lighting Interface) is the digital protocol many LED drivers use. A DALI line has at most 64 control-gear addresses. A Dynalite DALI load controller joins that line to DyNet, so each driver can be its own channel while the rest of the building stays on one Dynalite network.",
  },
  {
    id: "dali-scenes",
    q: "Why are DALI scenes limited to sixteen?",
    a: "Each DALI driver stores up to sixteen scenes in the gear itself. Signify's guidance for large rooms is to stay inside that limit. Mapping a DALI group and scene makes the drivers in the group fade together. Recalling many separate levels one after another can make a big room ripple. That effect is sometimes called a Mexican wave.",
  },
  {
    id: "preset-vs-dali",
    q: "What is the difference between a Dynalite preset and a DALI scene?",
    a: "A Dynalite preset is a level for each channel in an area, stored in the Dynalite system and recalled across DyNet. A DALI scene is one of the sixteen levels stored in the driver. Using the DALI scene for a whole group keeps a large room in sync. Stepping through individual channel levels is what makes the room ripple.",
  },
  {
    id: "dynet",
    q: "What is DyNet, and how is it different from DALI?",
    a: "DyNet is Dynalite's own control protocol. It carries presets, joins and schedules between keypads, sensors and load controllers. A DALI line is the bus to the drivers on one controller. The DALI load controller joins the two. DyNet is not DALI, and it is not an IEC lighting bus.",
  },
  {
    id: "integrate",
    q: "Can Dynalite integrate with blinds, HVAC, AV and security systems?",
    a: "Yes, when the interfaces are actually installed. A preset can set light and shade together. Air conditioning, audio-visual and security systems can recall Dynalite scenes through a gateway. What can be joined is decided in the design, from the hardware on the job, not from a general promise.",
  },
  {
    id: "system-builder",
    q: "What is System Builder?",
    a: "System Builder is Signify's Windows software for commissioning Dynalite. Areas, channels, presets, user interfaces and schedules are set up there, and the project is saved as a job file. Parts of a DALI network can be prepared before anyone is on site and matched to the real drivers once the system is online.",
  },
  {
    id: "job-file",
    q: "Who should keep the Dynalite job file?",
    a: "The owner of the building should keep the job file, with a copy held by the programmer. Device read-back can recover settings stored in the gear. Labels, preset names and the project structure live in the job file. Without that file, the next change starts from a survey. We hand over the final job file and a plain-language scene card at the end of every project.",
  },
  {
    id: "takeover",
    q: "Can an existing Dynalite system be upgraded or taken over?",
    a: "Yes. An existing system can be surveyed, documented, extended or migrated in stages, including when the original job file is missing. We read what is installed, rebuild the job, and plan the work so the building keeps running.",
  },
  {
    id: "remote",
    q: "Do you work remotely or on site?",
    a: "Both. Design, programming preparation and many support tasks can be done remotely. A live system can be reached where a network gateway is installed. Commissioning, DALI addressing and the final test are done on site. We work from Stockholm, Sweden and travel for projects.",
  },
  {
    id: "ready",
    q: "What should be ready before a commissioning visit?",
    a: "The controllers and drivers need power, the areas need a labelled plan, and a network gateway needs to be reachable if the job has one. Drawings and any existing job file shorten the visit. We confirm the list in the written scope, before travel is booked.",
  },
  {
    id: "electrician",
    q: "Can the electrician install the system and a specialist only program it?",
    a: "Yes. An electrical contractor can install the boards, drivers, keypads and cabling. Programming, DALI addressing and scene design are a separate commissioning task. The written scope says where the installation ends and the programming begins.",
  },
  {
    id: "independent",
    q: "Is Dynalite Consulting an official Signify partner?",
    a: "No. Dynalite Consulting is an independent consultancy run by LineSpotting AB. It is not affiliated with or endorsed by Signify, and it does not sell Dynalite products. We started installing Philips Dynalite in 2010. We are fully certified. David Radszuweit was the first fully certified entity in Sweden. Dynalite, Signify and Philips are trademarks of their respective owners. The certificates are named on the FAQ.",
  },
  {
    id: "certificates",
    q: "Which Dynalite certificates are held?",
    a: "We started installing Philips Dynalite in 2010. We are fully certified. David Radszuweit was the first fully certified entity in Sweden. The certificates are in his name. They record completion of these Philips Dynalite and Signify courses. Where a certificate states a term, that term is two years from the issue date.",
    list: [
      "Lighting Controls Fundamentals, 25 October 2016, Philips Dynalite",
      "EnvisionProject Level 1, 26 October 2016, Philips Dynalite",
      "System Builder Level 1 - English, 26 October 2016, Signify",
      "EnvisionProject Programmer, 27 October 2016, Philips Dynalite",
      "System Builder Level 2 - English, 27 October 2016, Signify",
      "Controls - Essentials, 9 December 2018, Signify",
      "Systems - Essentials, 9 December 2018, Signify",
      "Dynalite Product updates (Mar 15, 2018), completed 9 December 2018, Signify",
      "Dynalite tuneable white control (Apr 13, 2018), completed 9 December 2018, Signify",
      "Dynalite Product updates (Nov 28, 2018), completed 9 December 2018, Signify",
      "System Design - English, 26 December 2020, Signify",
    ],
  },
  {
    id: "start",
    q: "How do I start a project?",
    a: "Send an email to info@linespotting.com with the building, where it is, whether the work is new, an extension or a fault, the number of areas or DALI lines if you know them, drawings or a job file if you have them, and the timeline. We reply with questions or a proposed scope. The direct number is not published. After the email is read, we send the number back. The phone line is under a high load, so that reply is the filter.",
  },
];

export const TERMS = [
  {
    id: "dynet",
    name: "DyNet",
    a: "Dynalite's own control protocol. It links keypads, sensors, load controllers and gateways. It is separate from the DALI line on a load controller.",
  },
  {
    id: "dali",
    name: "DALI",
    a: "Digital Addressable Lighting Interface. The bus many LED drivers use. One line has at most 64 control-gear addresses. Each driver stores up to 16 scenes.",
  },
  {
    id: "preset",
    name: "Preset",
    a: "A stored level for each channel in a Dynalite area, recalled together. Often called a scene. A channel can be left out so that light does not change.",
  },
  {
    id: "area-channel",
    name: "Area and channel",
    a: "Dynalite's map of the building. An area is a room or a zone that recalls presets together. A channel is one controlled output inside that area, often one DALI driver or one group.",
  },
  {
    id: "job-file",
    name: "Job file",
    a: "The System Builder project for a Dynalite spur. It holds names, structure and logic that a read-back of the devices does not fully replace. The building owner should keep it.",
  },
  {
    id: "system-builder",
    name: "System Builder",
    a: "Signify's Windows program for commissioning Dynalite. The project saved from it is the job file.",
  },
];

export const SERVICE_FAQ = {
  design: ["what-is-dynalite", "ready"],
  programming: ["preset", "preset-vs-dali"],
  commissioning: ["commissioning", "electrician"],
  integration: ["integrate", "dynet"],
  upgrades: ["takeover", "job-file"],
  support: ["remote", "start"],
};
