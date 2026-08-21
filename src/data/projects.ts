import type { ProjectContentRequest, PublishedProject } from "@/types/projects";

// Publish only verified case studies. Empty by design until approved content is supplied.
export const projects: PublishedProject[] = [];

export const projectContentRequests: ProjectContentRequest[] = [
  {
    id: "cad-3d",
    category: "CAD / 3D Drawings",
    title: "Featured CAD / 3D project",
    detailsRequired: ["Approved project name", "Client or confidentiality label", "Problem and design brief", "Solution and tools used", "Verified outcome and status"],
    image: { size: "1600 × 1200 px", ratio: "4:3", location: "/public/images/projects/cad-3d/", filename: "featured-cad-3d-project.webp", alt: "Verified Selase I.T. Solutions CAD or 3D project" },
  },
  {
    id: "website",
    category: "Website Development",
    title: "Featured website project",
    detailsRequired: ["Approved project and client name", "Original website challenge", "Delivered solution", "Technologies used", "Verified outcome and status"],
    image: { size: "1600 × 1000 px", ratio: "8:5", location: "/public/images/projects/websites/", filename: "featured-website-project.webp", alt: "Verified website developed by Selase I.T. Solutions" },
  },
  {
    id: "church-software",
    category: "Church Management Software",
    title: "Church software development case study",
    detailsRequired: ["Approved platform or project name", "Verified development brief", "Features approved for publication", "Technologies approved for publication", "Current verified status and outcome wording"],
    image: { size: "1600 × 1000 px", ratio: "8:5", location: "/public/images/projects/software/", filename: "church-management-software.webp", alt: "Verified church management software interface by Selase I.T. Solutions" },
  },
];
