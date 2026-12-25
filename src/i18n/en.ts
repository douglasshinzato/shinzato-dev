import type { pt } from "@/i18n/pt"

// O tipo vem do português: se faltar um texto aqui, o build acusa
export const en: typeof pt = {
  locale: "en",
  ogImage: { src: "/og-en.png", alt: "Douglas Shinzato, full stack development" },
  nav: { label: "Main", about: "About", projects: "Projects", contact: "Contact" },
  email: "Email",
  technologies: "Technologies",
  status: { "Em produção": "In production", "Em desenvolvimento": "In development" },
  home: {
    title: "Douglas Shinzato | Full stack development",
    description:
      "Portfolio of Douglas Shinzato, a full stack developer focused on back-end: TypeScript, Node.js, React and PostgreSQL.",
    heading: "Hi! I’m Douglas, a full stack developer focused on back-end",
    intro: "I build web systems from your idea, from planning to launch.",
  },
  about: {
    title: "About | Douglas Shinzato",
    description:
      "Douglas Shinzato, a full stack developer focused on back-end, based in Campo Grande, Brazil.",
    heading: "About me",
  },
  projects: {
    title: "Projects | Douglas Shinzato",
    description:
      "Projects by Douglas Shinzato, with the problem, the solution and the technical decisions behind each one.",
    heading: "Projects",
    all: "All projects",
    code: "View code",
  },
  contact: {
    title: "Contact | Douglas Shinzato",
    description: "Contact Douglas Shinzato by email, WhatsApp, LinkedIn or GitHub.",
    heading: "Get in touch",
    intro: "Have an idea or an open position? Get in touch, I’d be glad to talk.",
  },
}
