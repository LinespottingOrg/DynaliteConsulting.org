export type Faq = {
  question: string;
  answer: string;
  detail: string;
};

/** Plain-language answers drawn from public Signify Dynalite materials. No job-file syntax. */
export const faqs: Faq[] = [
  {
    question: "What is Signify Dynalite?",
    answer:
      "Signify Dynalite is a network lighting control system. It uses distributed intelligence so each part of a building can switch, dim, and recall scenes without a single point doing all the thinking.",
    detail:
      "The same platform was known as Philips Dynalite. In February 2026 Signify renamed it Signify Dynalite. The products and the way a house is commissioned stayed. It is used in homes as well as hotels and larger buildings. Official overview: dynalite.com. The rename is in Signify’s press note of 17 February 2026.",
  },
  {
    question: "What does commissioning a Dynalite system mean?",
    answer:
      "Commissioning means configuring the devices so inputs lead to the right outputs: a keypad, sensor, or schedule recalls the channels and levels the room should have.",
    detail:
      "Dynalite’s own quick start describes that goal as making use of the system’s distributed intelligence to create the functions and interfaces the customer asked for. In a villa that is the difference between lights that merely turn on, and rooms that know arrival, dinner, and night.",
  },
  {
    question: "What is a lighting scene?",
    answer:
      "A scene, called a preset in the Dynalite documentation, stores a level for each channel in an area. Recalling it fades those channels to the stored levels together.",
    detail:
      "A channel can be excluded, so a preset leaves that light untouched. Levels are set as a percentage. When the presets for an area are finished, the modified devices in that area are saved. Tunable white is available only when the drivers support it and the controller speaks the matching DALI colour types.",
  },
  {
    question: "What is DALI, in a Dynalite house?",
    answer:
      "DALI is the digital language many modern drivers speak. A Dynalite load controller translates between DALI and DyNet, so each driver can be its own channel while the rest of the house stays on one Dynalite network.",
    detail:
      "Public Dynalite notes on DALI describe up to 64 drivers and 16 other DALI devices on one universe, 16 groups, and 16 scenes per group. The controller can work by short address, by group and scene mapping, or by broadcast. Enumeration finds the drivers. They are then located, assigned to areas and channels, and given scenes. Dynalite also notes that its older DALI devices and its DALI-2 devices are not mixed on the same controller.",
  },
  {
    question: "Why do large rooms stay inside sixteen DALI scenes?",
    answer:
      "Dynalite recommends staying within the sixteen DALI scenes so a large room full of drivers does not fade out of step, an effect the documentation calls a Mexican wave.",
    detail:
      "Recalling many individual levels one after another can make a big room ripple. Mapping a DALI group and scene makes the drivers in that group move together, but those scenes have to be written into the drivers during commissioning. Sixteen is the DALI scene count the gear itself carries. It is a planning limit, not a decoration.",
  },
  {
    question: "What can a finished Dynalite programme actually do?",
    answer:
      "Once lights and interfaces are connected, the system can switch, dim, set scenes, follow occupancy and daylight, run schedules, and join other house systems such as blinds and air conditioning.",
    detail:
      "The quick start lists the functions people expect: switching, dimming, control from one interface, layout changes in software, maintained illuminance, daylight harvesting, occupancy and motion, scene setting and task tuning, pathways, delay timers, smart scheduling, modes by sunrise, sunset, time, date or season, sequences and events, wireless control, remote access, colour and tunable white, light shows, energy monitoring, corridor behaviour, switch-off warning, DALI emergency testing, lamp failure monitoring, and integration with blinds, air conditioning, security, and audio visual.",
  },
  {
    question: "What is a pathway?",
    answer:
      "A pathway is a Dynalite function for movement through a building: the lights that should come on, in order, when someone walks from one place to another.",
    detail:
      "In a villa that is the night walk from the bed to the stair and on to the water, without waking the rest of the house. It sits alongside delay timers, so the path can go dark again on its own. The exact buttons are decided per house. The function itself is part of the standard system, not a custom script.",
  },
  {
    question: "How do sensors and keypads share a room?",
    answer:
      "Occupancy and motion detection are standard Dynalite functions. A sensor proposes a change. The user interface is still configured so a person can recall a scene or hold a level.",
    detail:
      "Commissioning defines those links. A daylight sensor can hold a maintained light level. An occupancy sensor can release a room to a lower scene or off, after a delay. In private houses the useful rule is that a keypad the owner has just pressed should not be contradicted a moment later by a sensor.",
  },
  {
    question: "Can blinds, air conditioning, and audio visual sit on the same system?",
    answer:
      "Yes. Dynalite’s commissioning guide lists integration with blinds, air conditioning, security, and audio visual among the functions of a finished system.",
    detail:
      "The lighting preset is the place those things meet in a house: one evening scene can set the light and the shade together, so the room does not fight itself at sunset. What can be joined depends on the interfaces actually installed. It is specified per house, not assumed.",
  },
  {
    question: "How does someone control the house without a wall full of buttons?",
    answer:
      "Dynalite is built for single-interface control, and for remote access. A keypad with a few scenes is the everyday surface. A phone on the house network can recall scenes, channels, and schedules through the Ethernet gateway.",
    detail:
      "Signify’s Control app, documented for iOS, connects on the local Wi-Fi to the Philips Dynalite Ethernet Gateway. It recalls and edits scenes, controls channels, and runs schedules. Wireless control and remote access are also in the system’s function list. The app does not replace a careful keypad plan.",
  },
  {
    question: "What is System Builder?",
    answer:
      "System Builder is Dynalite’s software for commissioning. It is where areas, channels, presets, user interfaces, and schedules are configured, and where the job is saved.",
    detail:
      "The public technical documentation is written as a guide to that software. DALI networks can be prepared before anyone is standing on a ladder, including floor plans and fixture layouts, and then matched to the real drivers once the system is online. This website does not publish job files, device syntax, or software procedures.",
  },
  {
    question: "Who should hold the finished job?",
    answer:
      "The owner of the house should keep the job. A copy can sit with the programmer. Without the file, the next change starts from a survey instead of from the work already done.",
    detail:
      "That is studio practice, not a sentence in the product manual. It follows from how the system is built: the behaviour of the house lives in the commissioned devices and in the job that describes them. A one-page scene card, in ordinary words, is what a house manager can use when the software is not open.",
  },
  {
    question: "Is Dynalite Consulting a Signify partner?",
    answer:
      "No. This is an independent programming studio. Signify, Philips, and Dynalite remain their owners’ names. Nothing here is a reseller catalogue or a partner badge.",
    detail:
      "The three houses on this site are worked examples, in the manner of the studies at marijana.pages.dev. They show how a programme is described. They are not properties for sale and not a claim that a named client commissioned that exact job.",
  },
];

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${faq.answer} ${faq.detail}`,
      },
    })),
  };
}
