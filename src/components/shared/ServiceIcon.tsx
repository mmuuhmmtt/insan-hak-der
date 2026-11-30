import {
  BookMarked,
  BookOpen,
  Droplet,
  Eye,
  Globe,
  GraduationCap,
  HeartHandshake,
  Home,
  MapPin,
  Moon,
  Palette,
  Plane,
  Route,
  Scale,
  ShieldCheck,
  Siren,
  Sparkles,
  Sprout,
  Stethoscope,
} from "lucide-react";
import type { ServiceIconKey } from "@/types/site";

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ iconKey, className = "h-5 w-5" }: ServiceIconProps) {
  switch (iconKey) {
    case "siren":
      return <Siren className={className} aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className={className} aria-hidden="true" />;
    case "globe":
      return <Globe className={className} aria-hidden="true" />;
    case "moon":
      return <Moon className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "droplet":
      return <Droplet className={className} aria-hidden="true" />;
    case "home":
      return <Home className={className} aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "route":
      return <Route className={className} aria-hidden="true" />;
    case "sprout":
      return <Sprout className={className} aria-hidden="true" />;
    case "shield-heart":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "book-open":
      return <BookOpen className={className} aria-hidden="true" />;
    case "stethoscope":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "eye":
      return <Eye className={className} aria-hidden="true" />;
    case "book-marked":
      return <BookMarked className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "scale":
      return <Scale className={className} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={className} aria-hidden="true" />;
    case "plane":
      return <Plane className={className} aria-hidden="true" />;
  }
}
