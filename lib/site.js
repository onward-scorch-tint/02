export const EDITION_DATE = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(new Date());

export const SECTIONS = {
  india: {
    label: "India",
    title: "India, in focus",
    description:
      "Policy, people and the decisions shaping the world's largest democracy.",
    intro:
      "A closer look at the institutions, choices and changes shaping India.",
  },
  world: {
    label: "World",
    title: "Beyond borders",
    description:
      "Diplomacy, geopolitics and the forces moving the international order.",
    intro: "Events beyond borders, understood in their wider context.",
  },
  business: {
    label: "Business",
    title: "The business of change",
    description:
      "Markets, money and the economic choices behind the headlines.",
    intro: "The ideas, capital and policy choices moving the economy.",
  },
  climate: {
    label: "Climate",
    title: "The climate question",
    description:
      "Energy, water and the systems needed for a more resilient future.",
    intro: "Climate stories grounded in policy, finance and everyday life.",
  },
  technology: {
    label: "Technology",
    title: "Technology, reconsidered",
    description:
      "Science, innovation and the choices that shape emerging technologies.",
    intro:
      "Beyond the product cycle: the science, policy and public stakes of technology.",
  },
};

export const NAV_ITEMS = [
  { label: "India", href: "/india/" },
  { label: "World", href: "/world/" },
  { label: "Business", href: "/business/" },
  { label: "Climate", href: "/climate/" },
  { label: "Technology", href: "/technology/" },
];
