export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ak-studio-artem.pages.dev"
).replace(/\/$/, "");
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
export const contactDetails = {
  email: "temofy@gmail.com",
  linkedin: "https://www.linkedin.com/in/artem-kolesnikov-49690ab6/",
  github: "https://github.com/ArtemLuty",
  appStoreDeveloper:
    "https://apps.apple.com/us/developer/artem-kolesnikov/id1864616987",
};

export type Shot = {
  src: string;
  alt: string;
  /** phone: framed portrait. wide: landscape game picture. window: desktop app. pad: portrait tablet. */
  kind: "phone" | "wide" | "window" | "pad";
};
export type Project = {
  slug: string;
  title: string;
  /** Short name for tight places. */
  short?: string;
  kind: "Game" | "App";
  state: "live" | "next" | "making";
  tagline: string;
  description: string;
  overview: string[];
  features: { title: string; text: string }[];
  facts: { label: string; value: string }[];
  /** Page colours: ground, text on it, and the colour of its main button. */
  tone: { ground: string; ink: string; button: string; buttonInk: string };
  icon: string;
  hero?: { src: string; alt: string; position?: string };
  shots: Shot[];
  video?: {
    src: string;
    poster: string;
    portrait?: boolean;
    caption: string;
    description: string;
  };
  appStore?: string;
  site?: { href: string; label: string };
  support?: string;
  privacy?: string;
};

const media = (slug: string, name: string | number) =>
  `/media/${slug}/${name}.webp`;
const phone = (slug: string, name: string | number, alt: string): Shot => ({
  src: media(slug, name),
  alt,
  kind: "phone",
});
const wide = (slug: string, name: string | number, alt: string): Shot => ({
  src: media(slug, name),
  alt,
  kind: "wide",
});
const store = (path: string) => `https://apps.apple.com/us/app/${path}`;

export const projects: Project[] = [
  {
    slug: "hollow-2",
    title: "HOLLOW II: The Unlit Choir",
    short: "HOLLOW II",
    kind: "Game",
    state: "next",
    tagline: "Your light is the puzzle.",
    description:
      "The sequel to HOLLOW: The Last Echo, now in 3D. Raise a lantern, cast shadows and walk across them.",
    overview: [
      "The Heartwood sings again, but its light has woken those who live in the dark. When the black wind returns, the tree gives its last flame to Rook, a small keeper with a lantern.",
      "Everything in this forest answers to light. Moss hardens into bridges under it, old lamps wake, and shades keep away. Hang the lantern on a root and the shadow it throws becomes the path.",
    ],
    features: [
      {
        title: "Light you can walk on",
        text: "Place the lantern, look at the shadows, then use them as stairs and bridges.",
      },
      {
        title: "An echo that helps",
        text: "Record a few seconds of yourself and let it hold what you cannot hold alone.",
      },
      {
        title: "49 levels, seven chapters",
        text: "Storms, tides, ice, geysers, thorn ravines and a crystal grotto.",
      },
      {
        title: "18 mazes to plan",
        text: "Two floors each, with a route to work out. Hints are there when you ask for them.",
      },
    ],
    facts: [
      { label: "Status", value: "In testing, not released yet" },
      { label: "Coming to", value: "iPhone, iPad and Mac" },
      { label: "Price", value: "8 levels free, one purchase for the rest" },
      { label: "Made with", value: "Unity" },
    ],
    tone: {
      ground: "#1b1206",
      ink: "#fff6e2",
      button: "#ffd689",
      buttonInk: "#241703",
    },
    icon: "/media/icons/hollow-2.webp",
    hero: {
      src: media("hollow-2", "hero"),
      alt: "Rook, a small keeper with a pale round face, stands in a golden forest under a huge tree with light pouring from its trunk",
      position: "38% 60%",
    },
    shots: [
      wide("hollow-2", "roots", "Rook raises a lantern beside an old lamp in a dark green forest"),
      wide("hollow-2", "crystal", "A blue crystal grotto under a long wooden bridge"),
      wide("hollow-2", "bell", "A bronze bell hangs in a deep red wood"),
      wide("hollow-2", "beam", "A crystal turns lantern light into a long blue beam"),
      wide("hollow-2", "snow", "Long tree shadows cross a snowy clearing by a pool"),
      wide("hollow-2", "mirror", "Lantern light falls across a stone ledge at night"),
      wide("hollow-2", "winter", "A plank walkway high above a winter forest"),
      wide("hollow-2", "deep", "A single lamp glows teal in the deepest part of the wood"),
      wide("hollow-2", "dusk", "An old bell frame and stone lanterns at dusk"),
    ],
    support: "/hollow2/support",
    privacy: "/hollow2/privacy",
  },
  {
    slug: "hollow",
    title: "HOLLOW: The Last Echo",
    short: "HOLLOW",
    kind: "Game",
    state: "live",
    tagline: "Leave a shadow of yourself behind.",
    description:
      "A dark 2D puzzle platformer about a forest that lost its light, and one strange gift: an echo.",
    overview: [
      "Walk a silent forest of silhouettes as a small keeper with a single firefly. Leave an echo of yourself for a few heartbeats: it can stand on a stone while you cross, hold a gate while you run, or draw a watcher’s strike while you slip past.",
      "The Heartwood once kept every home in the forest warm. Then the black wind came, and one by one the windows went dark. Bring the light back.",
    ],
    features: [
      {
        title: "50 handcrafted chapters",
        text: "From a gentle first walk to the last accord, about three to four hours.",
      },
      {
        title: "Puzzles that grow with you",
        text: "Seals that wake in order, crate towers, drowned basins and two-key gates.",
      },
      {
        title: "Three wanderers",
        text: "Play as Rook, Veil or Nim, a dandelion seed that drifts on the wind.",
      },
      {
        title: "Painted storybook",
        text: "An illustrated prologue and ending, and a quiet soundscape made for headphones.",
      },
    ],
    facts: [
      { label: "Plays on", value: "iPhone, iPad and Mac" },
      { label: "Price", value: "8 chapters free, one purchase for the rest" },
      { label: "Languages", value: "7, including English and Ukrainian" },
      { label: "Offline", value: "Yes. No ads, no account" },
    ],
    tone: {
      ground: "#1a2422",
      ink: "#eef2ea",
      button: "#e9e2bf",
      buttonInk: "#1a2422",
    },
    icon: "/media/icons/hollow.webp",
    hero: {
      src: media("hollow", "hero"),
      alt: "A misty forest in silhouette, with a glowing hollow tree, small lit houses and the keeper on a hill",
      position: "70% 60%",
    },
    shots: [
      wide("hollow", 4, "Three spiders hang above a masked wanderer"),
      wide("hollow", 1, "The keeper leaps to a floating ledge with a crate"),
      wide("hollow", 5, "Ledges step down through a grey forest"),
      wide("hollow", 2, "Hanging platforms swing past wooden gallows"),
      wide("hollow", 3, "An echo waits under a spider while the wanderer moves on"),
      wide("hollow", 6, "The last chapter’s long bridge in green mist"),
    ],
    video: {
      src: "/media/hollow/play.mp4",
      poster: media("hollow", "play-poster"),
      caption: "Saws, spiders and one patient echo.",
      description:
        "The keeper crosses a misty forest, leaves echoes on stones, passes saws and spiders and reaches a glowing gate. Silent gameplay footage.",
    },
    appStore: store("hollow-the-last-echo/id6821512143"),
    support: "/hollow/support",
    privacy: "/hollow/privacy",
  },
  {
    slug: "freely",
    title: "Freely",
    kind: "App",
    state: "live",
    tagline: "Music its artists chose to share.",
    description:
      "Hundreds of thousands of Creative Commons tracks and thousands of live radio stations in one dark, quiet player.",
    overview: [
      "Freely plays music that independent artists chose to share. Pick a genre, search as you type, or let a live station do the choosing.",
      "There is no account, no ads and no tracking. Your library and history stay on your device, and every track shows its license.",
    ],
    features: [
      {
        title: "19 genres",
        text: "From lo-fi and jazz to techno and classical, with trending and all-time charts.",
      },
      {
        title: "Live radio",
        text: "Thousands of stations, by genre or by name.",
      },
      {
        title: "A real player",
        text: "Background playback, an editable queue, shuffle, repeat, speed and a sleep timer.",
      },
      {
        title: "Easy on mobile data",
        text: "Data saver keeps streaming light when you are away from Wi-Fi.",
      },
    ],
    facts: [
      { label: "Plays on", value: "iPhone" },
      { label: "Price", value: "Free, no ads" },
      { label: "Music from", value: "Jamendo and Radio Browser" },
      { label: "Made with", value: "Flutter" },
    ],
    tone: {
      ground: "#ff9d5c",
      ink: "#2a1206",
      button: "#2a1206",
      buttonInk: "#fff3ea",
    },
    icon: "/media/icons/freely.webp",
    shots: [
      phone("freely", 2, "Full-screen player with artwork and controls"),
      phone("freely", 1, "Freely home screen with a track playing"),
      phone("freely", 3, "Explore screen with genre cards"),
    ],
    appStore: store("freely-free-music-radio/id6761748615"),
    privacy: "https://freely-music.pages.dev/privacy",
    support: "https://freely-music.pages.dev/support",
  },
  {
    slug: "afterself",
    title: "AFTERSELF",
    kind: "Game",
    state: "live",
    tagline: "Outrun your own ghosts.",
    description:
      "Grab three orbs in fifteen seconds. The path you just ran comes back as a ghost.",
    overview: [
      "Every round you finish returns as a ghost and replays your moves exactly. Round two has one. Round ten is a swarm of your own mistakes.",
      "It takes one thumb: touch anywhere and drag. The daily challenge gives everyone in the world the same run.",
    ],
    features: [
      {
        title: "You are the enemy",
        text: "Every past run replays at the same time, move for move.",
      },
      {
        title: "Twists on the way",
        text: "Dashes, pulse mines, walls that close in, and gold orbs that rewind every ghost.",
      },
      {
        title: "Share the poster",
        text: "Each run becomes a neon drawing of every trail you made.",
      },
      {
        title: "Comfortable for more eyes",
        text: "Colour-blind palette, reduced motion and adjustable interface size.",
      },
    ],
    facts: [
      { label: "Plays on", value: "iPhone and iPad" },
      { label: "Price", value: "Free, no ads" },
      { label: "Languages", value: "English and Ukrainian" },
      { label: "Made with", value: "Godot" },
    ],
    tone: {
      ground: "#0c0718",
      ink: "#f4efff",
      button: "#3ddcff",
      buttonInk: "#04141a",
    },
    icon: "/media/icons/afterself.webp",
    shots: [
      phone("afterself", 1, "Round eleven, with neon ghost trails crossing the arena"),
      phone("afterself", 3, "A gold orb rewinds every ghost"),
      phone("afterself", 2, "Round two, with the first ghost"),
      phone("afterself", 5, "AFTERSELF main menu"),
      phone("afterself", 4, "Run over: caught by yourself in round eight"),
    ],
    video: {
      src: "/media/afterself/play.mp4",
      poster: media("afterself", "play-poster"),
      portrait: true,
      caption: "Every path comes back.",
      description:
        "A glowing player collects orbs in a neon arena while colourful ghosts replay earlier movements. Silent gameplay footage.",
    },
    appStore: store("afterself/id6822606708"),
    support: "https://artemluty.github.io/afterself-support/",
  },
  {
    slug: "kliniq",
    title: "Kliniq by Brothers Lab",
    short: "Kliniq",
    kind: "App",
    state: "live",
    tagline: "The whole clinic day on one screen.",
    description:
      "Clients, appointments, rooms and payments in one shared workspace for clinic teams.",
    overview: [
      "Kliniq is used in clinics every day. The front desk books, the doctor opens the visit, and the payment lands in the same record.",
      "You can open the demo without an account. It uses made-up patients and forgets every change when you leave.",
    ],
    features: [
      {
        title: "Schedule by room and doctor",
        text: "See the day by clinic, team member or cabinet, and follow each visit’s status.",
      },
      {
        title: "One client record",
        text: "Contacts, history, notes and files together, within each person’s permissions.",
      },
      {
        title: "Money in the same place",
        text: "Invoices, payments, balances and expenses, visible by staff role.",
      },
      {
        title: "Team chat",
        text: "Messages for the clinic, next to the work they are about.",
      },
    ],
    facts: [
      { label: "Works on", value: "iPhone, iPad, Mac and web" },
      { label: "Access", value: "Clinic account, or open demo" },
      { label: "Languages", value: "English and Ukrainian" },
      { label: "Made with", value: "Flutter and Firebase" },
    ],
    tone: {
      ground: "#5468ee",
      ink: "#ffffff",
      button: "#ffffff",
      buttonInk: "#24317f",
    },
    icon: "/media/icons/kliniq.webp",
    shots: [
      { src: media("kliniq", "mac-3"), alt: "Calendar with two rooms side by side, demo data", kind: "window" },
      phone("kliniq", "phone-1", "Today’s schedule on iPhone, demo data"),
      { src: media("kliniq", "mac-2"), alt: "Patient record on Mac, demo data", kind: "window" },
      { src: media("kliniq", "ipad-2"), alt: "Patient list and record on iPad, demo data", kind: "pad" },
      phone("kliniq", "phone-3", "Calendar on iPhone, demo data"),
    ],
    appStore: store("kliniq-by-brothers-lab/id6826942369"),
    site: { href: "https://clinic-flow-c68dd.web.app/kliniq/", label: "Kliniq website" },
  },
  {
    slug: "shadow-cat",
    title: "Shadow Cat: Night Sneak",
    short: "Shadow Cat",
    kind: "Game",
    state: "live",
    tagline: "Stay dark. Bring the kittens home.",
    description:
      "A cosy stealth game about a black cat, a night city and every light you have to avoid.",
    overview: [
      "Street lamps, torches, headlights and neon signs all cast real shadows, and shadows are the only safe place. Stay in the light too long and you are spotted.",
      "Rescued kittens trail behind you in a little line. The more you save, the harder it is to keep everyone hidden.",
    ],
    features: [
      {
        title: "58 levels, seven chapters",
        text: "Old Town, the docks, the railway, a thunderstorm and downtown.",
      },
      {
        title: "Change the light",
        text: "Cut the power at fuse boxes or push crates to make your own shadows.",
      },
      {
        title: "Your finger stays out of the way",
        text: "Touch anywhere and slide. Let go and the cat freezes.",
      },
      {
        title: "Plays offline",
        text: "Crickets, rain and 12 languages. No ads.",
      },
    ],
    facts: [
      { label: "Plays on", value: "iPhone" },
      { label: "Price", value: "8 levels free, one purchase for the rest" },
      { label: "Languages", value: "12" },
      { label: "Made with", value: "TypeScript and Canvas" },
    ],
    tone: {
      ground: "#1d1a4d",
      ink: "#f5f1ff",
      button: "#ffc562",
      buttonInk: "#2b1a02",
    },
    icon: "/media/icons/shadow-cat.webp",
    shots: [
      phone("shadow-cat", 4, "The cat slips between police lights downtown"),
      phone("shadow-cat", 2, "Night market with striped awnings and a guard’s torch"),
      phone("shadow-cat", 3, "Lightning throws long shadows during a thunderstorm"),
      phone("shadow-cat", 1, "Shadow Cat title screen with a full moon"),
      phone("shadow-cat", 5, "Spotted at the crossroads"),
    ],
    video: {
      src: "/media/shadow-cat/play.mp4",
      poster: media("shadow-cat", "play-poster"),
      portrait: true,
      caption: "One lamp at a time.",
      description:
        "A black cat moves between pools of lamplight on a cobbled street and finds the first kitten. Silent gameplay footage.",
    },
    appStore: store("shadow-cat-night-sneak/id6824620192"),
  },
  {
    slug: "snake-reflex",
    title: "Snake Reflex",
    kind: "Game",
    state: "live",
    tagline: "You know the rules. It gets faster.",
    description:
      "Classic Snake rebuilt around speed, daily runs and a world leaderboard.",
    overview: [
      "The board is familiar. The pace is not: every step up in difficulty asks for a quicker thumb and a calmer head.",
      "Daily runs give everyone the same conditions, and the leaderboard shows how you did against the world.",
    ],
    features: [
      { title: "Difficulty that builds", text: "The board speeds up step by step." },
      { title: "World leaderboard", text: "One live list for every player." },
      { title: "Daily challenge", text: "The same run for everyone, once a day." },
      { title: "Works offline", text: "The board is always there, signal or not." },
    ],
    facts: [
      { label: "Plays on", value: "iPhone" },
      { label: "Price", value: "Free" },
      { label: "Category", value: "Arcade" },
      { label: "Made with", value: "Flutter and Firebase" },
    ],
    tone: {
      ground: "#8fe03a",
      ink: "#0c2405",
      button: "#0c2405",
      buttonInk: "#efffdc",
    },
    icon: "/media/icons/snake-reflex.webp",
    shots: [
      phone("snake-reflex", 1, "A rainbow snake on the board with on-screen controls"),
    ],
    appStore: store("snake-reflex/id6757111938"),
  },
  {
    slug: "pupwhistle",
    title: "PupWhistle",
    kind: "App",
    state: "live",
    tagline: "The same cue, every single time.",
    description:
      "A dog whistle with ready-made training cues and room for your own.",
    overview: [
      "Dogs learn from cues that never change. PupWhistle plays the same tone and the same pattern for Sit, Stay, Come and Quiet, and saves the ones you make yourself.",
      "Test mode plays a version you can hear, so you know what your dog is about to.",
    ],
    features: [
      { title: "Four cues to start", text: "Sit, Stay, Come and Quiet, each with its own pattern." },
      { title: "Make your own", text: "Set the frequency and pulse, then save it as a command." },
      { title: "Tuned to size", text: "Presets for small, medium and big dogs." },
      { title: "Test mode", text: "An audible preview before you train." },
    ],
    facts: [
      { label: "Works on", value: "iPhone" },
      { label: "Price", value: "Free" },
      { label: "Category", value: "Lifestyle" },
      { label: "Made with", value: "Flutter" },
    ],
    tone: {
      ground: "#ff6a2b",
      ink: "#2b0d00",
      button: "#2b0d00",
      buttonInk: "#fff0e8",
    },
    icon: "/media/icons/pupwhistle.webp",
    shots: [
      phone("pupwhistle", 1, "PupWhistle with the Sit cue ready to play"),
      phone("pupwhistle", 2, "Dog size presets and manual frequency"),
    ],
    appStore: store("pupwhistle/id6773967725"),
  },
  {
    slug: "tap-dodge",
    title: "Tap Dodge: Reflex",
    short: "Tap Dodge",
    kind: "Game",
    state: "live",
    tagline: "One tap. Next lane. Keep breathing.",
    description:
      "A neon arcade game about switching lanes a moment before it is too late.",
    overview: [
      "Obstacles fall, you change lanes, the waves get denser. Easy gives you two lanes, Medium three, and Hard adds waves and bonus events.",
      "Every fifty obstacles the level goes up, with bonus rounds and calm breaks in between.",
    ],
    features: [
      { title: "Three difficulties", text: "Two lanes, three lanes, or full waves." },
      { title: "Combos", text: "Clean runs multiply your score by two, then three." },
      { title: "Bonus rounds", text: "Special waves break up the rhythm." },
      { title: "Haptics", text: "Every dodge lands in your hand." },
    ],
    facts: [
      { label: "Plays on", value: "iPhone" },
      { label: "Price", value: "Free, no ads" },
      { label: "Category", value: "Arcade" },
      { label: "Made with", value: "Flutter" },
    ],
    tone: {
      ground: "#6b3df5",
      ink: "#ffffff",
      button: "#ffffff",
      buttonInk: "#2c1180",
    },
    icon: "/media/icons/tap-dodge.webp",
    shots: [
      phone("tap-dodge", 1, "Tap Dodge start menu with three difficulties"),
      phone("tap-dodge", 2, "A glowing ball waits as blocks fall down three lanes"),
    ],
    appStore: store("tap-dodge-reflex/id6757133605"),
  },
  {
    slug: "aether-lexicon",
    title: "Aether Lexicon",
    kind: "Game",
    state: "live",
    tagline: "One hidden word at a time.",
    description:
      "A word puzzle for quiet evenings, with levels that ask for a little more each time.",
    overview: [
      "Each level hides one English word. You get its topic, a handful of letters and three hints. Early words are short and friendly. Later ones take a second look.",
      "A quick, clean answer earns three stars. It works offline too.",
    ],
    features: [
      { title: "200 levels", text: "Solve one to unlock the next." },
      { title: "Words by topic", text: "Every word comes with a theme and its length." },
      { title: "Three hints, three lives", text: "Enough help to get past a stubborn word." },
      { title: "Plays offline", text: "Good on a plane or a train." },
    ],
    facts: [
      { label: "Plays on", value: "iPhone" },
      { label: "Price", value: "Free" },
      { label: "Category", value: "Word" },
      { label: "Made with", value: "Flutter" },
    ],
    tone: {
      ground: "#102a4c",
      ink: "#eaf6ff",
      button: "#6fd6ff",
      buttonInk: "#04203a",
    },
    icon: "/media/icons/aether-lexicon.webp",
    shots: [
      phone("aether-lexicon", 1, "The word CAT half built from letter tiles"),
      phone("aether-lexicon", 2, "Aether Lexicon main menu"),
      phone("aether-lexicon", 3, "Level complete with three stars"),
    ],
    appStore: store("aether-lexicon/id6761136022"),
  },
  {
    slug: "ashveil",
    title: "ASHVEIL",
    kind: "Game",
    state: "making",
    tagline: "Raise a company. Hold a dying realm.",
    description:
      "A dark-fantasy strategy RPG with a realm to explore and turn-based battles to survive.",
    overview: [
      "Lead a small company across a realm of ruins and embers. Capture sites, raise the old halls, and choose who fights in the front row.",
      "There are five factions, leaders who grow from battle to battle, and a campaign told in linked chapters.",
    ],
    features: [
      { title: "A realm to read", text: "Explore, take sites and decide where the next day goes." },
      { title: "Two-row battles", text: "Position matters: the front row shields those behind it." },
      { title: "Halls and spells", text: "Rebuild the capital, recruit, and research a grimoire." },
      { title: "Two languages", text: "English and Ukrainian from the start." },
    ],
    facts: [
      { label: "Status", value: "In active development" },
      { label: "Planned for", value: "Mac and Windows" },
      { label: "Genre", value: "Strategy RPG" },
      { label: "Made with", value: "Godot" },
    ],
    tone: {
      ground: "#170d09",
      ink: "#f7e9d8",
      button: "#f0a24b",
      buttonInk: "#241003",
    },
    icon: "",
    hero: {
      src: media("ashveil", "hero"),
      alt: "A hooded company looks across a valley at a citadel, with an army and burning rivers below",
      position: "72% 40%",
    },
    shots: [
      wide("ashveil", 2, "Two companies fight in the burning Cinder Cathedral"),
      wide("ashveil", 1, "The realm map with roads, forests and sites"),
      wide("ashveil", 4, "A battle in the ruined Oath Hall"),
      wide("ashveil", 6, "The Cinder Ring, a realm cut by lava"),
      wide("ashveil", 5, "The veiled grimoire with its spells"),
    ],
    video: {
      src: "/media/ashveil/play.mp4",
      poster: media("ashveil", "play-poster"),
      caption: "Every turn costs something.",
      description:
        "Two companies trade blows in the Cinder Cathedral while the chronicle records each action. Silent footage from a development build.",
    },
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
export const live = projects.filter((p) => p.state === "live");
export const isExternal = (href: string) => href.startsWith("http");
