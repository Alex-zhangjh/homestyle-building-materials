import entryDoors from "@/assets/entry-doors.jpg.asset.json";
import interiorDoors from "@/assets/interior-doors.jpg.asset.json";
import aluminumWindows from "@/assets/aluminum-windows.jpg.asset.json";
import tiles from "@/assets/tiles.jpg.asset.json";
import sunrooms from "@/assets/sunrooms.jpg.asset.json";
import heroVilla from "@/assets/hero-villa.jpg.asset.json";
import projectResidence from "@/assets/project-residence.jpg.asset.json";
import projectHotel from "@/assets/project-hotel-lobby.jpg.asset.json";
import projectApartment from "@/assets/project-apartment.jpg.asset.json";
import projectRooftop from "@/assets/project-rooftop-sunroom.jpg.asset.json";

export const brand = {
  name: "Foshan Qike",
  fullName: "Foshan Qike Building Materials",
  tagline: "Doors, windows, tiles and sunrooms for homes and projects",
  // Contact details are placeholders until the owner supplies the real ones.
  email: "sales@your-company.com",
  phone: "+00 000 0000 0000",
  address: "Your showroom address, Foshan, Guangdong, China",
} as const;

export type Category = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  features: { title: string; text: string }[];
  series: { name: string; text: string }[];
  specs: { label: string; value: string }[];
  applications: string[];
};

export const categories: Category[] = [
  {
    slug: "entry-doors",
    name: "Entry Doors",
    short: "Security and villa entrance doors",
    tagline: "The first impression of every home",
    description:
      "Single, double and pivot entrance doors in cast aluminium, stainless steel and steel-wood construction. Built to order in your opening size, finish and hardware.",
    image: entryDoors.url,
    imageAlt: "Dark bronze double-leaf entrance door with brass pull handles in a limestone wall",
    features: [
      { title: "Layered security", text: "Reinforced leaf, multi-point lock and concealed hinges, with optional smart lock." },
      { title: "Weather sealed", text: "Insulated core and perimeter gaskets keep out heat, cold, dust and noise." },
      { title: "Made to size", text: "Single leaf, leaf-and-a-half, double leaf or pivot, sized to your opening." },
      { title: "Lasting finishes", text: "Powder coat, fluorocarbon paint, wood grain and copper-effect finishes." },
    ],
    series: [
      { name: "Cast aluminium doors", text: "Sculpted panels with deep relief for classic villa entrances." },
      { name: "Pivot doors", text: "Oversized flush leaves on a floor pivot for modern facades." },
      { name: "Steel security doors", text: "Practical armored doors for apartments and housing projects." },
      { name: "Glazed entrance doors", text: "Aluminium frames with laminated glass and side lights." },
    ],
    specs: [
      { label: "Materials", value: "Cast aluminium, stainless steel, galvanized steel, steel-wood" },
      { label: "Opening types", value: "Single, leaf-and-a-half, double, pivot" },
      { label: "Core", value: "Honeycomb, polyurethane foam or mineral wool" },
      { label: "Hardware", value: "Mechanical, fingerprint or face-recognition lock" },
      { label: "Size", value: "Made to order" },
    ],
    applications: ["Villas", "Apartments", "Housing developments", "Hotels"],
  },
  {
    slug: "interior-doors",
    name: "Interior Doors",
    short: "Wood, flush and glass room doors",
    tagline: "Quiet doors that complete a room",
    description:
      "Bedroom, bathroom and study doors in solid wood composite, veneer, lacquer and aluminium-glass, supplied with frame, architrave and hardware as a complete set.",
    image: interiorDoors.url,
    imageAlt: "Flush walnut interior door with a concealed frame in a bright hallway",
    features: [
      { title: "Complete door sets", text: "Leaf, frame, architrave, hinges, lock and stopper packed together per opening." },
      { title: "Concealed frames", text: "Frameless flush options that sit level with the wall." },
      { title: "Sound comfort", text: "Solid cores and drop seals for bedrooms and offices." },
      { title: "Matching joinery", text: "Wall panels, skirting and wardrobes in the same finish." },
    ],
    series: [
      { name: "Flush veneer doors", text: "Natural walnut, oak and ash veneers on a stable engineered core." },
      { name: "Lacquered doors", text: "Smooth painted doors in any colour from the chart." },
      { name: "Aluminium-glass doors", text: "Slim framed glass doors for kitchens and bathrooms." },
      { name: "Sliding and pocket doors", text: "Space-saving systems with soft-close tracks." },
    ],
    specs: [
      { label: "Leaf materials", value: "Engineered wood, solid wood composite, WPC, aluminium-glass" },
      { label: "Surfaces", value: "Veneer, lacquer, melamine, PVC film" },
      { label: "Opening types", value: "Hinged, sliding, pocket, barn" },
      { label: "Frame", value: "Standard, adjustable or concealed" },
      { label: "Size", value: "Made to order" },
    ],
    applications: ["Homes", "Apartments", "Hotels", "Offices"],
  },
  {
    slug: "aluminum-windows",
    name: "Aluminium Windows",
    short: "Thermal-break windows and sliding doors",
    tagline: "More light, less heat and noise",
    description:
      "Thermal-break aluminium casement, sliding, tilt-and-turn and folding systems with insulated glazing, fabricated to your drawings and window schedule.",
    image: aluminumWindows.url,
    imageAlt: "Floor-to-ceiling black aluminium windows opening onto a garden",
    features: [
      { title: "Thermal-break profiles", text: "Insulating strips between inner and outer profiles reduce heat transfer." },
      { title: "Insulated glazing", text: "Double or triple glass with Low-E, laminated and tempered options." },
      { title: "Slim sightlines", text: "Narrow frames for large openings and uninterrupted views." },
      { title: "Fabricated to schedule", text: "Each unit is made and labelled to your window schedule." },
    ],
    series: [
      { name: "Casement windows", text: "Inward or outward opening with multi-point locking." },
      { name: "Sliding windows and doors", text: "Two, three and four track systems, including lift-and-slide." },
      { name: "Tilt-and-turn windows", text: "Two opening modes from a single handle." },
      { name: "Folding doors", text: "Bi-fold panels that open a whole wall to the terrace." },
    ],
    specs: [
      { label: "Profile", value: "6063-T5 aluminium, thermal-break or non-thermal" },
      { label: "Glass", value: "Double or triple glazed, Low-E, laminated, tempered" },
      { label: "Surface", value: "Powder coating, anodizing, fluorocarbon, wood grain" },
      { label: "Accessories", value: "Fly screen, security mesh, integral blinds" },
      { label: "Size", value: "Made to order" },
    ],
    applications: ["Villas", "Apartment towers", "Commercial buildings", "Renovations"],
  },
  {
    slug: "tiles",
    name: "Tiles",
    short: "Porcelain floor and wall tiles",
    tagline: "Surfaces for every room, inside and out",
    description:
      "Porcelain floor tiles, wall tiles and large-format slabs in marble, stone, cement and wood looks, with polished, matt and anti-slip surfaces.",
    image: tiles.url,
    imageAlt: "Living room with large-format beige marble-look porcelain floor and feature wall",
    features: [
      { title: "Wide range of looks", text: "Marble, travertine, terrazzo, concrete and timber designs." },
      { title: "Large formats", text: "Slabs for floors, feature walls, countertops and facades." },
      { title: "Indoor and outdoor", text: "Matching anti-slip and thick paving versions for terraces." },
      { title: "Project supply", text: "Consistent batches and protective packing for container loads." },
    ],
    series: [
      { name: "Polished porcelain", text: "Glossy marble-look floor tiles for living spaces and lobbies." },
      { name: "Matt and rustic tiles", text: "Soft-touch stone and cement looks for calm interiors." },
      { name: "Sintered stone slabs", text: "Thin large panels for walls, furniture and worktops." },
      { name: "Outdoor pavers", text: "Thick anti-slip tiles for patios, pools and driveways." },
    ],
    specs: [
      { label: "Body", value: "Full-body and glazed porcelain, ceramic wall tile" },
      { label: "Common sizes", value: "600×600, 600×1200, 750×1500, 800×800, 1200×2400 mm and larger slabs" },
      { label: "Surfaces", value: "Polished, matt, soft-polished, anti-slip" },
      { label: "Use", value: "Floor, wall, countertop, exterior" },
      { label: "Packing", value: "Cartons on pallets" },
    ],
    applications: ["Living rooms", "Bathrooms and kitchens", "Lobbies", "Terraces"],
  },
  {
    slug: "sunrooms",
    name: "Sunrooms",
    short: "Aluminium and glass garden rooms",
    tagline: "A room that lives in the garden",
    description:
      "Aluminium-framed sunrooms, conservatories and glass extensions designed around your site, with the structure, glazing, doors and shading supplied as one kit.",
    image: sunrooms.url,
    imageAlt: "Dark grey aluminium sunroom with a glass roof opening onto a garden terrace",
    features: [
      { title: "Designed for your site", text: "Lean-to, gable, flat and curved roofs drawn to your dimensions." },
      { title: "Structural aluminium", text: "Heavy-section beams and columns sized for the span and local loads." },
      { title: "Comfort glazing", text: "Insulated, laminated roof glass with shading and ventilation options." },
      { title: "Kit for installation", text: "Numbered parts with assembly drawings for your local installer." },
    ],
    series: [
      { name: "Lean-to sunrooms", text: "Single-slope glass rooms attached to the house wall." },
      { name: "Gable sunrooms", text: "Pitched roofs with a high ridge and generous headroom." },
      { name: "Flat-roof glass rooms", text: "Minimal modern extensions with sliding or folding walls." },
      { name: "Pergolas and louvered roofs", text: "Adjustable aluminium louvers for open-air terraces." },
    ],
    specs: [
      { label: "Structure", value: "Aluminium alloy frame, optional steel reinforcement" },
      { label: "Roof", value: "Insulated laminated glass, polycarbonate or insulated panels" },
      { label: "Walls", value: "Sliding, folding or casement glazing" },
      { label: "Options", value: "Electric skylights, roof blinds, drainage gutters, lighting" },
      { label: "Size", value: "Designed to order" },
    ],
    applications: ["Garden rooms", "Rooftop terraces", "Restaurants and cafés", "Pool enclosures"],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export type Project = {
  title: string;
  type: string;
  text: string;
  image: string;
  imageAlt: string;
  products: string[];
};

// Sample showcase scenes until the owner supplies real project photos and details.
export const projects: Project[] = [
  {
    title: "Stone villa residence",
    type: "Private villa",
    text: "A bronze pivot entrance door, slim-frame windows and an attached glass sunroom give the facade one consistent language.",
    image: heroVilla.url,
    imageAlt: "Stone villa at dusk with a bronze pivot door and glass sunroom",
    products: ["Entry Doors", "Aluminium Windows", "Sunrooms"],
  },
  {
    title: "Hillside villa community",
    type: "Residential development",
    text: "Matching dark aluminium windows and balcony doors across every home in the development.",
    image: projectResidence.url,
    imageAlt: "Hillside development of modern villas with dark aluminium windows",
    products: ["Aluminium Windows", "Entry Doors"],
  },
  {
    title: "Boutique hotel lobby",
    type: "Hospitality",
    text: "Large-format marble-look porcelain on the floor and a book-matched slab wall behind reception.",
    image: projectHotel.url,
    imageAlt: "Hotel lobby with polished porcelain floor tiles and a slab feature wall",
    products: ["Tiles", "Entry Doors"],
  },
  {
    title: "City apartment interior",
    type: "Apartment fit-out",
    text: "Oak flush interior doors, matt stone-look floor tiles and full-height sliding doors to the balcony.",
    image: projectApartment.url,
    imageAlt: "Apartment living room with oak interior doors and aluminium sliding doors",
    products: ["Interior Doors", "Tiles", "Aluminium Windows"],
  },
  {
    title: "Rooftop terrace dining room",
    type: "Commercial",
    text: "A flat-roof glass room with folding walls that opens the terrace in good weather and encloses it in bad.",
    image: projectRooftop.url,
    imageAlt: "Rooftop restaurant inside an aluminium and glass sunroom at golden hour",
    products: ["Sunrooms", "Aluminium Windows"],
  },
];
