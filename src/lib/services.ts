import {
  Layers,
  PaintBucket,
  ChefHat,
  Bath,
  Frame,
  SquareStack,
  Zap,
  Droplets,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Epoxy Flooring",
    description: "Tough, good-looking epoxy floors for garages, patios, and showrooms.",
    icon: Layers,
  },
  {
    title: "Painting",
    description: "Inside and outside painting with a clean, lasting finish.",
    icon: PaintBucket,
  },
  {
    title: "Cabinets & Kitchens",
    description: "Custom cabinets and full kitchen builds made for your home.",
    icon: ChefHat,
  },
  {
    title: "Bathrooms",
    description: "Modern bathroom remodels, from tile to fixtures.",
    icon: Bath,
  },
  {
    title: "Crown Molding & Framing",
    description: "Clean trim and solid framing, done right.",
    icon: Frame,
  },
  {
    title: "Drywall",
    description: "Smooth drywall, repairs, and matching textures.",
    icon: SquareStack,
  },
  {
    title: "Full Electrical",
    description: "Licensed electrical work, panel upgrades, and EV charger installs.",
    icon: Zap,
  },
  {
    title: "Full Plumbing",
    description: "Full plumbing — repipes, fixtures, and new construction.",
    icon: Droplets,
  },
  {
    title: "Full A/C",
    description: "AC installs, replacements, and tune-ups for Florida summers.",
    icon: Wind,
  },
];
