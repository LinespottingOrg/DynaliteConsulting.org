export type AreaBox = {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
};

export type Scene = {
  id: string;
  name: string;
  line: string;
  levels: Record<string, number>;
};

export type Villa = {
  slug: string;
  name: string;
  kicker: string;
  line: string;
  image: string;
  imageAlt: string;
  second: string;
  secondAlt: string;
  facts: { label: string; value: string }[];
  paragraphs: string[];
  areas: AreaBox[];
  scenes: Scene[];
};

export const studioEmail = "info@linespotting.com";

export const villas: Villa[] = [
  {
    slug: "cliff-house",
    name: "Cliff House",
    kicker: "Example one",
    line: "A finished programme for a house on a pale cliff, pool toward the water.",
    image: "/images/cliff.jpg",
    imageAlt: "Cliff House at blue hour, warm rooms above an infinity pool",
    second: "/images/interior.jpg",
    secondAlt: "Living room with layered evening light and a dark sea beyond the glass",
    facts: [
      { label: "Areas", value: "18" },
      { label: "DALI lines", value: "4" },
      { label: "Scenes", value: "42" },
      { label: "Channels", value: "210" },
      { label: "Gateway", value: "Ethernet" },
    ],
    paragraphs: [
      "The cliff reads as one long room at dusk and as separate rooms after dinner. Arrival ramps up over twelve seconds. The living scene holds the picture light and the floor wash, and leaves the ceiling quieter than the glass.",
      "The pool stays at a low level after eleven, on its own schedule, so a late swim does not turn the façade back on. Landscape never aims at a bedroom. The night path is one keypad at the bed: ensuite, stair, and the gravel to the water.",
      "This is a worked example, drawn in the same quiet way as the house studies on marijana.pages.dev. It shows the programme, not a listing.",
    ],
    areas: [
      { x: 16, y: 18, w: 120, h: 78, name: "Arrival" },
      { x: 148, y: 18, w: 250, h: 150, name: "Living" },
      { x: 410, y: 18, w: 150, h: 78, name: "Dining" },
      { x: 410, y: 108, w: 150, h: 60, name: "Kitchen" },
      { x: 16, y: 110, w: 120, h: 120, name: "Main suite" },
      { x: 148, y: 182, w: 120, h: 90, name: "Guest" },
      { x: 280, y: 182, w: 118, h: 90, name: "Study" },
      { x: 16, y: 246, w: 250, h: 70, name: "Pool" },
      { x: 280, y: 286, w: 280, h: 48, name: "Landscape" },
    ],
    scenes: [
      {
        id: "arrival",
        name: "Arrival",
        line: "The drive and the hall come up over twelve seconds. The living room stays quieter than the glass.",
        levels: { Arrival: 70, Living: 22, Dining: 8, Kitchen: 12 },
      },
      {
        id: "evening",
        name: "Evening",
        line: "Picture light and the floor wash hold the room. The ceiling stays below the glass.",
        levels: { Arrival: 18, Living: 42, Dining: 36, Kitchen: 22, "Main suite": 16, Guest: 10, Study: 28 },
      },
      {
        id: "night",
        name: "Night path",
        line: "One keypad at the bed: the suite, the stair, and the gravel to the water. The rest stays off.",
        levels: { Arrival: 12, "Main suite": 8, Pool: 0, Landscape: 0, Living: 0, Dining: 0, Kitchen: 0, Guest: 0, Study: 0 },
      },
      {
        id: "late",
        name: "Late swim",
        line: "After eleven the pool holds a low level on its own clock. The façade does not come back on.",
        levels: { Pool: 18, Landscape: 0, Arrival: 0, Living: 0 },
      },
    ],
  },
  {
    slug: "cove-house",
    name: "Cove House",
    kicker: "Example two",
    line: "Three pavilions in a quiet cove. Each one is its own area tree.",
    image: "/images/cove.jpg",
    imageAlt: "Three low pavilions around a cove courtyard at dusk",
    second: "/images/keypad.jpg",
    secondAlt: "A small bronze keypad set into pale limestone",
    facts: [
      { label: "Pavilions", value: "3" },
      { label: "DALI lines", value: "6" },
      { label: "Scenes", value: "36" },
      { label: "Joins", value: "2" },
      { label: "Blinds", value: "DyNet" },
    ],
    paragraphs: [
      "Each pavilion keeps its own evening. The court between them is a join: one preset brings dining, the gallery, and the court to the same level when a table is set outside.",
      "Blinds and light share the preset, so a sunset scene does not fight the shade. Staff entry is a separate area. It never recalls the guest scenes.",
      "The keypad in stone is the only interface most evenings. Four buttons: day, evening, night, off. Everything else lives in the job file.",
    ],
    areas: [
      { x: 16, y: 24, w: 180, h: 140, name: "Sleeping" },
      { x: 210, y: 24, w: 160, h: 140, name: "Court" },
      { x: 384, y: 24, w: 180, h: 140, name: "Living" },
      { x: 16, y: 180, w: 180, h: 100, name: "Dining" },
      { x: 210, y: 180, w: 160, h: 100, name: "Gallery" },
      { x: 384, y: 180, w: 180, h: 100, name: "Kitchen" },
      { x: 16, y: 296, w: 548, h: 40, name: "Staff entry" },
    ],
    scenes: [
      {
        id: "day",
        name: "Day",
        line: "Each pavilion is awake on its own. The court stays open and quiet.",
        levels: { Sleeping: 20, Court: 15, Living: 28, Dining: 12, Gallery: 18, Kitchen: 24, "Staff entry": 10 },
      },
      {
        id: "evening",
        name: "Evening",
        line: "The court join brings dining, the gallery and the court to one level when the table is outside.",
        levels: { Sleeping: 12, Court: 40, Living: 36, Dining: 40, Gallery: 40, Kitchen: 18, "Staff entry": 8 },
      },
      {
        id: "night",
        name: "Night",
        line: "Sleeping keeps a low path. Staff entry never recalls a guest scene.",
        levels: { Sleeping: 8, Court: 0, Living: 0, Dining: 0, Gallery: 0, Kitchen: 0, "Staff entry": 6 },
      },
      {
        id: "off",
        name: "Off",
        line: "The fourth button. Guest areas go dark. Nothing else is implied.",
        levels: { Sleeping: 0, Court: 0, Living: 0, Dining: 0, Gallery: 0, Kitchen: 0, "Staff entry": 0 },
      },
    ],
  },
  {
    slug: "terrace-house",
    name: "Terrace House",
    kicker: "Example three",
    line: "Terraces stepping to the water. Each level is its own preset.",
    image: "/images/terrace.jpg",
    imageAlt: "Terrace House stepping toward the sea, each level lit on its own",
    second: "/images/pool.jpg",
    secondAlt: "A night path of low step lights beside still pool water",
    facts: [
      { label: "Levels", value: "4" },
      { label: "DALI lines", value: "5" },
      { label: "Scenes", value: "28" },
      { label: "Sensors", value: "11" },
      { label: "Night path", value: "1" },
    ],
    paragraphs: [
      "The house is read as layers. Upper terrace, living, garden, and the path to the beach each recall on their own. A dinner can light two layers and leave the beach dark.",
      "Sensors cover the stairs and the path. A keypad always wins: if someone has set evening, a sensor does not snap the level back. The night path from the bedroom uses step lights only, and it times out.",
      "Same reference as the other two studies. Three houses, three programmes, one way of writing the job.",
    ],
    areas: [
      { x: 150, y: 16, w: 280, h: 70, name: "Upper terrace" },
      { x: 110, y: 98, w: 360, h: 78, name: "Living" },
      { x: 70, y: 188, w: 440, h: 70, name: "Garden" },
      { x: 30, y: 270, w: 520, h: 56, name: "Path to the beach" },
    ],
    scenes: [
      {
        id: "upper",
        name: "Upper terrace",
        line: "The top level on its own. The beach stays dark.",
        levels: { "Upper terrace": 45, Living: 8, Garden: 0, "Path to the beach": 0 },
      },
      {
        id: "dinner",
        name: "Dinner",
        line: "Living and garden together. The path to the beach is left out.",
        levels: { "Upper terrace": 12, Living: 40, Garden: 34, "Path to the beach": 0 },
      },
      {
        id: "night",
        name: "Night path",
        line: "Step lights only, and they time out. A sensor does not override this once it is set.",
        levels: { "Upper terrace": 0, Living: 0, Garden: 0, "Path to the beach": 14 },
      },
      {
        id: "off",
        name: "All off",
        line: "Every layer off. The keypad still wins over a sensor.",
        levels: { "Upper terrace": 0, Living: 0, Garden: 0, "Path to the beach": 0 },
      },
    ],
  },
];

export function getVilla(slug: string) {
  return villas.find((villa) => villa.slug === slug);
}

export type SetupItem = {
  id: string;
  title: string;
  detail: string;
};

export type SetupPhase = {
  id: string;
  title: string;
  items: SetupItem[];
};

export const setupPhases: SetupPhase[] = [
  {
    id: "brief",
    title: "Brief",
    items: [
      {
        id: "rooms",
        title: "Name every room used after dark",
        detail: "Including the path from bed to water, and the door the staff use.",
      },
      {
        id: "words",
        title: "Write scenes in the owner’s words",
        detail: "Evening, dinner, late, away. Not channel numbers.",
      },
      {
        id: "who",
        title: "Note who wakes, and who is away",
        detail: "A house with guests programmes differently from a house that is empty in winter.",
      },
    ],
  },
  {
    id: "survey",
    title: "Survey",
    items: [
      {
        id: "job",
        title: "Read the existing job file first",
        detail: "Do not recall a preset until the current logic is understood.",
      },
      {
        id: "lines",
        title: "Count DALI lines, and what is not DALI",
        detail: "Decorative fittings, pumps, blinds, and the odd relay still matter.",
      },
      {
        id: "plates",
        title: "Photograph every keypad",
        detail: "Write what it does today, on the photograph, before anything moves.",
      },
    ],
  },
  {
    id: "map",
    title: "Map",
    items: [
      {
        id: "tree",
        title: "An area tree that matches the walk",
        detail: "If you can walk it, you can find it in the file.",
      },
      {
        id: "names",
        title: "Channels named for the room",
        detail: "Not the drawing reference from three revisions ago.",
      },
      {
        id: "join",
        title: "A join where rooms open",
        detail: "Sliding walls and courts need one preset, not three fights.",
      },
    ],
  },
  {
    id: "programme",
    title: "Programme",
    items: [
      {
        id: "core",
        title: "Arrival, day, evening, night path, all off",
        detail: "Five scenes a guest can trust. The rest is refinement.",
      },
      {
        id: "ramps",
        title: "Ramps long enough that nothing snaps",
        detail: "Twelve seconds is a start. A façade often wants longer.",
      },
      {
        id: "pool",
        title: "Pool and landscape on their own clock",
        detail: "They should go quiet without a person remembering.",
      },
      {
        id: "sensors",
        title: "Sensors that yield to a keypad",
        detail: "Occupancy proposes. The button decides.",
      },
    ],
  },
  {
    id: "prove",
    title: "Prove",
    items: [
      {
        id: "walk",
        title: "Walk at dusk, and again after midnight",
        detail: "Daylight hides a level that is wrong at night.",
      },
      {
        id: "stranger",
        title: "Someone new can find the night path",
        detail: "If it needs a tour, the keypad is wrong.",
      },
      {
        id: "off",
        title: "All-off does only what it should",
        detail: "Security, emergency, and the server cupboard stay out of it.",
      },
    ],
  },
  {
    id: "handover",
    title: "Handover",
    items: [
      {
        id: "file",
        title: "Job file, area list, one-page scene card",
        detail: "The house manager should be able to read the card without the software.",
      },
      {
        id: "owner",
        title: "The owner keeps the file",
        detail: "A copy lives with the studio. The original is theirs.",
      },
      {
        id: "return",
        title: "A return after the first month",
        detail: "Furniture, art, and real evenings always change two scenes.",
      },
    ],
  },
];

export const services: { title: string; text: string }[] = [
  {
    title: "New programmes",
    text: "From a finished shell to a job file: areas, channels, scenes, schedules, and the keypads people will actually touch.",
  },
  {
    title: "A file nobody can open",
    text: "The previous programmer has gone. The house still has to work tonight. Read it, document it, then change only what must change.",
  },
  {
    title: "After the furniture lands",
    text: "Art, tables, and a new curtain track. Scene rewrites once the rooms are real, not as drawn.",
  },
  {
    title: "DALI, and the rest",
    text: "Line faults, driver swaps, and the fittings that were never on DALI. Decorative light can sit beside the functional system when the architecture asks for it.",
  },
  {
    title: "What the owner uses",
    text: "Schedules, sensors, a phone on the house network, and a keypad with fewer buttons than the drawing showed.",
  },
  {
    title: "Handover",
    text: "A file, a scene card, and a person who can explain both. Then a date to come back.",
  },
];
