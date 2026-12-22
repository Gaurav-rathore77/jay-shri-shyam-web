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

const imageAltById: Record<string, string> = {
  "1601584115197-04ecc0da31d7": "White commercial freight truck on a highway",
  "1519003722824-194d4455a60c": "Freight truck travelling on a mountain road",
  "1586528116311-ad8dd3c8310d": "Packages stored on shelves in a warehouse",
  "1587293852726-70cdb56c2866": "Warehouse racks stacked with packed goods",
  "1616401784845-180882ba9ba8": "Warehouse operations with a forklift and stored stock",
  "1553413077-190dd305871c": "Warehouse aisle with rows of stored goods",
  "1592838064575-70ed626d3a0e": "Box truck on an open highway",
  "1616432043562-3671ea2e5242": "Box truck on a road at sunset",
  "1492168732976-2676c584c675": "Aerial view of commercial trucks parked in a logistics yard",
  "1551830820-330a71b99659": "Pickup truck on a road",
  "1586191552932-5ac04df1d88d": "Front view of a heavy commercial truck",
  "1576728475513-68e60fbb65ff": "Multi-axle commercial truck with trailers",
  "1501700493788-fa1a4fc9fe62": "Heavy commercial truck hauling trailers",
};

/** Descriptive alt text derived from the source photograph. */
export function imageAlt(url: string): string {
  const id = url.match(/photo-([0-9a-z-]+)/)?.[1] ?? "";
  return imageAltById[id] ?? "Commercial transportation and logistics operations";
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
