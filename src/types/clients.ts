export type ClientRelationship = {
  id: string;
  name: string;
  projectCategory: string | null;
  testimonial: string | null;
  caseStudyHref: string | null;
  logo: {
    size: string;
    ratio: string;
    location: string;
    filename: string;
    alt: string;
  };
};
