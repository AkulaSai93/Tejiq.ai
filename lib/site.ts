// Central place for brand + product content. Edit here, the UI updates everywhere.

export const brand = {
  name: "tejiq.ai",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Benefits", href: "#benefits" },
  { label: "Impact", href: "#impact" },
  { label: "FAQs", href: "#faqs" },
];

export type Product = {
  code: string;
  name: string;
  tagline: string;
};

export const products: Product[] = [
  { code: "CRM", name: "WinGrid", tagline: "Pipeline that updates itself" },
  { code: "Voice", name: "Adya", tagline: "AI voice calling, 24/7" },
  { code: "LMS", name: "Training & Placement", tagline: "From skills to offers" },
  { code: "LMS", name: "Campus Nexus", tagline: "The whole campus, connected" },
  { code: "LMS", name: "CMS", tagline: "Publish everywhere, instantly" },
];
