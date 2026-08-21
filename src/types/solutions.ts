export type AudienceId = "business" | "individual" | "church" | "ngo";

export type Challenge = {
  id: string;
  label: string;
  solution: string;
};

export type Goal = {
  id: string;
  label: string;
  description: string;
  challenges: Challenge[];
};

export type Audience = {
  id: AudienceId;
  label: string;
  description: string;
  examples?: string;
  goals: Goal[];
};

export type SolutionEnquiry = {
  audience: string;
  businessType?: string;
  goal: string;
  problem: string;
  solution: string;
  details?: string;
  name: string;
  whatsapp: string;
};
