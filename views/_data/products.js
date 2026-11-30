import { validateProducts } from "../../lib/products.js";

const instagram = (/** @type {string} */ handle) => ({
  label: "Instagram",
  url: `https://www.instagram.com/${handle}/`,
});
const facebookPlaceholder = { label: "Facebook", url: "#" };
const threadsPlaceholder = { label: "Threads", url: "#" };

export default validateProducts([
  {
    slug: "deaftly",
    name: "Deaftly",
    status: "launching-soon",
    pitch: "Talk with people who can hear, quickly and simply. One more line on who it's for.",
    url: "https://deaftly.com/",
    socials: [instagram("deaftly"), facebookPlaceholder, threadsPlaceholder],
    glow: "#6a4596",
    text: "#c7a8e6",
    logo: "/products/deaftly.svg",
    screenshots: [
      {
        src: "/products/hub.webp",
        alt: "Deaftly's home screen, with options to start typing, use a template, or chat face to face or side by side.",
      },
      {
        src: "/products/face-to-face.webp",
        alt: "A face to face chat in Deaftly: the typed message shows upside down at the top for the person opposite.",
      },
    ],
    placeholder: true,
  },
  {
    slug: "climbing-logbook",
    name: "Climbing Logbook",
    status: "coming-soon",
    pitch: "Log your climbs. Visualise your progress.",
    url: "https://climbinglogbook.com/",
    socials: [instagram("myclimbinglogbook"), facebookPlaceholder, threadsPlaceholder],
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
      instagram("wearebeyondborders"),
      facebookPlaceholder,
      threadsPlaceholder,
      { label: "UpScrolled", url: "https://upscrolled.com/@wearebeyondborders" },
    ],
    glow: "#f2a900",
    text: "#f2a900",
    logo: "/products/beyond-borders.png",
    screenshots: [],
    placeholder: true,
  },
]);
