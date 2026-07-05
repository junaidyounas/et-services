import {
  Award,
  Calendar,
  Car,
  Clock,
  Gauge,
  MapPin,
  MessageCircle,
  Shield,
  Star,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  star: Star,
  users: Users,
  "map-pin": MapPin,
  car: Car,
  wrench: Wrench,
  gauge: Gauge,
  shield: Shield,
  calendar: Calendar,
  clock: Clock,
  award: Award,
  "message-circle": MessageCircle,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Wrench;
}
