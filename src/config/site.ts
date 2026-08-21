const normalizeUrl = (value: string | undefined) =>
  (value || "https://selaseitsolutions.com").replace(/\/$/, "");

export const siteConfig = {
  name: "Selase I.T. Solutions",
  slogan: "Technology Made Simple.",
  description:
    "A trusted technology partner helping businesses, churches, NGOs and individuals understand technology challenges and find practical solutions.",
  url: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL),
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL || "",
  locations: ["Accra, Ghana", "Kumasi, Ghana"],
} as const;

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/projects" },
  { label: "Store", href: "/store" },
  { label: "Resources", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const futureNavigation = [
  { label: "Clients", href: "/clients" },
  { label: "Gallery", href: "/gallery" },
  { label: "CSR", href: "/csr" },
  { label: "Events", href: "/events" },
] as const;
