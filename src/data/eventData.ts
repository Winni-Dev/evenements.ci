export const EVENT_TYPES = [
  { id: "mariage", label: "Mariage", icon: "💍" },
  { id: "anniversaire", label: "Anniversaire", icon: "🎂" },
  { id: "bapteme", label: "Baptême", icon: "⛪" },
  { id: "ceremonie", label: "Cérémonie traditionnelle", icon: "🎭" },
  { id: "deuil", label: "Deuil", icon: "🕊️" },
  { id: "entreprise", label: "Soirée d'entreprise", icon: "🏢" },
] as const;

export const SERVICES = [
  { id: "salle", label: "Salle de réception", icon: "🏛️" },
  { id: "traiteur", label: "Traiteur", icon: "🍽️" },
  { id: "voiture", label: "Voitures de prestige", icon: "🚗" },
  { id: "decoration", label: "Décoration", icon: "✨" },
  { id: "dj", label: "DJ / Animation", icon: "🎵" },
  { id: "photo", label: "Photographe / Vidéaste", icon: "📸" },
] as const;

export const ENTREES = [
  "Salade de macédoine",

  // Crudités avec protéines
  "Salade avocat + crevettes",
  "Salade thon + crudités",
  "Salade œufs + mayonnaise",
  "Salade poulet froid + légumes",
  "Salade jambon + fromage + crudités",
  "Salade crevettes + macédoine",

  // Crudités simples
  "Salade de carottes râpées",
  "Salade de concombres",
  "Salade de tomates + oignons",
  "Salade de chou blanc",
  "Salade de laitue (salade verte)",
  "Salade de betterave",
];

export const PLATS = [
  "Tièp (poisson & poulet)",
  "Foutou sauce graine",
  "Attiéké poisson braisé",
  "Attiéké poulet braisé",
  "Kedjenou de poulet",
  "Sauce arachide + poulet",
  "Placali sauce gombo",
  "Riz sauce tomate",
  "Poulet braisé",
  "Poisson braisé",
  "Viande braisée",
  "Alloco (bananes plantain frites)",
  "Choukouya (viande grillée)",
  "Garba (attiéké + thon + piment)",
  "Piment de poisson",
];

export const DESSERTS = [
  "Dablak (beignets sucrés)",
  "Salade de fruits tropicaux",
  "Crème de coco",
  "Banane plantain caramélisée",
  "Tarte à l'ananas",
  "Gâteau",
];

export const BOISSONS = [
  "Jus de bissap",
  "Jus de gingembre",
  "Jus de tamarin",
  "Vin de palme",
  "Koutoukou",
  "Jus d'ananas naturel",
  "Sucréries (Coca-Cola / Fanta / Sprite)",
  "Bières (Malta Guinness / Heineken)",
  "Vin (Rouge / Blanc / Rosé)",
  "Eau minérale",
];

export const VEHICLE_TYPES = [
  "Berline de luxe (Mercedes, BMW)",
  "4x4 / Hummer",
  "Limousine",
  "Voiture de sport",
  "Van de prestige",
];

export const DECO_STYLES = [
  "Luxe / Prestige",
  "Bohème / Nature",
  "Moderne / Contemporain",
  "Chic / Élégant",
  "Traditionnel ivoirien",
  "Minimaliste",
];

export const DECO_COLORS = [
  { id: "or", label: "Or", color: "#D4AF37" },
  { id: "blanc", label: "Blanc", color: "#FFFFFF" },
  { id: "ivoire", label: "Ivoire", color: "#FFFFF0" },
  { id: "rose", label: "Rose", color: "#F4A7BB" },
  { id: "rouge", label: "Rouge", color: "#DC2626" },
  { id: "vert", label: "Vert", color: "#16A34A" },
  { id: "bleu", label: "Bleu", color: "#2563EB" },
  { id: "violet", label: "Violet", color: "#7C3AED" },
];

export const DECO_ELEMENTS = [
  "Arches fleuries",
  "Mur végétal",
  "Centres de table",
  "Guirlandes lumineuses",
  "Tapis rouge",
  "Photobooth",
];

export const MUSIC_GENRES = [
  "Coupé-Décalé",
  "Zouglou",
  "Afrobeat",
  "Mapouka",
  "Rumba",
  "DJ mix (variété)",
];

export const DJ_EQUIPMENT = [
  "Sonorisation",
  "Éclairage",
  "Fumée / Effets spéciaux",
];

export const PHOTO_TYPES = [
  "Photographe seul",
  "Vidéaste seul",
  "Pack complet (photo + vidéo)",
];

export const PHOTO_DURATIONS = [
  "Cérémonie uniquement (4h)",
  "Demi-journée (8h)",
  "Journée complète",
  "Week-end complet",
];

export const PHOTO_OPTIONS = [
  "Album photo",
  "Vidéo montée",
  "Drone",
  "Photobooth",
];

export const SALLE_ZONES = [
  "Plateau",
  "Cocody",
  "Marcory",
  "Grand-Bassam",
  "Yamoussoukro",
  "Autre",
];

export const SALLE_CAPACITIES = [
  "Moins de 100",
  "100-300",
  "300-500",
  "500-1000",
  "Plus de 1000",
];

export const SALLE_EQUIPMENTS = [
  "Climatisation",
  "Parking",
  "Scène",
  "Sonorisation",
  "Vidéoprojecteur",
  "Cuisine",
  "Espace extérieur",
];

export type ServiceId = "salle" | "traiteur" | "voiture" | "decoration" | "dj" | "photo";

export interface FormData {
  // Step 1
  eventType: string;
  date: string;
  guests: number;
  location: string;
  // Step 2
  services: ServiceId[];
  // Step 3 - Traiteur
  menuOption: "compose" | "chef" | "";
  entrees: string[];
  plats: string[];
  desserts: string[];
  boissons: string[];
  chefPreferences: string;
  // Step 3 - Voiture
  vehicleCount: number;
  vehicleTypes: string[];
  chauffeur: boolean;
  cortegeCount: number;
  // Step 3 - Decoration
  decoStyle: string;
  decoColors: string[];
  decoElements: string[];
  // Step 3 - DJ
  musicGenre: string;
  artists: string;
  djEquipment: string[];
  // Step 3 - Photo
  photoType: string;
  photoDuration: string;
  photoOptions: string[];
  // Step 3 - Salle
  salleZone: string;
  salleCapacity: string;
  salleEquipments: string[];
  // Step 4
  fullName: string;
  phone: string;
  email: string;
  message: string;
  whatsappConfirm: boolean;
}

export const DEFAULT_FORM: FormData = {
  eventType: "",
  date: "",
  guests: 50,
  location: "",
  services: [],
  menuOption: "",
  entrees: [],
  plats: [],
  desserts: [],
  boissons: [],
  chefPreferences: "",
  vehicleCount: 1,
  vehicleTypes: [],
  chauffeur: true,
  cortegeCount: 1,
  decoStyle: "",
  decoColors: [],
  decoElements: [],
  musicGenre: "",
  artists: "",
  djEquipment: [],
  photoType: "",
  photoDuration: "",
  photoOptions: [],
  salleZone: "",
  salleCapacity: "",
  salleEquipments: [],
  fullName: "",
  phone: "+225 ",
  email: "",
  message: "",
  whatsappConfirm: true,
};
