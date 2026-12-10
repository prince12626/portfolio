export type PortfolioSection = {
  id: string;
  title: string;
  context: string;
  fallback: string;
};

export const SECTIONS: PortfolioSection[] = [
  {
    id: "home",
    title: "Intro",
    context:
      "Prince Chaurasiya is a MERN stack developer who builds modern, animated web apps. This is the landing section with his name and a short tagline.",
    fallback:
      "Hi! I'm Prince's robot guide. Scroll down and I'll walk you through his work.",
  },
  {
    id: "about",
    title: "About",
    context:
      "EDIT ME: write 3-4 lines about Prince: background, what he enjoys building, years of experience, what he is learning.",
    fallback:
      "This is the About section, a quick look at who Prince is and how he works.",
  },
  {
    id: "skills",
    title: "Skills",
    context:
      "EDIT ME: list the tech stack, e.g. React, Next.js, Node.js, Express, MongoDB, TypeScript, Tailwind, GSAP, Three.js.",
    fallback: "Here's Prince's tech stack, the tools he uses to build things.",
  },
  {
    id: "projects",
    title: "Projects",
    context:
      "EDIT ME: list 2-4 projects with one line each: name, what it does, tech used.",
    fallback:
      "These are some of Prince's projects. Each one shows a different part of his skills.",
  },
  {
    id: "contact",
    title: "Contact",
    context:
      "Prince is open for projects. Visitors can send a message with the form (name, email, message), reach him on GitHub, LinkedIn, Instagram or WhatsApp, or email hello@princechaurasiya.in directly.",
    fallback:
      "Want to work together? Drop a message in the form or ping Prince on his socials.",
  },
];

export const getSection = (id: string) => SECTIONS.find((s) => s.id === id);
