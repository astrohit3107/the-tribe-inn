/**
 * Central icon map — lets content data reference icons by string name
 * (keeping data serializable / CMS-friendly) while rendering Lucide icons.
 */
import {
  Mountain,
  Utensils,
  Compass,
  Coffee,
  BedDouble,
  Flame,
  Sparkles,
  Map,
  HeartHandshake,
  Telescope,
  Moon,
  Orbit,
  Camera,
  Sunrise,
  Wind,
  Flower2,
  Trees,
  Salad,
  Smartphone,
  Users,
  MountainSnow,
  Footprints,
  Tent,
  Home,
  CarFront,
  Waves,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  mountain: Mountain,
  utensils: Utensils,
  compass: Compass,
  coffee: Coffee,
  "bed-double": BedDouble,
  flame: Flame,
  sparkles: Sparkles,
  map: Map,
  "heart-handshake": HeartHandshake,
  telescope: Telescope,
  moon: Moon,
  orbit: Orbit,
  camera: Camera,
  sunrise: Sunrise,
  wind: Wind,
  flower: Flower2,
  trees: Trees,
  salad: Salad,
  smartphone: Smartphone,
  users: Users,
  "mountain-snow": MountainSnow,
  footprints: Footprints,
  tent: Tent,
  home: Home,
  "car-front": CarFront,
  waves: Waves,
  "graduation-cap": GraduationCap,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.5,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = map[name] ?? Mountain;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
