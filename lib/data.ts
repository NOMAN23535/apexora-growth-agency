export const SITE = {
  name: "ApexOra",
  fullName: "ApexOra Growth Agency",
  tagline: "Scale Your Brand With Creative Design, Development & Growth",
  email: "hello@apexora.agency",
  whatsapp: "+1 (302) 555-0173",
  location: "Remote-first · Serving clients worldwide",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const MARQUEE_ITEMS = [
  "Graphic Design",
  "Product Retouching",
  "Packaging Design",
  "Supplement Packaging",
  "Peptide Label Design",
  "SARMs Packaging",
  "UI/UX Design",
  "Mobile App Design",
  "Website Development",
  "Next.js Development",
  "WordPress Development",
  "Shopify Development",
  "Workflow Automation",
  "Digital Marketing",
  "SEO",
  "Meta Ads",
  "Social Media Marketing",
  "Branding",
  "Amazon Listing Design",
  "E-commerce Solutions",
];

export type ServiceCategory = {
  slug: string;
  title: string;
  short: string;
  description: string;
  items: string[];
  icon: string;
};

export const SERVICES: ServiceCategory[] = [
  {
    slug: "graphic-design",
    title: "Graphic Design",
    short: "Visuals that hold attention.",
    description:
      "Studio-grade retouching and creative design that makes every product image, ad, and asset look like it belongs on a billboard.",
    items: ["Product Retouching", "Image Editing", "Creative Design", "Branding"],
    icon: "Palette",
  },
  {
    slug: "packaging-design",
    title: "Packaging Design",
    short: "Shelf-ready, compliance-aware.",
    description:
      "Packaging built for regulated and competitive categories — from supplement tubs to peptide vials — designed to convert at first glance.",
    items: [
      "Supplement Packaging",
      "Product Packaging",
      "Peptide Label Design",
      "SARMs Label Design",
      "Amazon Product Design",
    ],
    icon: "Package",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    short: "Interfaces people trust.",
    description:
      "Interface design for websites, apps, and dashboards that balances clarity, conversion, and a premium feel.",
    items: [
      "Website UI Design",
      "Mobile App UI Design",
      "Dashboard Design",
      "SaaS Design",
      "Landing Page Design",
    ],
    icon: "LayoutTemplate",
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, scalable builds.",
    description:
      "Production engineering across the modern web stack — built to ship, built to scale, built to last.",
    items: [
      "Website Development",
      "Next.js Development",
      "WordPress Development",
      "Shopify Development",
      "Frontend Development",
      "Workflow Automation",
    ],
    icon: "Code2",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Growth, measured.",
    description:
      "Demand generation and brand growth across search, paid social, and content — tied directly to revenue.",
    items: ["SEO", "Meta Ads", "Social Media Marketing", "Brand Growth", "Content Marketing"],
    icon: "TrendingUp",
  },
];

export const INDUSTRIES = [
  { title: "E-commerce", note: "Conversion-first storefronts" },
  { title: "Supplements", note: "Compliant, premium packaging" },
  { title: "Peptides", note: "Clinical clarity, retail polish" },
  { title: "Amazon Sellers", note: "Listings built to win the buy box" },
  { title: "Agencies", note: "White-label design & dev capacity" },
  { title: "SaaS Companies", note: "Product UI that earns trust" },
  { title: "Startups", note: "Brand systems that scale with you" },
  { title: "International Brands", note: "Localized, global-ready design" },
];

export const PROCESS = [
  { step: "Discovery", desc: "We study your brand, market, and goals before a single pixel moves." },
  { step: "Strategy", desc: "A clear roadmap connecting design, development, and growth to outcomes." },
  { step: "Design", desc: "Concepts refined into a premium visual system you'll be proud to ship." },
  { step: "Development", desc: "Engineering that's fast, accessible, and built on modern infrastructure." },
  { step: "Launch", desc: "We ship, monitor, and optimize — then keep compounding your growth." },
];

export const TESTIMONIALS = [
  {
    name: "Daniel Reyes",
    role: "Founder, Vertex Peptides",
    rating: 5,
    quote:
      "ApexOra rebuilt our entire packaging line and our Amazon listings outperformed every projection within the first quarter.",
  },
  {
    name: "Sara Lindqvist",
    role: "CEO, NordPure Supplements",
    rating: 5,
    quote:
      "The team operates like an in-house department — strategic, fast, and genuinely invested in our growth numbers.",
  },
  {
    name: "Michael Chen",
    role: "Head of Growth, Loomstack SaaS",
    rating: 5,
    quote:
      "Our dashboard redesign cut onboarding time in half. ApexOra understands product design at an enterprise level.",
  },
  {
    name: "Amara Okafor",
    role: "Founder, Amara & Co.",
    rating: 5,
    quote:
      "From branding to the Shopify build, everything felt premium. Our conversion rate jumped 38% post-launch.",
  },
];

export const FAQS = [
  {
    q: "What industries does ApexOra specialize in?",
    a: "We work extensively with e-commerce, supplement, peptide, and SARMs brands, alongside SaaS companies, startups, and agencies that need white-label design and development capacity.",
  },
  {
    q: "Can you handle regulated categories like peptides and SARMs?",
    a: "Yes. We design packaging and labeling for regulated and research-use categories with attention to compliance-aware layouts, while keeping the visual standard premium and retail-ready.",
  },
  {
    q: "Do you offer ongoing retainers or one-off projects?",
    a: "Both. Many clients start with a single project — packaging, a website, or a marketing sprint — and move to a monthly retainer once they see the growth impact.",
  },
  {
    q: "What does your typical timeline look like?",
    a: "Most design projects run 1-3 weeks, websites 3-6 weeks, and marketing engagements are ongoing monthly retainers with a 90-day initial commitment.",
  },
  {
    q: "Do you work with international clients?",
    a: "We're remote-first and serve clients across North America, Europe, and the Middle East, with async-friendly communication and flexible-timezone calls.",
  },
];

export type Project = {
  title: string;
  category: "Packaging" | "UI/UX" | "Development" | "Marketing" | "Branding";
  client: string;
  result: string;
  tech: string[];
  image: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Vertex Peptides — Label System",
    category: "Packaging",
    client: "Vertex Peptides",
    result: "+64% reorder rate after relaunch",
    tech: ["Illustrator", "Compliance Layout", "Print Production"],
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "NordPure — Supplement Line",
    category: "Packaging",
    client: "NordPure Supplements",
    result: "Listed across 3 new retail chains",
    tech: ["Photoshop", "Die-line Design", "3D Mockups"],
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "SynthLabs — SARMs Branding",
    category: "Packaging",
    client: "SynthLabs Research",
    result: "Full catalog rebrand in 18 days",
    tech: ["Brand System", "Label Design", "Amazon A+"],
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Amara & Co. — Skincare Packaging",
    category: "Packaging",
    client: "Amara & Co.",
    result: "38% lift in shelf conversion",
    tech: ["Structural Design", "Foil Specs", "Mockup Render"],
    image: "https://images.unsplash.com/photo-1602910344008-22f323cc1817?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Loomstack — SaaS Dashboard",
    category: "UI/UX",
    client: "Loomstack",
    result: "51% faster onboarding",
    tech: ["Figma", "Design System", "Usability Testing"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Driftly — Mobile App UI",
    category: "UI/UX",
    client: "Driftly",
    result: "4.8★ App Store rating",
    tech: ["Figma", "Prototyping", "Design Tokens"],
    image: "https://images.unsplash.com/photo-1601972602288-3be527b4f18a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Marbletree — Landing Page",
    category: "UI/UX",
    client: "Marbletree Realty",
    result: "2.3x lead form completions",
    tech: ["Figma", "Webflow", "A/B Testing"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Quanta SaaS — Product UI",
    category: "UI/UX",
    client: "Quanta Analytics",
    result: "Reduced churn by 12%",
    tech: ["Figma", "Design System", "React Handoff"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Orbital Goods — Headless Storefront",
    category: "Development",
    client: "Orbital Goods",
    result: "1.1s LCP, 96 Lighthouse score",
    tech: ["Next.js", "Shopify Hydrogen", "Vercel"],
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Vertex Peptides — E-commerce Rebuild",
    category: "Development",
    client: "Vertex Peptides",
    result: "+29% checkout conversion",
    tech: ["Shopify", "Liquid", "Klaviyo"],
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Loomstack — Marketing Site",
    category: "Development",
    client: "Loomstack",
    result: "Built and shipped in 4 weeks",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Driftcore — Workflow Automation",
    category: "Development",
    client: "Driftcore Logistics",
    result: "18 hrs/week saved in ops",
    tech: ["Zapier", "Make", "Custom API"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "NordPure — SEO & Content Engine",
    category: "Marketing",
    client: "NordPure Supplements",
    result: "+212% organic traffic, 8 months",
    tech: ["Technical SEO", "Content", "Link Building"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Amara & Co. — Meta Ads Scale-up",
    category: "Marketing",
    client: "Amara & Co.",
    result: "4.6x ROAS sustained 6 months",
    tech: ["Meta Ads", "Creative Testing", "Pixel Setup"],
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "SynthLabs — Social Growth",
    category: "Marketing",
    client: "SynthLabs Research",
    result: "12k → 84k followers in a year",
    tech: ["Content Strategy", "Social Marketing", "Analytics"],
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Quanta SaaS — Demand Gen",
    category: "Marketing",
    client: "Quanta Analytics",
    result: "3.1x qualified pipeline",
    tech: ["SEO", "Paid Social", "Email Nurture"],
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
  },
];

export const STATS = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 20, suffix: "+", label: "Active Clients" },
  { value: 5, suffix: "", label: "Core Services" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];
