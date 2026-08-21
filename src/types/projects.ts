export type ProjectStatus = "Completed" | "Active" | "Ongoing" | "Concept";
export type ProjectCategory = "CAD / 3D Drawings" | "Website Development" | "Graphic Design" | "Signage & Billboard Design" | "Laptop & Computer Repairs" | "Software Development" | "Church Management Software";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type PublishedProject = {
  slug: string;
  published: true;
  name: string;
  client: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  technologies: string[];
  gallery: ProjectImage[];
  outcome: string;
  status: ProjectStatus;
};

export type ProjectContentRequest = {
  id: string;
  category: ProjectCategory;
  title: string;
  detailsRequired: string[];
  image: {
    size: string;
    ratio: string;
    location: string;
    filename: string;
    alt: string;
  };
};
