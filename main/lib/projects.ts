export type Project = {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  year: string;
  href: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "nexus",
    title: "Nexus",
    summary:
      "Full-stack platform with a Node.js + Prisma backend and a Next.js front-end.",
    tags: ["Next.js", "Node", "Prisma"],
    year: "2026",
    href: "https://nexus-flax-xi.vercel.app/",
    image: "/projects/nexus.png",
  },
  {
    slug: "oizom-dashboard",
    title: "Oizom Dashboard",
    summary:
      "Customer-facing data dashboard for real-time air-quality monitoring.",
    tags: ["Dashboard", "Data viz"],
    year: "2025",
    href: "https://dashboard.oizom.com",
    image: "/projects/dashboard.png",
  },
  {
    slug: "oizom-admin",
    title: "Oizom Admin",
    summary:
      "Internal admin platform for device fleet management and configuration.",
    tags: ["Admin", "Platform"],
    year: "2025",
    href: "https://admin.oizom.com",
    image: "/projects/admin.png",
  },
];
