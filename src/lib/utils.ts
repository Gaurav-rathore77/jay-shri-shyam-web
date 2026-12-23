import { siteConfig, type IconName } from "@/data/site";
import {
  Boxes,
  Building2,
  CalendarDays,
  CarFront,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Container,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  MessageSquare,
  Package,
  Phone,
  Route,
  Settings2,
  ShieldCheck,
  Truck,
  Users,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Join class names without pulling in an extra dependency. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Build a WhatsApp deep link with a prefilled message. */
export function whatsappLink(message?: string): string {
  return whatsappLinkTo(siteConfig.whatsappNumber, message);
}

/** Build a WhatsApp deep link to a specific company number. */
export function whatsappLinkTo(number: string, message?: string): string {
  const base = `https://wa.me/${number.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const imageAltByPath: Record<string, string> = {
  "/images/india/india-truck-covered.jpg": "Indian truck carrying a covered load on a highway",
  "/images/india/india-ashok-leyland.jpg": "White Indian truck with a covered load on the highway",
  "/images/india/india-warehouse-team.jpg": "Warehouse team carrying packed boxes along a storage aisle",
  "/images/india/india-warehouse-forklift.jpg": "Forklift moving stock inside an Indian warehouse",
  "/images/india/india-truck-sunset.jpg": "Indian truck travelling on a highway at sunset",
  "/images/india/india-truck-fleet.jpg": "Row of multi-axle trucks moving along an Indian highway",
  "/images/india/india-goods-carrier.jpg": "Decorated Indian goods carrier truck parked beside a road",
  "/images/india/india-mini-truck.jpg": "Small Indian truck on a rural road",
  "/images/india/india-truck-side.jpg": "Indian truck carrying a covered load along a highway",
  "/images/india/india-truck-colorful.jpg": "Colourful Indian truck travelling on a highway",
  "/images/india/india-truck-mountain.jpg": "Decorated Indian truck on a mountain road",
  "/images/india/india-loading-goods.jpg": "Workers loading goods onto a truck in India",
  "/images/india/india-office-shifting.jpg": "Packed boxes ready for an office relocation",
  "/images/india/india-truck-street.jpg": "Close-up of an Indian goods truck on a roadside",
  "/images/india/india-truck-front.jpg": "Front view of an Indian truck moving along a highway",
  "/images/india/india-warehouse-racks.jpg": "Warehouse racks stacked with packaged goods",
  "/images/india/india-highway-trucks.jpg": "Trucks and cars travelling along an Indian highway",
  "/images/india/india-truck-wheels-night.jpg": "Close-up of truck wheels at night",
  "/images/india/india-loading-sacks.jpg": "Workers loading sacks onto a goods truck in India",
  "/images/india/india-truck-closeup.jpg": "Decorated front of an Indian commercial truck",
  "/images/india/india-forklift-yard.jpg": "Forklifts parked in an industrial yard",
};

/** Descriptive alt text derived from the local photograph path. */
export function imageAlt(url: string): string {
  return imageAltByPath[url] ?? "Commercial transportation and logistics operations in India";
}

/** Display phone numbers in a readable Indian format. */
export function formatPhone(phone: string): string {
  if (phone.length === 10) {
    return `${phone.slice(0, 5)} ${phone.slice(5)}`;
  }
  return phone;
}

/** Digit-only tel: link. */
export function telLink(phone: string): string {
  return `tel:+91${phone.replace(/\D/g, "").slice(-10)}`;
}

export const iconMap: Record<IconName, LucideIcon> = {
  truck: Truck,
  package: Package,
  warehouse: Warehouse,
  route: Route,
  shield: ShieldCheck,
  clock: Clock,
  mapPin: MapPin,
  phone: Phone,
  mail: Mail,
  calendar: CalendarDays,
  globe: Globe2,
  layers: Layers3,
  users: Users,
  message: MessageSquare,
  clipboard: ClipboardCheck,
  car: CarFront,
  boxes: Boxes,
  container: Container,
  wrench: Wrench,
  building: Building2,
  settings: Settings2,
  check: CheckCircle2,
};
