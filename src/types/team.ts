export type TeamMember = {
  id: string;
  name: string | null;
  role: string;
  profile: string | null;
  linkedin: string | null;
  image: {
    size: string;
    ratio: string;
    location: string;
    filename: string;
    alt: string;
  };
};
