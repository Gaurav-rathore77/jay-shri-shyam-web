export type IconName =
  | "truck"
  | "package"
  | "warehouse"
  | "route"
  | "shield"
  | "clock"
  | "mapPin"
  | "phone"
  | "mail"
  | "calendar"
  | "globe"
  | "layers"
  | "users"
  | "message"
  | "clipboard"
  | "car"
  | "boxes"
  | "container"
  | "wrench"
  | "building"
  | "settings"
  | "check";

export type NavLink = {
  label: string;
  href: string;
};

const primaryContact = { name: "Vijay Kumar", phone: "8285650293" } as const;

export const siteConfig = {
  name: "JAY SHRI SHYAM TRANSPORT",
  description:
    "Trusted transport and logistics partner moving goods across India with a reliable fleet of 500+ vehicles.",
  location: "Mundka, Delhi, India",
  coverage: "All India",
  fleetSize: "500+ Vehicles",
  primaryContact,
  phones: [
    primaryContact.phone,
    "9643579969",
    "9891217787",
    "9891897688",
  ],
  whatsappNumber: `91${primaryContact.phone}`,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mundka%2C%20Delhi%2C%20India",
} as const;

export const navigation: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

/* ---------- Homepage content ---------- */

export type HomeService = {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: IconName;
};

const img = (name: string) => `/images/india/${name}.jpg`;

export const homeServices: HomeService[] = [
  {
    id: "goods-transportation",
    title: "Goods Transportation",
    description:
      "Safe, organised movement of goods of every size with careful loading and dependable delivery.",
    image: img("india-truck-covered"),
    icon: "package",
  },
  {
    id: "full-truck-load",
    title: "Full Truck Load Services",
    description:
      "Dedicated vehicles for your consignment, with direct routing and no intermediate handling.",
    image: img("india-ashok-leyland"),
    icon: "truck",
  },
  {
    id: "packers-movers",
    title: "Packers & Movers",
    description:
      "Packing, loading and moving support that keeps your belongings protected throughout the journey.",
    image: img("india-warehouse-team"),
    icon: "boxes",
  },
  {
    id: "commercial-shifting",
    title: "Commercial Shifting",
    description:
      "Planned office and business relocations, handled systematically from pickup to placement.",
    image: img("india-warehouse-forklift"),
    icon: "building",
  },
  {
    id: "intercity-transportation",
    title: "Intercity Transportation",
    description:
      "Regular movement between cities across India with routes planned around your schedule.",
    image: img("india-truck-sunset"),
    icon: "route",
  },
  {
    id: "vehicle-load-solutions",
    title: "Load & Vehicle Solutions",
    description:
      "The right vehicle and load plan for every requirement, from smaller consignments to large freight.",
    image: img("india-truck-fleet"),
    icon: "settings",
  },
];

export type FleetCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: IconName;
};

export const fleetCategories: FleetCategory[] = [
  {
    id: "light-commercial-vehicles",
    name: "Light Commercial Vehicles",
    description: "Nimble vehicles for local movement and lighter consignments.",
    image: img("india-goods-carrier"),
    icon: "truck",
  },
  {
    id: "pickup-vehicles",
    name: "Pickup Vehicles",
    description: "Quick, flexible options for smaller loads and short routes.",
    image: img("india-mini-truck"),
    icon: "car",
  },
  {
    id: "medium-trucks",
    name: "Medium Commercial Trucks",
    description: "Versatile trucks suited to regional and intercity movement.",
    image: img("india-truck-side"),
    icon: "boxes",
  },
  {
    id: "heavy-commercial-trucks",
    name: "Heavy Trucks",
    description: "High-capacity transport for larger, long-distance freight.",
    image: img("india-truck-colorful"),
    icon: "container",
  },
  {
    id: "multi-axle-vehicles",
    name: "Multi-Axle Trucks",
    description: "Stable, heavy-duty movement for demanding cargo requirements.",
    image: img("india-truck-fleet"),
    icon: "wrench",
  },
  {
    id: "specialized-vehicles",
    name: "Specialized Transport Vehicles",
    description: "Purpose-built options for loads that need extra care and planning.",
    image: img("india-truck-mountain"),
    icon: "settings",
  },
];

export type TrustItem = {
  value: string;
  label: string;
  icon: IconName;
};

export const trustItems: TrustItem[] = [
  { value: "500+", label: "Fleet Vehicles", icon: "truck" },
  { value: "All India", label: "Coverage", icon: "globe" },
  { value: "Multiple", label: "Transport Solutions", icon: "layers" },
  { value: "Customer", label: "Focused Operations", icon: "users" },
];

export type WhyChooseUsItem = {
  title: string;
  description: string;
  icon: IconName;
};

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "All India Transportation Network",
    description: "Connecting businesses across the country with routes that suit your delivery plans.",
    icon: "globe",
  },
  {
    title: "Diverse Fleet Availability",
    description: "Different vehicle categories available to match the size and nature of your load.",
    icon: "truck",
  },
  {
    title: "Multiple Logistics Solutions",
    description: "From transportation to shifting support, we plan around what your business needs.",
    icon: "layers",
  },
  {
    title: "Organized Transport Operations",
    description: "Structured planning, careful loading and coordination at every stage of movement.",
    icon: "clipboard",
  },
  {
    title: "Customer-Focused Service",
    description: "Clear communication and practical solutions, with your schedule as the priority.",
    icon: "message",
  },
  {
    title: "Reliable Communication",
    description: "Reachable by phone and WhatsApp whenever you need an update or a quick answer.",
    icon: "shield",
  },
];

export type DetailService = {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: IconName;
  benefits: string[];
};

export const detailServices: DetailService[] = [
  {
    id: "goods-transportation",
    title: "Goods Transportation",
    description:
      "Everyday goods movement handled with careful loading, sensible routing and delivery coordination across India. Whether it is a regular consignment or a one-off requirement, we plan the movement around your timeline.",
    image: img("india-truck-covered"),
    icon: "package",
    benefits: ["Careful loading and unloading", "Routes planned around delivery dates", "Support across all India"],
  },
  {
    id: "full-truck-load",
    title: "Full Truck Load Transportation",
    description:
      "A dedicated vehicle for your consignment, with direct movement from pickup to destination. Ideal for businesses that want their goods to travel without intermediate handling or mixed loads.",
    image: img("india-ashok-leyland"),
    icon: "truck",
    benefits: ["Dedicated vehicle for your load", "Direct pickup-to-destination movement", "Better control over scheduling"],
  },
  {
    id: "packers-movers",
    title: "Packers & Movers",
    description:
      "Packing, handling and transport support to help protect your belongings through every stage of a move. Our teams organise the loading sequence and coordinate arrival at the new location.",
    image: img("india-warehouse-team"),
    icon: "boxes",
    benefits: ["Organised packing support", "Careful handling of goods", "Coordinated loading and delivery"],
  },
  {
    id: "house-shifting",
    title: "House Shifting",
    description:
      "Home relocation planned around your household — from loading at your doorstep to unloading at the new home. We help you choose a vehicle that fits the size of the move.",
    image: img("india-loading-goods"),
    icon: "building",
    benefits: ["Vehicle matched to your move", "Careful handling of household items", "Flexible pickup scheduling"],
  },
  {
    id: "office-shifting",
    title: "Office Shifting",
    description:
      "Structured office moves that account for furniture, equipment and working schedules. We plan loading sequences and delivery timings to help your team get back to work sooner.",
    image: img("india-office-shifting"),
    icon: "building",
    benefits: ["Planned loading sequence", "Support for equipment and furniture", "Timings aligned to your schedule"],
  },
  {
    id: "commercial-shifting",
    title: "Commercial Shifting",
    description:
      "Business relocation and stock movement handled with an organised approach. From shop inventory to warehouse transfers, we coordinate vehicles and staffing around your operations.",
    image: img("india-warehouse-forklift"),
    icon: "warehouse",
    benefits: ["Stock and equipment movement", "Coordinated vehicle planning", "Minimum disruption to operations"],
  },
  {
    id: "local-transportation",
    title: "Local Transportation",
    description:
      "Short-distance movement within the city and surrounding areas, with quick pickups and practical scheduling for businesses that need regular local deliveries.",
    image: img("india-truck-street"),
    icon: "route",
    benefits: ["Quick local pickups", "Flexible delivery windows", "Suitable for repeat movements"],
  },
  {
    id: "intercity-transportation",
    title: "Intercity Transportation",
    description:
      "Regular goods movement between cities across India. We plan routes, vehicle type and timings to suit the distance and the nature of your consignment.",
    image: img("india-truck-sunset"),
    icon: "globe",
    benefits: ["Wide intercity connectivity", "Route and vehicle planning", "Delivery coordination at destination"],
  },
  {
    id: "vehicle-load-solutions",
    title: "Vehicle & Load Solutions",
    description:
      "Not every shipment fits a standard plan. Tell us what you are moving and we will suggest a vehicle and load arrangement that suits the consignment, route and budget.",
    image: img("india-truck-fleet"),
    icon: "settings",
    benefits: ["Vehicle suggested to your requirement", "Practical load planning", "Options for different shipment sizes"],
  },
];

export type FleetType = {
  id: string;
  name: string;
  description: string;
  image: string;
  useCases: string[];
  icon: IconName;
};

export const fleetTypes: FleetType[] = [
  {
    id: "pickup-vehicles",
    name: "Pickup Vehicles",
    description:
      "Compact and quick options for smaller consignments, short-distance pickups and time-sensitive local movement.",
    image: img("india-mini-truck"),
    useCases: ["Small consignments", "Local pickups", "Quick deliveries"],
    icon: "car",
  },
  {
    id: "light-commercial-vehicles",
    name: "Light Commercial Vehicles",
    description:
      "Agile vehicles that work well in busy city routes and for lighter loads that need frequent movement.",
    image: img("india-goods-carrier"),
    useCases: ["City routes", "Light freight", "Regular deliveries"],
    icon: "truck",
  },
  {
    id: "medium-trucks",
    name: "Medium Trucks",
    description:
      "A balanced choice for regional and intercity movement, offering room for larger consignments without losing flexibility.",
    image: img("india-truck-side"),
    useCases: ["Regional movement", "Intercity freight", "Larger consignments"],
    icon: "boxes",
  },
  {
    id: "heavy-commercial-trucks",
    name: "Heavy Commercial Trucks",
    description:
      "Built for substantial loads and longer routes, with the strength needed for demanding transportation plans.",
    image: img("india-truck-colorful"),
    useCases: ["Long-distance freight", "Heavy loads", "Bulk movement"],
    icon: "container",
  },
  {
    id: "multi-axle-vehicles",
    name: "Multi-Axle Vehicles",
    description:
      "Additional support for large or demanding consignments where stability and careful distribution matter.",
    image: img("india-truck-fleet"),
    useCases: ["Large freight", "Long haul routes", "Heavy consignments"],
    icon: "wrench",
  },
  {
    id: "specialized-vehicles",
    name: "Specialized Vehicles",
    description:
      "Purpose-specific transport options for shipments that need extra planning, handling or a tailored vehicle arrangement.",
    image: img("india-truck-mountain"),
    useCases: ["Oversized cargo", "Special handling", "Tailored transport plans"],
    icon: "settings",
  },
];

export type AboutApproachStep = {
  title: string;
  description: string;
  icon: IconName;
};

export const aboutApproach: AboutApproachStep[] = [
  {
    title: "Understand the requirement",
    description:
      "We begin by understanding the goods, the pickup point, the destination and the timeline you are working to.",
    icon: "message" as IconName,
  },
  {
    title: "Plan the movement",
    description:
      "A suitable vehicle, route and loading plan are put together around the consignment — not the other way around.",
    icon: "clipboard" as IconName,
  },
  {
    title: "Stay connected",
    description:
      "We keep communication clear through pickup, transit and delivery so you always know where things stand.",
    icon: "shield" as IconName,
  },
];

export type AboutCapability = {
  title: string;
  description: string;
  image: string;
  icon: IconName;
};

export const aboutCapabilities: AboutCapability[] = [
  {
    title: "Road freight",
    description: "Goods transportation across cities and states with vehicles matched to the load.",
    image: img("india-truck-front"),
    icon: "truck" as IconName,
  },
  {
    title: "Warehouse & dispatch",
    description: "Organised storage and dispatch support that keeps shipments moving on schedule.",
    image: img("india-warehouse-racks"),
    icon: "warehouse" as IconName,
  },
  {
    title: "Shifting support",
    description: "Home, office and commercial relocation handled with structured planning.",
    image: img("india-loading-goods"),
    icon: "boxes" as IconName,
  },
  {
    title: "All India reach",
    description: "Movement planned across the country from our base in Mundka, Delhi.",
    image: img("india-highway-trucks"),
    icon: "globe" as IconName,
  },
];

export type ServiceProcessStep = {
  number: string;
  title: string;
  description: string;
  image: string;
};

export const serviceProcess: ServiceProcessStep[] = [
  {
    number: "01",
    title: "Submit Your Requirement",
    description:
      "Share your pickup location, destination, material and transportation requirements with our team.",
    image: img("india-office-shifting"),
  },
  {
    number: "02",
    title: "Vehicle Selection",
    description:
      "We discuss suitable vehicle options based on the size, nature and route of your shipment.",
    image: img("india-truck-front"),
  },
  {
    number: "03",
    title: "Fare Discussion",
    description:
      "The applicable transportation charges are discussed with you before anything is confirmed.",
    image: img("india-truck-side"),
  },
  {
    number: "04",
    title: "Booking Confirmation",
    description:
      "Transportation details, including pickup and delivery plans, are confirmed with the customer.",
    image: img("india-truck-wheels-night"),
  },
  {
    number: "05",
    title: "Pickup & Transportation",
    description:
      "The vehicle is coordinated, goods are loaded carefully and transportation begins.",
    image: img("india-loading-sacks"),
  },
  {
    number: "06",
    title: "Delivery",
    description:
      "Goods are delivered to the destination, with coordination at the receiving end.",
    image: img("india-truck-sunset"),
  },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    question: "Do you provide transportation across India?",
    answer:
      "Yes. We provide transportation services across India from our base in Mundka, Delhi. Share your pickup and destination details and we will discuss the route and vehicle options with you.",
  },
  {
    question: "What types of vehicles are available?",
    answer:
      "We arrange pickup vehicles, light commercial vehicles, medium trucks, heavy commercial trucks, multi-axle vehicles and specialized transport options. The right category depends on your consignment and route.",
  },
  {
    question: "Do you provide full truck load transportation?",
    answer:
      "Yes. For consignments that need a dedicated vehicle, we can arrange full truck load transportation with direct movement from pickup to destination.",
  },
  {
    question: "Do you provide house and office shifting?",
    answer:
      "Yes. We support house shifting and office shifting, including planning the vehicle, loading sequence and delivery coordination based on the size of the move.",
  },
  {
    question: "How can I request a transport quotation?",
    answer:
      "Call us, message us on WhatsApp, or use the enquiry form on our contact page. Sharing the pickup, destination, material type and vehicle requirement helps us give you a relevant quote.",
  },
  {
    question: "Can I discuss special transportation requirements?",
    answer:
      "Yes. Tell us about the load, handling needs or timeline you have in mind and we will discuss what can be arranged and how the movement can be planned.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "You can call 8285650293 (Vijay Kumar), 9643579969, 9891217787 or 9891897688, message us on WhatsApp, or send an enquiry through the contact page. Our office is in Mundka, Delhi.",
  },
  {
    question: "Do transportation charges depend on distance and vehicle type?",
    answer:
      "Yes. Charges generally depend on factors such as distance, vehicle type and the nature of the consignment. Sharing complete details helps us discuss an accurate transportation charge with you.",
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Requirement",
    description: "Tell us what you need to move, where, and by when.",
  },
  {
    number: "02",
    title: "Discuss Vehicle & Route",
    description: "We recommend a suitable vehicle and plan the route with you.",
  },
  {
    number: "03",
    title: "Get a Transport Quote",
    description: "Receive a clear quote based on your actual requirement.",
  },
  {
    number: "04",
    title: "Confirm Transportation",
    description: "Confirm the plan and we arrange the pickup and vehicle.",
  },
  {
    number: "05",
    title: "Coordinate Delivery",
    description: "We stay in touch and coordinate delivery at the destination.",
  },
] as const;
