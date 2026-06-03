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
    description: "Durable, designer-grade epoxy finishes for garages, patios, and showrooms.",
    icon: Layers,
  },
  {
    title: "Painting",
    description: "Interior and exterior painting with a flawless, lasting finish.",
    icon: PaintBucket,
  },
  {
    title: "Cabinets & Kitchens",
    description: "Custom cabinetry and full kitchen builds tailored to your home.",
    icon: ChefHat,
  },
  {
    title: "Bathrooms",
    description: "Spa-inspired bathroom remodels from tile to fixtures.",
    icon: Bath,
  },
  {
    title: "Crown Molding & Framing",
    description: "Architectural trim and framing executed with millimeter precision.",
    icon: Frame,
  },
  {
    title: "Drywall",
    description: "Smooth, hand-finished drywall, repairs, and texture matching.",
    icon: SquareStack,
  },
  {
    title: "Full Electrical",
    description: "Licensed electrical work, panel upgrades, and EV charger installs.",
    icon: Zap,
  },
  {
    title: "Full Plumbing",
    description: "Complete plumbing — repipes, fixtures, and new construction.",
    icon: Droplets,
  },
  {
    title: "Full A/C",
    description: "HVAC installs, replacements, and maintenance for Florida summers.",
    icon: Wind,
  },
];
