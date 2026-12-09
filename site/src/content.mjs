// Single source of truth for all copy. Edit here, then run `node build.mjs`.
export const SITE = {
  url: "https://dynalite.linespotting.com",
  name: "Dynalite Consulting",
  legalName: "LineSpotting AB",
  email: "info@linespotting.com",
  lastmod: "2026-12-04",
  locality: "Stockholm",
  country: "SE",
  linkedin: "https://www.linkedin.com/in/catalyser/",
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
    q: "What is Signify Dynalite?",
    a: "Signify Dynalite is a network lighting control system. It uses distributed intelligence, so each part of a building can switch, dim and recall scenes without a single central controller doing all the work. It was known as Philips Dynalite before Signify renamed it in February 2026, and it is used in homes, hotels, offices and larger buildings.",
  },
  {
    q: "What does a Dynalite consultant do?",
    a: "A Dynalite consultant designs, programs, commissions and supports Dynalite lighting control systems. That covers planning areas, channels and DALI or DMX lines, writing presets and schedules in the Dynalite configuration software, commissioning on site, integrating blinds and other systems, and documenting the finished job for the owner.",
  },
  {
    q: "What does commissioning a Dynalite system mean?",
    a: "Commissioning means configuring and testing the devices so every input leads to the right output. A keypad, sensor or schedule must recall the channels and levels that the room should have. It includes addressing DALI drivers, assigning them to areas and channels, setting presets, and proving each control point works on site.",
  },
  {
    q: "What is a lighting scene or preset in Dynalite?",
    a: "A preset, commonly called a scene, stores a level for each channel in an area. Recalling it fades those channels to the stored levels together. A channel can be excluded from a preset so that light stays untouched, and levels are set as percentages.",
  },
  {
    q: "What is DALI and how does it work with Dynalite?",
    a: "DALI (Digital Addressable Lighting Interface) is the digital protocol that many modern LED drivers use. A Dynalite DALI load controller translates between DALI and DyNet, so each driver can be its own channel while the rest of the building stays on one Dynalite network. One DALI line supports up to 64 drivers.",
  },
  {
    q: "Why are DALI scenes limited to sixteen?",
    a: "DALI drivers store up to sixteen scenes in the gear itself, so Dynalite recommends staying inside that limit for large rooms. Mapping a DALI group and scene makes all drivers in the group fade together. Recalling many separate levels one after another can make a big room ripple, an effect sometimes called a Mexican wave.",
  },
  {
    q: "Can Dynalite integrate with blinds, HVAC, AV and security systems?",
    a: "Yes. Dynalite can be integrated with blinds, air conditioning, security and audio-visual systems. A single preset can set light and shading together. Which systems can be joined depends on the interfaces installed, so integration is specified per project during design.",
  },
  {
    q: "What is System Builder?",
    a: "System Builder is Dynalite's configuration software for commissioning. It is where areas, channels, presets, user interfaces and schedules are set up and where the job file is saved. Parts of a DALI network can be prepared in the software before anyone is on site and matched to the real drivers once the system is online.",
  },
  {
    q: "Who should keep the Dynalite job file?",
    a: "The owner of the building should keep the job file, with a copy held by the programmer. Without the file, the next change has to start from a new survey instead of from the work already done. We hand over the final job file and a plain-language scene card at the end of every project.",
  },
  {
    q: "Can an existing Dynalite system be upgraded or taken over?",
    a: "Yes. An existing Dynalite system can be surveyed, documented, extended or migrated in stages, even when the original job file is missing. We read the installed devices, rebuild the job, and plan changes so the building keeps running during the work.",
  },
  {
    q: "Do you work remotely or on site?",
    a: "Both. Design, programming preparation and many support tasks can be done remotely, and remote access to a live system is possible where a network gateway is installed. Commissioning, DALI addressing and final testing are done on site. We work from Stockholm, Sweden and travel for projects.",
  },
  {
    q: "Is Dynalite Consulting an official Signify partner?",
    a: "No. Dynalite Consulting is an independent consultancy run by LineSpotting AB. It is not affiliated with, endorsed by or certified by Signify. Dynalite, Signify and Philips are trademarks of their respective owners.",
  },
  {
    q: "How do I get a quote or start a project?",
    a: "Send an email to info@linespotting.com with a short description of the building, the number of areas or DALI lines, drawings if you have them, and your timeline. We reply with questions or a proposed scope. The direct telephone number is not published. After the email is read, we send the number back. The phone line is under a high load, so the reply is the filter.",
  },
];
