import type { Audience } from "@/types/solutions";

export const audiences: Audience[] = [
  {
    id: "business",
    label: "Business",
    description: "Make your organisation easier to find, run or support.",
    examples: "Startups, SMEs, entrepreneurs, artisans and organisations",
    goals: [
      {
        id: "visibility",
        label: "Increase my business visibility",
        description: "Build a clearer, more professional digital presence.",
        challenges: [
          { id: "find-online", label: "Customers cannot easily find us online", solution: "Website development" },
          { id: "brand-consistency", label: "Our brand looks inconsistent", solution: "Brand identity and graphic design" },
          { id: "marketing-materials", label: "We need professional marketing materials", solution: "Graphic design and marketing materials" },
          { id: "not-sure-visibility", label: "I am not sure where to begin", solution: "Digital presence consultation" },
        ],
      },
      {
        id: "operations",
        label: "Improve my business operations",
        description: "Replace scattered manual work with practical digital systems.",
        challenges: [
          { id: "manual-records", label: "We rely on manual records", solution: "Process digitisation and database systems" },
          { id: "repetitive-work", label: "We repeat the same tasks", solution: "Software solutions and workflow consultation" },
          { id: "customer-data", label: "Customer information is difficult to manage", solution: "Customer and data management systems" },
          { id: "digital-organisation", label: "Our digital files and processes are disorganised", solution: "Digital organisation consultation" },
        ],
      },
      {
        id: "it-support",
        label: "I need reliable IT support",
        description: "Diagnose devices, software, networks and office technology.",
        challenges: [
          { id: "slow-computer", label: "A computer is slow or unreliable", solution: "Computer troubleshooting and repair" },
          { id: "software-problem", label: "We have a software or operating system problem", solution: "Software and operating system support" },
          { id: "network-setup", label: "We need help with a network or office setup", solution: "Network setup and office IT support" },
          { id: "hardware-problem", label: "A laptop or other hardware is faulty", solution: "Hardware diagnostics and repair" },
        ],
      },
      {
        id: "build",
        label: "Build a digital solution",
        description: "Turn an idea or process into a practical digital product.",
        challenges: [
          { id: "website", label: "Website", solution: "Website development" },
          { id: "software", label: "Custom software", solution: "Custom software development" },
          { id: "database", label: "Database system", solution: "Database design and development" },
          { id: "mobile", label: "Mobile application", solution: "Mobile application consultation" },
          { id: "cad", label: "CAD / 3D design", solution: "CAD and 3D design" },
          { id: "prototype", label: "Prototype", solution: "Digital prototyping consultation" },
          { id: "not-sure-build", label: "Not sure yet", solution: "Digital solution consultation" },
        ],
      },
    ],
  },
  {
    id: "individual",
    label: "Individual",
    description: "Get straightforward help with a personal technology need.",
    goals: [
      {
        id: "fix-device",
        label: "Fix a computer problem",
        description: "Find the cause of a device or software issue.",
        challenges: [
          { id: "laptop-repair", label: "My laptop needs repair", solution: "Laptop diagnostics and repair" },
          { id: "troubleshooting", label: "My computer is slow or behaving unexpectedly", solution: "Computer troubleshooting" },
          { id: "installation", label: "I need software installed", solution: "Software installation support" },
          { id: "os-support", label: "I need operating system help", solution: "Operating system support" },
        ],
      },
      {
        id: "create-personal",
        label: "Create something digital",
        description: "Present an idea, skill or technical concept clearly.",
        challenges: [
          { id: "personal-site", label: "I need a personal or portfolio website", solution: "Personal and portfolio website development" },
          { id: "graphic-design", label: "I need a graphic designed", solution: "Graphic design" },
          { id: "cad-individual", label: "I need a CAD or 3D drawing", solution: "CAD and 3D design" },
          { id: "not-sure-individual", label: "I need advice before deciding", solution: "Technical consultation" },
        ],
      },
    ],
  },
  {
    id: "church",
    label: "Church",
    description: "Strengthen records, communication and digital ministry tools.",
    goals: [
      {
        id: "church-digital",
        label: "Improve our digital presence",
        description: "Help members and visitors find clear, current information.",
        challenges: [
          { id: "church-website", label: "We need a church website", solution: "Church website development" },
          { id: "church-graphics", label: "We need event or communication graphics", solution: "Graphic design and event materials" },
          { id: "church-communication", label: "Our digital communication needs structure", solution: "Church communication consultation" },
        ],
      },
      {
        id: "church-operations",
        label: "Organise membership and records",
        description: "Move important parish or church information into practical systems.",
        challenges: [
          { id: "membership", label: "Membership records are difficult to manage", solution: "Church membership management system" },
          { id: "parish-database", label: "We need a parish database", solution: "Parish database system" },
          { id: "church-transformation", label: "We need a broader digital transformation plan", solution: "Church technology consultation" },
          { id: "church-it", label: "We need ongoing IT support", solution: "Church IT support" },
        ],
      },
    ],
  },
  {
    id: "ngo",
    label: "NGO",
    description: "Support programmes with organised data and clear communication.",
    goals: [
      {
        id: "ngo-visibility",
        label: "Communicate our work clearly",
        description: "Create a credible digital presence for your organisation or project.",
        challenges: [
          { id: "ngo-website", label: "We need an organisation or project website", solution: "NGO and project website development" },
          { id: "ngo-graphics", label: "We need campaign or reporting graphics", solution: "Graphic design and digital communications" },
          { id: "ngo-presence", label: "Our digital presence needs direction", solution: "Digital presence consultation" },
        ],
      },
      {
        id: "ngo-data",
        label: "Organise data and reporting",
        description: "Make programme information easier to manage and use.",
        challenges: [
          { id: "ngo-database", label: "We need a database system", solution: "Database design and development" },
          { id: "ngo-data-management", label: "Our project data is difficult to manage", solution: "Data management consultation" },
          { id: "ngo-reporting", label: "We need a practical reporting tool", solution: "Reporting tool consultation" },
          { id: "ngo-it", label: "Our team needs IT support", solution: "NGO IT support" },
        ],
      },
    ],
  },
];
