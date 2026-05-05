export const SITE = {
  companyName: "Shobhank Enterprise",
  tagline: "Global Trade & Commerce",
  phone: "+91 83087 15153",
  whatsapp: "918308715153",
  email: "shobhankenterprise@gmail.com",
} as const;

export const ADDRESSES = {
  india: {
    label: "Rajkot Office",
    full: "611 - The Corporate World, Opp. Suvarna Bhumi, Beside Speedwell Height, Rajkot (Gujarat) - 360005",
  },
  china: {
    label: "China Office",
    full: "630/631 - The 1st Building, Creative City, Jihua 4 - Road, Chancheng, Foshan, Guangdong, China",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

/* ─── Services ─── */
export const SERVICES = [
  {
    title: "Global Sourcing & Procurement",
    description: "We find the right manufacturer in China for your exact product requirement — vetted, verified, and price-negotiated.",
    bullets: ["Supplier identification", "Price negotiation", "Sample coordination", "Purchase order management"],
    icon: "search",
  },
  {
    title: "Door-to-Door Freight",
    description: "Full sea freight management from the Chinese factory to your warehouse in India. FCL or LCL — we handle it all.",
    bullets: ["FCL & LCL sea freight", "Port handling on both ends", "Real-time shipment tracking"],
    icon: "truck",
  },
  {
    title: "Customs & Regulatory Compliance",
    description: "All import and export documentation handled — duties, HS codes, DGFT clearance, and everything in between.",
    bullets: ["HS code classification", "Import duty calculation", "DGFT & customs clearance"],
    icon: "shield",
  },
  {
    title: "Last-Mile Delivery",
    description: "Once your container lands in India, we coordinate CHA and inland logistics to get it delivered to your door.",
    bullets: ["CHA coordination", "Inland transport", "Final delivery confirmation"],
    icon: "cube",
  },
  {
    title: "Pre-Shipment Inspection",
    description: "We inspect your goods at the Chinese factory before they're loaded — so there are no surprises when the container arrives.",
    bullets: ["Factory-level quality checks", "Defect identification & reporting", "Approval before dispatch"],
    icon: "chart",
  },
  {
    title: "Trade Consultancy",
    description: "New to importing from China? We guide you on product feasibility, duty structures, and how to avoid the most common and costly mistakes.",
    bullets: ["Product & market feasibility", "Duty & FTA advisory", "Supplier strategy"],
    icon: "factory",
  },
] as const;

/* ─── Industries ─── */
export const INDUSTRIES = [
  { title: "Garments & Apparel", description: "Readymade garments, knitwear, woven fabrics and fashion goods", icon: "fabric" },
  { title: "Fabric & Textile", description: "Raw fabric, yarn, grey cloth, synthetic and natural fibres", icon: "fabric" },
  { title: "Hardware & Building Materials", description: "Fittings, fasteners, tools and construction supplies", icon: "building" },
  { title: "LED & Electronics", description: "LED lights, electrical components and consumer electronics", icon: "chip" },
  { title: "Home Decor & Furniture", description: "Furniture, decorative items and soft furnishings", icon: "home" },
  { title: "Tiles & Sanitaryware", description: "Floor tiles, wall tiles, bathroom and sanitaryware fittings", icon: "building" },
] as const;

/* ─── How We Work ─── */
export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Your Requirement",
    description: "Tell us the product, quantity, and your target price. That's all we need to get started.",
  },
  {
    step: "02",
    title: "Supplier Sourcing",
    description: "We identify and vet verified Chinese manufacturers and bring you competitive quotes within days.",
  },
  {
    step: "03",
    title: "Order & Inspection",
    description: "Once you approve, we place the order and inspect quality at the factory before anything is packed.",
  },
  {
    step: "04",
    title: "Freight & Customs",
    description: "We book the shipment and handle all documentation and customs clearance on both the China and India side.",
  },
  {
    step: "05",
    title: "Door Delivery",
    description: "Your container is tracked end-to-end and delivered straight to your warehouse. Job done.",
  },
] as const;

/* ─── Marquee Keywords ─── */
export const MARQUEE_ITEMS = [
  "Garments & Apparel",
  "Fabric & Textile",
  "Hardware",
  "LED & Electronics",
  "Home Decor",
  "Furniture",
  "Building Materials",
  "Tiles & Sanitaryware",
] as const;

/* ─── Team ─── */
export const TEAM_MEMBERS = [
  {
    name: "Amitt Kansagra",
    role: "Founder & Director",
    bio: "Leads client relationships and overall trade strategy. Amitt built Shobhank on the belief that importing from China should be simple, transparent, and reliable for every Indian business.",
    initials: "AK"
  },
  {
    name: "[Name]",
    role: "[Role]",
    bio: "[Bio]",
    initials: "??"
  },
  {
    name: "[Name]",
    role: "[Role]",
    bio: "[Bio]",
    initials: "??"
  },
];
