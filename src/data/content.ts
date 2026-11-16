// All copy for the site lives here. Every user-facing string has an English
// and a Mongolian version: { en, mn }. Edit freely — the UI picks it up.

export type Lang = "en" | "mn";
export type L = { en: string; mn: string };
export type Text = L | string;

export type CoverVariant =
  | "boxes"
  | "chat"
  | "phone"
  | "calendar"
  | "booking"
  | "polaroid"
  | "posts"
  | "chart"
  | "map"
  | "code"
  | "dashboard"
  | "components"
  | "browser"
  | "pay";

export type Project = {
  slug: string;
  title: Text;
  kind: "product" | "professional";
  category: L;
  year?: string;
  org?: string;
  role: L;
  tagline: L;
  concept: L;
  highlights: L[];
  stack: string[];
  url?: string;
  repo?: string;
  cover: CoverVariant;
  /** [primary, secondary, deep background] */
  palette: [string, string, string];
  glyph: string;
};

export const profile = {
  name: { en: "Tuvshin-Ochir Gansoyol", mn: "Гансоёлын Түвшин-Очир" } as L,
  first: "Tuvshin-Ochir",
  initials: "TG",
  role: { en: "Full-Stack Developer", mn: "Full-Stack хөгжүүлэгч" } as L,
  location: { en: "Ulaanbaatar, Mongolia", mn: "Улаанбаатар, Монгол" } as L,
  coords: "47.92° N · 106.92° E",
  email: "tuvshu.soyl@gmail.com",
  phone: "+976 8019 6891",
  phoneHref: "tel:+97680196891",
  github: "https://github.com/Tuvshin-ochir",
  githubHandle: "Tuvshin-ochir",
  /** Put a photo at /public/me.jpg and set this to "/me.jpg" to show a portrait in About. */
  photo: null as string | null,
};

export const ui = {
  nav: {
    about: { en: "About", mn: "Тухай" },
    work: { en: "Work", mn: "Төслүүд" },
    skills: { en: "Skills", mn: "Ур чадвар" },
    contact: { en: "Contact", mn: "Холбоо барих" },
    menu: { en: "Menu", mn: "Цэс" },
    close: { en: "Close", mn: "Хаах" },
  },
  available: { en: "Open to new projects", mn: "Шинэ төсөлд нээлттэй" },
  voyage: {
    fromSun: { en: "from the Sun", mn: "Нарнаас" },
    light: { en: "sunlight takes", mn: "нарны гэрэл" },
    scroll: { en: "Scroll", mn: "Гүйлгэх" },
    launch: { en: "Scroll to launch", mn: "Гүйлгээд хөөрөөрэй" },
    restart: { en: "Back to the Sun", mn: "Нар руу буцах" },
    stops: { en: "Stops", mn: "Зогсоолууд" },
    products: { en: "products", mn: "бүтээгдэхүүн" },
  },
  loader: { en: "Preparing for launch", mn: "Хөөрөхөд бэлдэж байна" },
  hero: {
    eyebrow: { en: "Portfolio — 2026", mn: "Портфолио — 2026" },
    journey: { en: "9 planets · 1 developer", mn: "9 гараг · 1 хөгжүүлэгч" },
    roleLine1: { en: "Full-stack", mn: "Full-stack" },
    roleLine2: { en: "developer", mn: "хөгжүүлэгч" },
    intro: {
      en: "I design and build web products end-to-end — from pixel-perfect interfaces to the APIs, queues and databases behind them.",
      mn: "Би вэб бүтээгдэхүүнийг эхнээс нь дуустал бүтээдэг — нарийн боловсруулсан интерфэйсээс эхлээд түүний ард ажиллах API, дараалал, өгөгдлийн сан хүртэл.",
    },
    scroll: { en: "Scroll to launch", mn: "Гүйлгээд хөөрөөрэй" },
  },
  about: {
    label: { en: "About", mn: "Миний тухай" },
    statement: {
      en: "I'm a full-stack developer from Ulaanbaatar who turns complex ideas into fast, reliable products. For over four years I've shipped national map platforms, fintech portals and my own SaaS — and I care as much about the logic behind a button as the button itself.",
      mn: "Би нарийн төвөгтэй санааг хурдан, найдвартай бүтээгдэхүүн болгодог Улаанбаатарын full-stack хөгжүүлэгч. Дөрвөн жилээс илүү хугацаанд үндэсний газрын зургийн платформ, санхүүгийн портал, өөрийн SaaS бүтээгдэхүүнүүдийг хийж гаргасан — товчлуурын дизайнд ч, түүний ард ажиллах логикт ч адилхан анхаардаг.",
    },
    stats: [
      { value: 4, suffix: "+", label: { en: "Years building for the web", mn: "Жил вэб хөгжүүлэлтэд" } },
      { value: 22, suffix: "", label: { en: "Projects shipped & in progress", mn: "Хийсэн болон хийж буй төсөл" } },
      { value: 2, suffix: "", label: { en: "Companies", mn: "Компани" } },
      { value: 35, suffix: "+", label: { en: "Technologies in the toolbox", mn: "Технологи эзэмшсэн" } },
    ],
    principles: [
      {
        icon: "shield",
        title: { en: "Disciplined", mn: "Сахилга баттай" },
        body: {
          en: "I served in the military. It shaped how I work: own the task, finish what I start, and stay calm when production is on fire.",
          mn: "Би цэргийн алба хаасан. Энэ нь миний ажлын хэв маягийг тодорхойлсон: даалгавраа бүрэн хариуцах, эхэлсэн ажлаа дуусгах, production дээр асуудал гарахад тайван байх.",
        },
      },
      {
        icon: "spark",
        title: { en: "Self-taught", mn: "Бие даан суралцсан" },
        body: {
          en: "I taught myself to code and built my own way of learning along the way — it lets me pick up hard concepts fast and go deep when it matters.",
          mn: "Би програмчлалыг бие даан сурч, өөрийн гэсэн суралцах аргачлалтай болсон — энэ нь хэцүү ойлголтыг хурдан эзэмшиж, шаардлагатай үед гүнзгий судлах боломж олгодог.",
        },
      },
      {
        icon: "stack",
        title: { en: "End-to-end", mn: "Эхнээс нь дуустал" },
        body: {
          en: "Interface, API, database, deploy. I'm comfortable owning a feature from the first sketch to the production dashboard.",
          mn: "Интерфэйс, API, өгөгдлийн сан, deploy. Нэг функцийг анхны санаанаас нь production хүртэл бүрэн хариуцаж чадна.",
        },
      },
    ],
  },
  principles: {
    label: { en: "Principles", mn: "Зарчим" },
    title: { en: "How I work", mn: "Би хэрхэн ажилладаг вэ" },
  },
  experience: {
    label: { en: "Experience", mn: "Туршлага" },
    title: { en: "Where I've been building", mn: "Миний бүтээсэн газрууд" },
  },
  work: {
    label: { en: "Selected products", mn: "Онцлох бүтээгдэхүүн" },
    title: { en: "Things I build", mn: "Миний бүтээдэг зүйлс" },
    intro: {
      en: "Products I design and build end-to-end — architecture, database, payments, AI and the last pixel. Open any card to read the concept.",
      mn: "Архитектур, өгөгдлийн сан, төлбөр, AI-аас эхлээд сүүлийн пиксел хүртэл бүрэн бүтээсэн бүтээгдэхүүнүүд. Картыг нээж концепцийг нь уншаарай.",
    },
    open: { en: "Read the concept", mn: "Концепц унших" },
    drag: { en: "Scroll", mn: "Гүйлгэх" },
    endTitle: { en: "More on GitHub", mn: "GitHub дээр илүү ихийг" },
    endBody: {
      en: "Source code, commits and work in progress.",
      mn: "Эх код, commit-ууд, хийгдэж буй ажлууд.",
    },
  },
  index: {
    label: { en: "Professional work", mn: "Мэргэжлийн ажлууд" },
    title: { en: "Shipped for companies & clients", mn: "Компани, харилцагчдад зориулж хийсэн" },
    colProject: { en: "Project", mn: "Төсөл" },
    colType: { en: "Type", mn: "Төрөл" },
    colOrg: { en: "Org", mn: "Байгууллага" },
  },
  skills: {
    label: { en: "Toolbox", mn: "Ур чадвар" },
    title: { en: "The stack I think in", mn: "Миний ашигладаг технологиуд" },
    intro: {
      en: "Front-end craft, back-end architecture and the infrastructure that keeps it all running.",
      mn: "Front-end ур чадвар, back-end архитектур, бүгдийг тасралтгүй ажиллуулдаг дэд бүтэц.",
    },
    languages: { en: "Languages", mn: "Хэл" },
    interests: { en: "Interests", mn: "Сонирхол" },
  },
  offscreen: {
    label: { en: "Off screen", mn: "Дэлгэцнээс гадуур" },
    title: { en: "Life beyond the screen", mn: "Дэлгэцнээс гадуурх амьдрал" },
    intro: {
      en: "When the laptop closes: the languages I speak and what keeps me moving.",
      mn: "Компьютерээ хаасны дараа: миний ярьдаг хэлнүүд, намайг урагшлуулдаг зүйлс.",
    },
  },
  ochir: {
    label: { en: "The name", mn: "Нэр" },
    title: { en: "It rains diamonds on Neptune", mn: "Далайн ван дээр алмаз бороо ордог" },
    body: {
      en: "Deep inside Neptune the pressure is so high that carbon is squeezed into diamond — scientists think it falls as diamond rain. My name works the same way: Tuvshin means “calm”, Ochir means “diamond”. Stay calm under pressure, keep cutting until it shines — that's how I like to build software.",
      mn: "Далайн вангийн гүнд даралт маш өндөр тул нүүрстөрөгч шахагдаж алмаз болдог — эрдэмтэд үүнийг алмаз бороо болж ордог гэж үздэг. Миний нэр ч яг үүн шиг: Түвшин гэдэг «тайван», Очир гэдэг «алмаз». Даралт дор тайван байж, гялалзтал нь өнгөлөх — би программ хангамжийг ингэж бүтээх дуртай.",
    },
    term: { en: "Ochir", mn: "Очир" },
    definition: {
      en: "noun — diamond; from Sanskrit vajra: the unbreakable, the clear.",
      mn: "нэр үг — алмаз; санскритын «важра»: хугаршгүй, тунгалаг.",
    },
    gem: { en: "The gem from the start of the journey is my name.", mn: "Аяллын эхэнд харсан эрдэнийн чулуу бол миний нэр." },
  },
  contact: {
    label: { en: "Contact", mn: "Холбоо барих" },
    line1: { en: "Let's build", mn: "Хамтдаа" },
    line2: { en: "something", mn: "гайхалтай зүйл" },
    line3: { en: "brilliant.", mn: "бүтээе." },
    body: {
      en: "Have a product in mind, a team that needs a full-stack developer, or just want to say hi? My inbox is open.",
      mn: "Бүтээгдэхүүний санаа байна уу, full-stack хөгжүүлэгч хэрэгтэй баг уу, эсвэл зүгээр л мэндлэх үү? Надад бичээрэй.",
    },
    copy: { en: "Copy", mn: "Хуулах" },
    copied: { en: "Copied!", mn: "Хуулсан!" },
    write: { en: "Write", mn: "Бичих" },
  },
  footer: {
    built: { en: "Built with Next.js, Three.js & GSAP", mn: "Next.js, Three.js, GSAP ашиглан бүтээв" },
    textures: { en: "Planet maps: Solar System Scope · CC BY 4.0", mn: "Гарагийн зураг: Solar System Scope · CC BY 4.0" },
    top: { en: "Back to top", mn: "Дээш буцах" },
    local: { en: "Local time", mn: "Орон нутгийн цаг" },
  },
  modal: {
    role: { en: "Role", mn: "Үүрэг" },
    year: { en: "Year", mn: "Он" },
    type: { en: "Type", mn: "Төрөл" },
    org: { en: "Organization", mn: "Байгууллага" },
    concept: { en: "Concept", mn: "Концепц" },
    highlights: { en: "Highlights", mn: "Онцлог" },
    stack: { en: "Stack", mn: "Технологи" },
    visit: { en: "Visit site", mn: "Сайт үзэх" },
    code: { en: "Source code", mn: "Эх код" },
    prev: { en: "Previous", mn: "Өмнөх" },
    next: { en: "Next", mn: "Дараах" },
    close: { en: "Close", mn: "Хаах" },
  },
} as const;

// The site is a voyage from the Sun out to Pluto — one stop per section.
// `auNum` drives the distance ruler; `section` is what you find at that stop.
export type Stop = { name: L; color: string; au: string; auNum: number; size: string; fact: L; section: L };

export const journey: Stop[] = [
  { name: { en: "The Sun", mn: "Нар" }, color: "#ffb35c", au: "0 AU", auNum: 0, size: "1 392 700 km", fact: { en: "Holds 99.86% of the Solar System's mass", mn: "Нарны аймгийн массын 99.86% нь Нар" }, section: { en: "Start", mn: "Эхлэл" } },
  { name: { en: "Mercury", mn: "Буд" }, color: "#b9b1a6", au: "0.39 AU", auNum: 0.39, size: "4 879 km", fact: { en: "A year here lasts just 88 days", mn: "Энд нэг жил ердөө 88 хоног" }, section: { en: "About", mn: "Миний тухай" } },
  { name: { en: "Venus", mn: "Сугар" }, color: "#e8c27a", au: "0.72 AU", auNum: 0.72, size: "12 104 km", fact: { en: "A day here is longer than its year", mn: "Энд нэг өдөр нь нэг жилээсээ урт" }, section: { en: "Principles", mn: "Зарчим" } },
  { name: { en: "Earth", mn: "Дэлхий" }, color: "#5fa8ff", au: "1.00 AU", auNum: 1, size: "12 742 km", fact: { en: "Home — 47.92° N, 106.92° E", mn: "Гэр — 47.92° N, 106.92° E" }, section: { en: "Experience", mn: "Туршлага" } },
  { name: { en: "Mars", mn: "Ангараг" }, color: "#e0623a", au: "1.52 AU", auNum: 1.52, size: "6 779 km", fact: { en: "Olympus Mons is 2.5× taller than Everest", mn: "Олимп уул Эверестээс 2.5 дахин өндөр" }, section: { en: "Products", mn: "Бүтээгдэхүүн" } },
  { name: { en: "Jupiter", mn: "Бархасбадь" }, color: "#d9a877", au: "5.20 AU", auNum: 5.2, size: "139 820 km", fact: { en: "Over 1 300 Earths would fit inside", mn: "Дотор нь 1 300 гаруй Дэлхий багтана" }, section: { en: "Professional work", mn: "Мэргэжлийн ажил" } },
  { name: { en: "Saturn", mn: "Санчир" }, color: "#e6d29a", au: "9.54 AU", auNum: 9.54, size: "116 460 km", fact: { en: "Light enough to float on water", mn: "Усан дээр хөвөх хэмжээний хөнгөн" }, section: { en: "Toolbox", mn: "Ур чадвар" } },
  { name: { en: "Uranus", mn: "Тэнгэрийн ван" }, color: "#9fe3ea", au: "19.2 AU", auNum: 19.2, size: "50 724 km", fact: { en: "It rolls around the Sun on its side", mn: "Нарыг хажуугаараа эргэлдэн тойрдог" }, section: { en: "Off screen", mn: "Дэлгэцнээс гадуур" } },
  { name: { en: "Neptune", mn: "Далайн ван" }, color: "#4f7cff", au: "30.1 AU", auNum: 30.1, size: "49 244 km", fact: { en: "Scientists think it rains diamonds here", mn: "Энд алмаз бороо ордог гэж эрдэмтэд үздэг" }, section: { en: "The name", mn: "Нэр" } },
  { name: { en: "Pluto", mn: "Плутон" }, color: "#d8b99a", au: "39.5 AU", auNum: 39.5, size: "2 377 km", fact: { en: "Its heart is a glacier of nitrogen ice", mn: "Зүрх нь азотын мөсөн гол" }, section: { en: "Contact", mn: "Холбоо барих" } },
];

export const experience: {
  period: L;
  role: L;
  org: L;
  body: L;
  tags: string[];
}[] = [
  {
    period: { en: "Oct 2024 — Present", mn: "2024.10 — Одоо" },
    role: { en: "Developer", mn: "Хөгжүүлэгч" },
    org: { en: "Simple BBSB", mn: "Симпл ББСБ" },
    body: {
      en: "Building the customer-facing website and internal products for a non-bank financial institution — Simple.mn, the Employee Portal and the Merchant Portal.",
      mn: "Банк бус санхүүгийн байгууллагын харилцагчийн вэб сайт болон дотоод системүүдийг хөгжүүлж байна — Simple.mn, Ажилтны портал, Мерчант портал.",
    },
    tags: ["Simple.mn", "Employee Portal", "Merchant Portal"],
  },
  {
    period: { en: "Aug 2021 — Oct 2024", mn: "2021.08 — 2024.10" },
    role: { en: "Front-End Developer", mn: "Front-End хөгжүүлэгч" },
    org: { en: "ICT Group JSC", mn: "ICT Group ХК" },
    body: {
      en: "Three years building interfaces for large public and enterprise platforms — interactive maps, an API developer hub, billing and admin systems — plus a shared design system used across products.",
      mn: "Төрийн болон томоохон байгууллагуудын платформд интерактив газрын зураг, API хөгжүүлэгчийн портал, төлбөр тооцоо, админ системүүдийн интерфэйс хөгжүүлж, бүтээгдэхүүн хооронд ашиглагдах дизайн системийг бүтээсэн гурван жил.",
    },
    tags: ["React", "Next.js", "TypeScript", "Design System"],
  },
  {
    period: { en: "Ongoing", mn: "Үргэлжилж буй" },
    role: { en: "Independent builder", mn: "Бие даасан бүтээгч" },
    org: { en: "Own products", mn: "Өөрийн бүтээгдэхүүн" },
    body: {
      en: "Designing and shipping my own products end-to-end: an AI chatbot SaaS, a licensed rewards platform, cross-border commerce, booking systems and more.",
      mn: "Өөрийн бүтээгдэхүүнүүдийг санаанаас нь эхлээд бүрэн хийж гаргадаг: AI чатбот SaaS, урамшууллын платформ, Хятадаас бараа захиалах систем, цаг захиалгын систем гэх мэт.",
    },
    tags: ["SaaS", "AI", "Payments", "Mobile"],
  },
  {
    period: { en: "Before code", mn: "Кодоос өмнө" },
    role: { en: "Military service", mn: "Цэргийн алба" },
    org: { en: "Armed Forces of Mongolia", mn: "Монгол Улсын Зэвсэгт хүчин" },
    body: {
      en: "Where I learned discipline, teamwork and how to take responsibility under pressure.",
      mn: "Сахилга бат, багаар ажиллах, дарамт дор хариуцлага хүлээхийг тэндээс сурсан.",
    },
    tags: ["Discipline", "Teamwork"],
  },
];

export const products: Project[] = [
  {
    slug: "shosha",
    title: "Shosha",
    kind: "product",
    category: { en: "Gaming · FinTech", mn: "Тоглоом · Санхүү" },
    year: "2026",
    role: { en: "Full-stack · Architecture", mn: "Full-stack · Архитектур" },
    tagline: {
      en: "Licensed lottery & membership-rewards platform",
      mn: "Лицензтэй сугалаа, гишүүнчлэлийн урамшууллын платформ",
    },
    concept: {
      en: "A next-generation gaming and commerce platform for Mongolia. Mystery boxes, live box battles and engagement mechanics sit on top of a regulated, IFRS-compliant double-entry ledger — so every tögrög is accounted for. It's a clean-room design split into a storefront, an admin app, a realtime service, a ledger service and domain-specific background workers, with a React Native app alongside.",
      mn: "Монголд зориулсан шинэ үеийн тоглоом, худалдааны платформ. Mystery box, шууд явагдах box battle болон оролцоог нэмэгдүүлэх механикууд нь зохицуулалттай, IFRS-д нийцсэн давхар бичилтийн ledger дээр суурилдаг — төгрөг бүр бүртгэлтэй. Storefront, админ, realtime сервис, ledger сервис, домэйн тус бүрийн background worker-уудад хуваагдсан, React Native апптай систем.",
    },
    highlights: [
      {
        en: "Double-entry ledger with IFRS-compliant accounting and a sharded, tamper-evident audit chain",
        mn: "IFRS-д нийцсэн давхар бичилтийн ledger, хуваагдсан, өөрчлөлт илрүүлдэг audit chain",
      },
      {
        en: "Real-time box battles over Socket.io with a dedicated fan-out service",
        mn: "Тусдаа fan-out сервистэй, Socket.io дээр шууд явагдах box battle",
      },
      {
        en: "BullMQ workers split by domain — money, gaming, comms — with heartbeats and metrics",
        mn: "Мөнгө, тоглоом, мэдэгдэл гэсэн домэйнээр хуваагдсан BullMQ worker-ууд, heartbeat ба metrics",
      },
      {
        en: "Hardened security: admin MFA, strict CSP, CSRF guards, per-process Postgres roles",
        mn: "Аюулгүй байдал: админы MFA, хатуу CSP, CSRF хамгаалалт, процесс бүрт тусдаа Postgres эрх",
      },
      {
        en: "Expo / React Native app sharing types and UI packages with the web",
        mn: "Вэбтэй төрөл, UI багцаа хуваалцдаг Expo / React Native апп",
      },
    ],
    stack: ["Next.js 16", "TypeScript", "Turborepo", "Prisma 7", "PostgreSQL 18", "Redis 8", "BullMQ", "Socket.io", "MinIO / S3", "Expo", "Docker"],
    cover: "boxes",
    palette: ["#F2C14E", "#E5484D", "#170d08"],
    glyph: "S",
  },
  {
    slug: "elch",
    title: { en: "Elch", mn: "Элч" },
    kind: "product",
    category: { en: "AI · SaaS", mn: "AI · SaaS" },
    year: "2026",
    role: { en: "Founder · Full-stack", mn: "Үүсгэн байгуулагч · Full-stack" },
    tagline: {
      en: "An AI chatbot that answers your customers 24/7",
      mn: "Харилцагчдад тань 24/7 хариулдаг AI чатбот",
    },
    concept: {
      en: "Elch — 'messenger' in Mongolian — is a SaaS for Mongolian businesses. Connect a Facebook Page, an Instagram account or a website, and an AI agent answers customers like a real teammate, day and night. Signing up with Facebook grants page access in one step; signing up with Instagram connects that account as a channel automatically. Monthly plans are billed through QPay or card with auto-renewal.",
      mn: "Элч бол Монгол бизнесүүдэд зориулсан SaaS. Facebook пэйж, Instagram аккаунт эсвэл вэбсайтаа холбоход AI туслах харилцагчдад жинхэнэ хүн шиг өдөр шөнөгүй хариулна. Facebook-ээр бүртгүүлбэл пэйжийн эрх нэг дор авагдана, Instagram-аар бүртгүүлбэл тэр аккаунт автоматаар суваг болж холбогдоно. Сарын багцыг QPay эсвэл картаар төлж, автоматаар сунгана.",
    },
    highlights: [
      {
        en: "One AI brain across Messenger, Instagram Direct and a website widget",
        mn: "Messenger, Instagram Direct, вэбсайтын виджет — нэг AI тархи",
      },
      {
        en: "Claude-powered replies with structured output for reliable, on-brand answers",
        mn: "Claude дээр суурилсан, structured output-тай найдвартай хариулт",
      },
      {
        en: "Facebook / Instagram OAuth onboarding that wires up channels automatically",
        mn: "Facebook / Instagram-аар бүртгүүлэхэд сувгууд автоматаар холбогдоно",
      },
      {
        en: "Subscriptions with QPay merchant v2 and card auto-renewal",
        mn: "QPay merchant v2 болон картын автомат сунгалттай subscription",
      },
      { en: "Bilingual (MN / EN) multi-page marketing site", mn: "Хоёр хэлтэй (MN / EN) олон хуудастай маркетинг сайт" },
    ],
    stack: ["Next.js 16", "Tailwind CSS 4", "Express 5", "Prisma 7", "PostgreSQL 17", "Claude API", "Meta Graph API", "QPay"],
    repo: "https://github.com/Tuvshin-ochir/elch",
    cover: "chat",
    palette: ["#4C7DFF", "#7CF5C8", "#081020"],
    glyph: "Э",
  },
  {
    slug: "mall",
    title: "mall.",
    kind: "product",
    category: { en: "E-commerce · Mobile", mn: "Цахим худалдаа · Мобайл" },
    year: "2026",
    role: { en: "Full-stack · API & Admin", mn: "Full-stack · API ба Админ" },
    tagline: {
      en: "Order from Taobao, Tmall & 1688 — in one app",
      mn: "Taobao, Tmall, 1688-аас нэг аппаар захиал",
    },
    concept: {
      en: "A cross-border shopping service. The team imports products by link, adds a margin and publishes them; customers order and pay the company in tögrög instead of buying from China directly. The system spans a Flutter mobile app, a role-based admin panel, a company landing site and one REST API with scheduled jobs — exchange rates come straight from the Bank of Mongolia.",
      mn: "Хятадаас бараа захиалах үйлчилгээ. Компани бараагаа линкээр оруулж, үнэ нэмж нийтэлнэ; хэрэглэгч Хятад руу шууд худалдан авалт хийхгүй, компанийн дансанд төгрөгөөр төлж захиална. Систем нь Flutter мобайл апп, эрхийн түвшинтэй админ панель, байгууллагын вэб сайт, cron ажлуудтай нэг REST API-аас бүрдэх ба ханшийг Монголбанкнаас шууд авна.",
    },
    highlights: [
      {
        en: "Six admin roles — super admin, manager, fulfillment, warehouse, finance, support",
        mn: "Зургаан төрлийн админ эрх — супер админ, менежер, гүйцэтгэгч, агуулах, санхүү, дэмжлэг",
      },
      {
        en: "Purchase workflow, category tree and manual product entry with live exchange rates",
        mn: "Худалдан авалтын урсгал, ангиллын мод, ханштай бараа гараар нэмэх",
      },
      {
        en: "OTP phone login; light & dark themes built from a 72-screen Figma design",
        mn: "Утасны OTP нэвтрэлт; 72 дэлгэцтэй Figma дизайнаас гэрэл, харанхуй горим",
      },
      {
        en: "Zod-validated API contract and Playwright e2e tests for the landing site",
        mn: "Zod-оор баталгаажсан API гэрээ, landing сайтад Playwright e2e тест",
      },
      {
        en: "Dockerised and deployed on Railway: Postgres, API, admin and landing",
        mn: "Docker-жуулсан, Railway дээр: Postgres, API, админ, landing",
      },
    ],
    stack: ["Flutter", "Next.js 15", "shadcn/ui", "TanStack Query", "Express 5", "Prisma", "PostgreSQL 16", "Zod", "Docker", "Railway"],
    cover: "phone",
    palette: ["#245BFF", "#F45DB4", "#0b0b26"],
    glyph: "m",
  },
  {
    slug: "page-studio",
    title: "Page Studio",
    kind: "product",
    category: { en: "AI · Social media", mn: "AI · Сошиал медиа" },
    year: "2026",
    role: { en: "Full-stack", mn: "Full-stack" },
    tagline: {
      en: "Run Facebook & Instagram from one AI studio",
      mn: "Facebook, Instagram-аа нэг AI студиэс удирд",
    },
    concept: {
      en: "A control room for social media managers. Type a topic and Claude writes separate copy for Facebook and Instagram, suggests hashtags and designs the image. Publish posts and stories instantly or on a schedule, generate a 7, 14 or 30-day content plan, and boost posts with budget, age, gender and country targeting — then watch the results.",
      mn: "Сошиал менежерүүдэд зориулсан удирдлагын төв. Сэдвээ бичихэд Claude Facebook, Instagram-д тусад нь текст, хэштег, зурган дизайныг гаргана. Пост, стори-г шууд эсвэл хуваарьтай нийтэлж, 7, 14, 30 хоногийн контент төлөвлөгөө гаргаж, төсөв, нас, хүйс, улсаар бүүст хийгээд үр дүнг нь хянана.",
    },
    highlights: [
      {
        en: "AI copy tailored per platform, plus hashtags and image design",
        mn: "Платформ бүрт тохирсон AI текст, хэштег, зургийн дизайн",
      },
      { en: "Posts & stories to Facebook and Instagram — now or scheduled", mn: "Facebook, Instagram руу пост ба стори — шууд эсвэл хуваарьтай" },
      { en: "AI content calendar for 7, 14 or 30 days", mn: "7, 14, 30 хоногийн AI контент календарь" },
      {
        en: "Boost campaigns with targeting, live results and a stop switch",
        mn: "Таргеттай бүүст, үр дүнгийн хяналт, зогсоох удирдлага",
      },
      {
        en: "Next.js UI and Express API + scheduler in a single process on one port",
        mn: "Next.js UI болон Express API, scheduler нэг процесс, нэг порт дээр",
      },
    ],
    stack: ["Next.js", "React", "Express", "Node.js 22", "Claude API", "Meta Graph API", "Scheduler"],
    cover: "calendar",
    palette: ["#1877F2", "#E1306C", "#0d0a1c"],
    glyph: "P",
  },
  {
    slug: "shaman-booking",
    title: { en: "Shaman Booking", mn: "Бөөгийн цаг захиалга" },
    kind: "product",
    category: { en: "Booking · Payments", mn: "Захиалга · Төлбөр" },
    year: "2026",
    role: { en: "Full-stack · Design", mn: "Full-stack · Дизайн" },
    tagline: {
      en: "Online booking with QPay, SMS and a living sky",
      mn: "QPay, SMS, амьд тэнгэртэй онлайн цаг захиалга",
    },
    concept: {
      en: "A mobile-first booking site for a shaman's consultations and rituals. Clients pick a service, a free day and a free slot, then pay with QPay; the slot is held while payment is pending and released automatically if it expires. The hero sky follows the real position of the sun and moon over Ulaanbaatar, and the whole site switches to dark mode at the actual sunset.",
      mn: "Бөөгийн үзлэг, засал, мялаалгын mobile-first цаг захиалгын сайт. Үйлчлүүлэгч үйлчилгээ, сул өдөр, сул цагаа сонгоод QPay-ээр төлнө; төлбөр хүлээх хугацаанд цаг баригдаж, хугацаа дуусвал автоматаар суллагдана. Нүүрний тэнгэр Улаанбаатарын нар, сарны бодит байрлалыг дагаж өөрчлөгдөх ба нар жаргахад сайт бүхэлдээ бараан горимд шилждэг.",
    },
    highlights: [
      {
        en: "Race-free booking: availability is re-checked inside a BEGIN IMMEDIATE transaction",
        mn: "Давхар захиалгаас хамгаалалт: сул эсэхийг BEGIN IMMEDIATE транзакц дотор дахин шалгана",
      },
      {
        en: "QPay invoices, callbacks and a 30-second fallback poller; late payments flagged for refund",
        mn: "QPay нэхэмжлэх, callback, 30 секунд тутмын нөөц шалгалт; хоцорсон төлбөрийг буцаалтад тэмдэглэнэ",
      },
      {
        en: "SMS confirmations and day-before reminders through any HTTP gateway",
        mn: "Ямар ч HTTP gateway-ээр SMS баталгаажуулалт, нэг өдрийн өмнөх сануулга",
      },
      {
        en: "Full admin: schedules, holidays, services, rich-text news, CSV export, backups",
        mn: "Бүрэн админ: хуваарь, амралтын өдөр, үйлчилгээ, мэдээний засварлагч, CSV, нөөц хуулбар",
      },
      {
        en: "~12 KB gzipped homepage, nonce-based CSP, scrypt + HMAC sessions",
        mn: "Нүүр хуудас ~12 KB (gzip), nonce-той CSP, scrypt + HMAC session",
      },
    ],
    stack: ["Next.js 16", "React 19", "Server Actions", "node:sqlite", "QPay", "SMS gateway", "Docker"],
    repo: "https://github.com/Tuvshin-ochir/shaman-time-booking",
    cover: "booking",
    palette: ["#FF8A4C", "#C2416B", "#1a0f2c"],
    glyph: "Б",
  },
  {
    slug: "bid-hoyor",
    title: { en: "Bid Hoyor", mn: "Бид хоёр" },
    kind: "product",
    category: { en: "Social · PWA", mn: "Сошиал · PWA" },
    year: "2026",
    role: { en: "Full-stack · Product", mn: "Full-stack · Бүтээгдэхүүн" },
    tagline: {
      en: "A shared home for long-distance couples",
      mn: "Алсын зайн хосуудын хамтын орон зай",
    },
    concept: {
      en: "'The two of us' — a private space for couples who live apart. The home screen shows days together, a countdown to the next meeting and both cities' clocks. Sealed letters open only for the recipient; the daily photo moment unlocks after you share yours; games, date ideas with synced movie timers, memories and shared lists fill the rest. Many couples can sign up, and every row of data is isolated per couple.",
      mn: "Хол амьдардаг хосуудад зориулсан хувийн орон зай. Нүүрэнд хамт байсан хоног, дараагийн уулзалт хүртэлх тоолуур, хоёр хотын цаг харагдана. Битүүмжилсэн захидлыг зөвхөн хүлээн авагч нь нээнэ; өдрийн зураг өөрөө хуваалцсаны дараа нээгдэнэ; тоглоом, кино зэрэг эхлүүлэх тоолууртай болзооны санаа, дурсамж, хамтын жагсаалт гээд бүгд бий. Олон хос бүртгүүлэх боломжтой, хос бүрийн өгөгдөл бүрэн тусгаарлагдсан.",
    },
    highlights: [
      {
        en: "Multi-tenant isolation: a scoped() helper injects the couple filter into every query",
        mn: "Олон хосын тусгаарлалт: scoped() функц бүх хүсэлтэд хосын шүүлтүүрийг автоматаар нэмнэ",
      },
      { en: "Near-real-time sync (~3 s pulse) and Web Push notifications", mn: "~3 секундын синк ба Web Push мэдэгдэл" },
      {
        en: "Daily moments with polaroid filters, handwritten captions and a photo calendar",
        mn: "Polaroid шүүлтүүр, гар бичмэл тайлбартай өдрийн мөч, зурагтай хуанли",
      },
      {
        en: "300+ game cards and daily questions revealed only after both partners answer",
        mn: "300+ тоглоомын карт, хоёулаа хариулсны дараа харагдах өдрийн асуулт",
      },
      {
        en: "PIN-locked private room with auto-lock and view-once photos",
        mn: "PIN-тэй, автоматаар түгжигддэг нууц өрөө, нэг удаа харах зураг",
      },
    ],
    stack: ["Next.js 16", "React 19", "Prisma 7", "SQLite", "Web Push", "Leaflet"],
    repo: "https://github.com/Tuvshin-ochir/Couple-project",
    cover: "polaroid",
    palette: ["#FF6B9A", "#FFB86B", "#1f0d18"],
    glyph: "♡",
  },
  {
    slug: "unbox-studio",
    title: "UNBOX Win Studio",
    kind: "product",
    category: { en: "Image generation", mn: "Зураг үүсгэгч" },
    year: "2026",
    role: { en: "Front-end · Rendering", mn: "Front-end · Рендеринг" },
    tagline: {
      en: "Share-ready win cards, generated on the fly",
      mn: "Хожлын зургийг хормын дотор үүсгэдэг студи",
    },
    concept: {
      en: "When a player wins a prize, this studio turns the win into a branded social image — 1080×1080 posts and 1080×1920 stories — straight from URL parameters. Nine themes, Mongolian and English, a bundled Cyrillic font, one-click PNG download and share pages with proper Open Graph previews.",
      mn: "Тоглогч шагнал хожих үед хожлыг брэндийн сошиал зураг болгон хувиргана — 1080×1080 пост, 1080×1920 стори — шууд URL параметрээс. Есөн загвар, монгол, англи хэл, кирилл фонт, нэг товшилтоор PNG татах, Open Graph урьдчилсан харагдацтай хуваалцах хуудас.",
    },
    highlights: [
      { en: "Server-side image rendering with Next.js ImageResponse", mn: "Next.js ImageResponse-ээр сервер талд зураг үүсгэнэ" },
      { en: "Post and story formats, 9 color themes, MN / EN copy", mn: "Пост ба стори формат, 9 өнгөний загвар, MN / EN" },
      { en: "OG / Twitter metadata so shared links preview correctly", mn: "OG / Twitter metadata — хуваалцсан линк зөв харагдана" },
      { en: "Bundled Cyrillic font for crisp Mongolian text", mn: "Монгол текст тод харагдах кирилл фонт" },
    ],
    stack: ["Next.js", "TypeScript", "ImageResponse", "Satori", "CSS"],
    repo: "https://github.com/Tuvshin-ochir/image-generator",
    cover: "posts",
    palette: ["#8B5CF6", "#22D3EE", "#100a22"],
    glyph: "U",
  },
  {
    slug: "box-calculator",
    title: "Box Calculator",
    kind: "product",
    category: { en: "Internal tool · Analytics", mn: "Дотоод хэрэгсэл · Шинжилгээ" },
    year: "2026",
    role: { en: "Full-stack · DevOps", mn: "Full-stack · DevOps" },
    tagline: {
      en: "The economics engine behind mystery boxes",
      mn: "Mystery box-ийн эдийн засгийн тооцоолуур",
    },
    concept: {
      en: "An internal tool for designing mystery boxes that stay fair and profitable: model item odds and costs, run simulations to see how a box behaves, import product catalogs from CSV with live validation, and manage box versions before they go live.",
      mn: "Шударга бөгөөд ашигтай mystery box зохиох дотоод хэрэгсэл: барааны магадлал, өртгийг загварчилж, симуляци ажиллуулан box хэрхэн ажиллахыг харна; барааны жагсаалтыг CSV-ээс шууд шалгалттайгаар оруулж, box-уудын хувилбарыг идэвхжүүлэхээс өмнө удирдана.",
    },
    highlights: [
      { en: "Odds and margin modelling with simulation runs", mn: "Магадлал, ашгийн загварчлал ба симуляци" },
      { en: "CSV import with live validation", mn: "Шууд шалгалттай CSV импорт" },
      { en: "Box workflows and version history", mn: "Box-ийн ажлын урсгал, хувилбарын түүх" },
      {
        en: "CI pipeline that publishes Docker images to GHCR; deployed on Railway",
        mn: "Docker image-ийг GHCR руу нийтэлдэг CI, Railway deploy",
      },
    ],
    stack: ["Next.js 16", "Tailwind CSS 4", "Node.js", "Docker", "GitHub Actions", "Railway"],
    repo: "https://github.com/Tuvshin-ochir/box-calculator",
    cover: "chart",
    palette: ["#7CF5C8", "#4C7DFF", "#06141a"],
    glyph: "%",
  },
];

const pro = (p: Omit<Project, "kind" | "highlights" | "role"> & { role?: L }): Project => ({
  kind: "professional",
  highlights: [],
  role: p.role ?? { en: "Front-end development", mn: "Front-end хөгжүүлэлт" },
  ...p,
});

export const professional: Project[] = [
  pro({
    slug: "imap",
    title: "IMAP",
    category: { en: "GovTech · GIS", mn: "Төрийн систем · GIS" },
    tagline: { en: "National spatial data system", mn: "Үндэсний орон зайн мэдээллийн систем" },
    concept: {
      en: "An interactive map of Mongolia — streets, buildings and organizations — built on the national spatial data infrastructure.",
      mn: "Монгол Улсын гудамж, барилга, байгууллагуудыг харуулсан, үндэсний орон зайн мэдээллийн дэд бүтэц дээр суурилсан интерактив газрын зураг.",
    },
    stack: ["React", "TypeScript", "Web maps"],
    url: "https://imap.hamuga.mn",
    cover: "map",
    palette: ["#3DDC97", "#4C7DFF", "#06140f"],
    glyph: "I",
  }),
  pro({
    slug: "hamuga-gateway",
    title: "Hamuga Gateway",
    category: { en: "Developer portal", mn: "Хөгжүүлэгчийн портал" },
    tagline: { en: "API Hub for developers", mn: "Хөгжүүлэгчдэд зориулсан API Hub" },
    concept: {
      en: "A developer portal where teams discover platform APIs, read the documentation and get access to integrate.",
      mn: "Хөгжүүлэгчид платформын API-уудыг судалж, баримт бичгийг уншиж, холбогдох эрх авдаг портал.",
    },
    stack: ["React", "TypeScript", "REST"],
    url: "https://developer.hamuga.mn/",
    cover: "code",
    palette: ["#4C7DFF", "#A78BFA", "#080b1c"],
    glyph: "{}",
  }),
  pro({
    slug: "hamuga-billing",
    title: "Hamuga Billing",
    category: { en: "Admin system", mn: "Админ систем" },
    tagline: { en: "Billing & usage management", mn: "Төлбөр тооцоо, хэрэглээний удирдлага" },
    concept: {
      en: "An admin system for managing billing, plans and usage across platform services.",
      mn: "Платформын үйлчилгээнүүдийн төлбөр тооцоо, багц, хэрэглээг удирдах админ систем.",
    },
    stack: ["React", "TypeScript", "Ant Design"],
    cover: "dashboard",
    palette: ["#F2C14E", "#4C7DFF", "#12100a"],
    glyph: "₮",
  }),
  pro({
    slug: "cultural-heritage",
    title: { en: "Cultural Heritage", mn: "Соёлын өв" },
    category: { en: "Admin system", mn: "Админ систем" },
    tagline: { en: "Registry of cultural heritage", mn: "Соёлын өвийн бүртгэл" },
    concept: {
      en: "An admin system for registering and managing records of Mongolia's cultural heritage.",
      mn: "Монголын соёлын өвийн бүртгэлийг хөтлөх, удирдах админ систем.",
    },
    stack: ["React", "TypeScript"],
    cover: "dashboard",
    palette: ["#E5484D", "#F2C14E", "#160a0a"],
    glyph: "Ө",
  }),
  pro({
    slug: "public-transport",
    title: { en: "Public Transport", mn: "Нийтийн тээвэр" },
    category: { en: "Admin system", mn: "Админ систем" },
    tagline: { en: "Operations for city transit", mn: "Нийтийн тээврийн удирдлага" },
    concept: {
      en: "An admin system for managing public transport operations — routes, stops and fleet data.",
      mn: "Нийтийн тээврийн чиглэл, буудал, паркийн мэдээллийг удирдах админ систем.",
    },
    stack: ["React", "TypeScript", "Maps"],
    cover: "map",
    palette: ["#FFB020", "#3DDC97", "#141006"],
    glyph: "T",
  }),
  pro({
    slug: "digital-uvs-admin",
    title: { en: "Digital Uvs — Admin", mn: "Дижитал Увс — Админ" },
    category: { en: "GovTech · Admin", mn: "Төрийн систем · Админ" },
    tagline: { en: "Back office for a province's e-services", mn: "Аймгийн цахим үйлчилгээний удирдлага" },
    concept: {
      en: "The admin system behind Uvs province's digital public services.",
      mn: "Увс аймгийн цахим төрийн үйлчилгээнүүдийн ард ажилладаг админ систем.",
    },
    stack: ["React", "TypeScript"],
    cover: "dashboard",
    palette: ["#22D3EE", "#4C7DFF", "#061219"],
    glyph: "У",
  }),
  pro({
    slug: "digital-uvs-requests",
    title: { en: "Digital Uvs — Requests", mn: "Дижитал Увс — Санал хүсэлт" },
    category: { en: "GovTech · Public portal", mn: "Төрийн систем · Нийтийн портал" },
    tagline: { en: "Complaints & requests from citizens", mn: "Иргэдийн санал, гомдол, хүсэлт" },
    concept: {
      en: "A public portal where citizens submit complaints and requests and follow them through to resolution.",
      mn: "Иргэд санал, гомдол, хүсэлтээ илгээж, шийдвэрлэгдэх явцыг хянах нийтийн портал.",
    },
    stack: ["React", "TypeScript"],
    url: "https://70452222.mn/",
    cover: "browser",
    palette: ["#22D3EE", "#3DDC97", "#061416"],
    glyph: "7",
  }),
  pro({
    slug: "design-system",
    title: { en: "Design System", mn: "Дизайн систем" },
    category: { en: "UI library", mn: "UI сан" },
    tagline: { en: "A custom component library", mn: "Өөрсдийн компонентын сан" },
    concept: {
      en: "A reusable, themeable component library that keeps products consistent and lets teams ship faster.",
      mn: "Бүтээгдэхүүнүүдийг нэгэн хэв маягтай байлгаж, багийг хурдан ажиллуулдаг, дахин ашиглагдах, theme-тэй компонентын сан.",
    },
    stack: ["React", "TypeScript", "Sass", "Storybook"],
    cover: "components",
    palette: ["#A78BFA", "#F472B6", "#100a1c"],
    glyph: "◐",
  }),
  pro({
    slug: "storepay",
    title: "Storepay",
    category: { en: "FinTech · BNPL", mn: "Санхүү · BNPL" },
    tagline: { en: "Buy now, pay later in Mongolia", mn: "Одоо аваад, дараа нь хуваан төл" },
    concept: {
      en: "Work on Storepay, a buy-now-pay-later platform that lets shoppers split purchases into instalments.",
      mn: "Худалдан авалтаа хэсэгчлэн төлөх боломж олгодог BNPL платформ Storepay дээр ажилласан.",
    },
    stack: ["React", "TypeScript"],
    cover: "pay",
    palette: ["#3DDC97", "#F2C14E", "#06140c"],
    glyph: "S",
  }),
  pro({
    slug: "simple-mn",
    title: "Simple.mn",
    org: "Simple BBSB",
    category: { en: "FinTech · Website", mn: "Санхүү · Вэб сайт" },
    tagline: { en: "Customer-facing website", mn: "Харилцагчийн вэб сайт" },
    concept: {
      en: "The public website of Simple, a non-bank financial institution.",
      mn: "Банк бус санхүүгийн байгууллага Simple-ийн нийтэд зориулсан вэб сайт.",
    },
    stack: ["Next.js", "TypeScript"],
    cover: "browser",
    palette: ["#4C7DFF", "#7CF5C8", "#070b18"],
    glyph: "S",
  }),
  pro({
    slug: "simple-employee",
    title: { en: "Simple Employee Portal", mn: "Simple Ажилтны портал" },
    org: "Simple BBSB",
    category: { en: "Internal tool", mn: "Дотоод систем" },
    tagline: { en: "Everything staff need, in one place", mn: "Ажилтнуудад хэрэгтэй бүхэн нэг дор" },
    concept: {
      en: "An internal portal for Simple's employees.",
      mn: "Simple-ийн ажилтнуудад зориулсан дотоод портал.",
    },
    stack: ["Next.js", "TypeScript"],
    cover: "dashboard",
    palette: ["#7CF5C8", "#4C7DFF", "#061412"],
    glyph: "E",
  }),
  pro({
    slug: "simple-merchant",
    title: { en: "Simple Merchant Portal", mn: "Simple Мерчант портал" },
    org: "Simple BBSB",
    category: { en: "Partner portal", mn: "Хамтрагчийн портал" },
    tagline: { en: "A portal for partner merchants", mn: "Хамтрагч мерчантуудын портал" },
    concept: {
      en: "A portal for Simple's partner merchants.",
      mn: "Simple-ийн хамтрагч мерчантуудад зориулсан портал.",
    },
    stack: ["Next.js", "TypeScript"],
    cover: "dashboard",
    palette: ["#F2C14E", "#7CF5C8", "#12110a"],
    glyph: "M",
  }),
  pro({
    slug: "boxoffice",
    title: "Boxoffice",
    category: { en: "Ticketing", mn: "Тасалбар" },
    tagline: { en: "Unified ticket booking platform", mn: "Тасалбар захиалгын нэгдсэн платформ" },
    concept: {
      en: "A unified platform for booking event and show tickets online.",
      mn: "Арга хэмжээ, тоглолтын тасалбарыг онлайнаар захиалах нэгдсэн платформ.",
    },
    stack: ["React", "TypeScript"],
    url: "https://boxoffice.mn",
    cover: "browser",
    palette: ["#E5484D", "#8B5CF6", "#16080c"],
    glyph: "B",
  }),
  pro({
    slug: "oyudent",
    title: "Oyudent",
    category: { en: "Healthcare · Website", mn: "Эрүүл мэнд · Вэб сайт" },
    tagline: { en: "Dental clinic website", mn: "Шүдний эмнэлгийн вэб сайт" },
    concept: {
      en: "A website for a dental clinic — services, team and ways to get in touch.",
      mn: "Шүдний эмнэлгийн вэб сайт — үйлчилгээ, баг хамт олон, холбоо барих.",
    },
    stack: ["React", "TypeScript"],
    url: "https://oyudent.mn",
    cover: "browser",
    palette: ["#7DD3FC", "#A7F3D0", "#071318"],
    glyph: "O",
  }),
];

export const allProjects: Project[] = [...products, ...professional];

export const skills: { group: L; items: string[] }[] = [
  {
    group: { en: "Front-end", mn: "Front-end" },
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "React Native", "Three.js", "HTML / CSS / Sass", "Tailwind CSS", "Material UI", "Ant Design"],
  },
  {
    group: { en: "Back-end", mn: "Back-end" },
    items: ["Node.js", "NestJS", "Express", "Golang", "REST API design", "Microservices", "JWT / OAuth", "BullMQ", "Socket.io"],
  },
  {
    group: { en: "Data", mn: "Өгөгдөл" },
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "SQLite"],
  },
  {
    group: { en: "Infra & tools", mn: "Дэд бүтэц ба хэрэгсэл" },
    items: ["Docker", "AWS (S3, EC2)", "GitHub Actions", "Railway", "Turborepo", "Git & GitHub"],
  },
  {
    group: { en: "Integrations", mn: "Интеграц" },
    items: ["QPay", "Meta Graph API", "Claude API", "SMS gateways", "Web Push"],
  },
];

export const languages: { name: L; level: L }[] = [
  { name: { en: "Mongolian", mn: "Монгол" }, level: { en: "Native", mn: "Төрөлх" } },
  { name: { en: "English", mn: "Англи" }, level: { en: "Intermediate", mn: "Дунд" } },
];

export const interests: L[] = [
  { en: "Hiking", mn: "Явган аялал" },
  { en: "Reading books", mn: "Ном унших" },
  { en: "Sports", mn: "Спорт" },
];

export const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Three.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Golang",
  "React Native",
  "Prisma",
];
