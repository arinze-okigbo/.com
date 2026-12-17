/** Every biographical assertion is paired with a public source. */
export const sources = {
  site: "https://arinzeokigbo.com",
  background:
    "https://github.com/arinze-okigbo/.com/blob/6b54d77964f50c9f16d23d09daa3f14f4e415161/hive/research/current-site.json",
  nyu: "https://www.linkedin.com/posts/arinzeokigbo_nyu-computerscience-splita-activity-7469756321639198721-MUpx",
  cyera:
    "https://www.linkedin.com/posts/arinzeokigbo_cybersecurity-datasecurity-cloudsecurity-activity-7450891042796507136-J0J3",
  track: "https://bantamsports.com/sports/mens-track-and-field/roster/arinze-okigbo/14121",
  substack: "https://arinzeokigbo.substack.com",
  github: "https://github.com/arinze-okigbo",
  splita: "https://splita.co",
} as const;
export const profile = {
  name: "Arinze Okigbo",
  email: "arinze@splita.co",
  education: "Computer Science at NYU, Class of 2028. Previously Trinity College.",
  educationSource: sources.nyu,
  description:
    "Co-founder and CEO of Splita, security engineering at Cyera, computer science at NYU. Previously browser-native authentication research at Queralt Inc.",
  descriptionSources: [sources.background, sources.cyera],
  links: [
    { label: "Email", url: "mailto:arinze@splita.co" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/arinzeokigbo" },
    { label: "GitHub", url: sources.github },
    { label: "Substack", url: sources.substack },
    { label: "Splita", url: sources.splita },
  ],
};
export const honors = [
  {
    name: "Tyree Innovation & Entrepreneurship Fellow",
    description:
      "Trinity’s entrepreneurship fellowship; the original site records internal pitch and hackathon competition wins.",
    source: sources.background,
  },
  {
    name: "World Bank Group Youth Summit 2025",
    description:
      "Youth delegate. The original site records a speech on youth-led African technology and participation in a digital-currency discussion.",
    source: sources.background,
  },
];
export const experience = [
  {
    org: "Cyera",
    role: "Data Security Intern",
    period: "",
    body: "Internal security team, reporting to the CISO.",
    source: sources.cyera,
    href: "https://www.cyera.com",
  },
];
export { projects } from "./editorial";
