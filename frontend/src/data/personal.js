export const profile = {
  name: "Garv Soni",
  email: "garvsoni.soni13071@gmail.com",
  github: "https://github.com/igarvsoni",
  codolio: "https://codolio.com/profile/Garvvv",
  linkedin: "https://www.linkedin.com/in/igarvsoni/",
  photography:
    "https://drive.google.com/drive/folders/1bRK71oTd9dA878709d2gePIWPptWeNpo",
  degree: "B.Tech in Computer Science and Engineering with AI",
  college: "IIIT Bhopal",
  graduation: 2029,
  location: "Bhopal, India",
  resume: null,
  music: true,
};
const dir = import.meta.env.BASE_URL + "photos/";
export const photos = [
  {
    src: dir + "valley.webp",
    alt: "Clouds over a mountain valley with a line of lights along the hillside at night",
    caption: "Valley lights",
    width: 1200,
    height: 1600,
  },
  {
    src: dir + "temple.webp",
    alt: "A colourful temple beside a rushing river below misty green mountains",
    caption: "Temple by the river",
    width: 900,
    height: 1600,
  },
  {
    src: dir + "sunset.webp",
    alt: "An orange sunset reflected in still water beside a parked car",
    caption: "The last light",
    width: 1600,
    height: 900,
  },
];
export const sections = {
  projects: "Projects",
  about: "About",
  skills: "Skills",
  experience: "Experience",
  contact: "Contact",
};
