import { innovaNav } from "@/content/innova";
import { serviceNav } from "@/content/services";
import { tempoNav } from "@/content/tempo";
import { vehicleNav } from "@/content/vehicles";

export type NavLink = { href: string; label: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    href: "/services",
    label: "Services",
    children: serviceNav.map((s) => ({
      href: `/services/${s.slug}`,
      label: s.label,
      description: s.short,
    })),
  },
  { href: "/vehicles", label: "Vehicles", children: [...vehicleNav] },
  { href: "/innova", label: "Innova", children: [...innovaNav] },
  { href: "/tempo-traveller", label: "Tempo Traveller", children: tempoNav },
  { href: "/contact", label: "Contact" },
];
