import { innovaPages } from "@/content/innova";
import { servicePages } from "@/content/services";
import { tempoPages } from "@/content/tempo";
import { vehiclePages } from "@/content/vehicles";

type RouteEntry = { path: string; priority: number };

/** Every indexable route, derived from the content files. Used by the sitemap and QA. */
export function allRoutes(): RouteEntry[] {
  return [
    { path: "/", priority: 1 },
    { path: "/innova", priority: 0.95 },
    { path: "/tempo-traveller", priority: 0.95 },
    { path: "/vehicles/force-urbania", priority: 0.9 },
    { path: "/vehicles/mini-bus", priority: 0.9 },
    ...Object.values(innovaPages).map((p) => ({ path: p.path, priority: 0.85 })),
    ...Object.values(tempoPages).map((p) => ({ path: p.path, priority: 0.85 })),
    { path: "/services", priority: 0.7 },
    ...Object.values(servicePages).map((p) => ({ path: p.path, priority: 0.8 })),
    { path: "/vehicles", priority: 0.7 },
    ...Object.values(vehiclePages)
      .filter((p) => !["/vehicles/force-urbania", "/vehicles/mini-bus"].includes(p.path))
      .map((p) => ({ path: p.path, priority: 0.7 })),
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.6 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
}
