import { validateProducts } from "../../lib/products.js";

const instagram = (/** @type {string} */ handle) => ({
  label: "Instagram",
  url: `https://www.instagram.com/${handle}/`,
});
const facebook = (/** @type {string} */ handle) => ({
  label: "Facebook",
  url: `https://www.facebook.com/${handle}`,
});
const threads = (/** @type {string} */ handle) => ({
  label: "Threads",
  url: `https://www.threads.com/@${handle}`,
});

export default validateProducts([
  {
    slug: "deaftly",
    name: "Deaftly",
    status: "launching-soon",
    pitch: "An app to help deaf people communicate with hearing people quickly and easily",
    url: "https://deaftly.com/",
    socials: [instagram("deaftly"), facebook("deaftlyapp"), threads("deaftly")],
    glow: "#6a4596",
    text: "#c7a8e6",
    logo: "/products/deaftly.svg",
    screenshots: [
      {
        src: "/products/hub.webp",
        dark: "/products/hub-dark.webp",
        alt: "Deaftly's home screen, with buttons for Start typing, Templates, Face to face, Side by side and Transcribe.",
      },
      {
        src: "/products/face-to-face.webp",
        dark: "/products/face-to-face-dark.webp",
        alt: "A face to face chat in Deaftly: the typed message shows upside down at the top for the person opposite.",
      },
    ],
    placeholder: false,
  },
  {
    slug: "climbing-logbook",
    name: "Climbing Logbook",
    status: "coming-soon",
    pitch: "Log your climbs. Visualise your progress.",
    url: "https://climbinglogbook.com/",
    socials: [instagram("myclimbinglogbook"), facebook("myclimbinglogbook"), threads("myclimbinglogbook")],
    glow: "#ff2727",
    text: "#ff5a5a",
    logo: "/products/climbing-logbook.svg",
    screenshots: [],
    placeholder: false,
  },
  {
    slug: "beyond-borders",
    name: "Beyond Borders",
    status: "live",
    pitch: "Add a flag border to your profile picture to show support for marginalised groups and causes.",
    url: "https://wearebeyondborders.com/",
    socials: [
      instagram("wearebeyondbordersapp"),
      facebook("wearebeyondborders"),
      threads("wearebeyondbordersapp"),
      { label: "UpScrolled", url: "https://upscrolled.com/@wearebeyondborders" },
    ],
    glow: "#f2a900",
    text: "#f2a900",
    logo: "/products/beyond-borders.png",
    screenshots: [],
    placeholder: false,
  },
]);
