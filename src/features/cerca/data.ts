export const MAX_PHOTOS = 5;
export const categories = [
  "Tiendas de barrio",
  "Restaurantes",
  "Panaderías",
  "Ferreterías",
  "Farmacias",
  "Papelerías",
  "Minimarkets",
  "Otros",
] as const;
export type Category = (typeof categories)[number];
export const cityLabel = "Quito, Pichincha";
export const defaultLocation = { lat: -0.1807, lng: -78.4678 };
export interface Business {
  id: string;
  name: string;
  category: Category;
  description: string;
  address: string;
  phone: string;
  photos: string[];
  openingTime: string;
  closingTime: string;
  lat: number;
  lng: number;
  owner?: boolean;
  ownerId?: string;
  manualStatus?: "automatico" | "abierto" | "cerrado";
}

const names: [string, Category, string][] = [
  ["Panadería El Buen Pan", "Panaderías", "/images/bakery.jpg"],
  ["Colmado Don Pepe", "Tiendas de barrio", "/images/grocery.jpg"],
  ["Comedor Doña Rosa", "Restaurantes", "/images/restaurant.jpg"],
  ["Ferretería La Esquina", "Ferreterías", "/images/hardware.jpg"],
  ["Colmado La Esperanza", "Tiendas de barrio", "/images/grocery.jpg"],
  ["Tienda Los Vecinos", "Tiendas de barrio", "/images/grocery.jpg"],
  ["Restaurante El Patio", "Restaurantes", "/images/restaurant.jpg"],
  ["Comedor Sabor de Casa", "Restaurantes", "/images/restaurant.jpg"],
  ["Panadería La Espiga", "Panaderías", "/images/bakery.jpg"],
  ["Ferretería El Constructor", "Ferreterías", "/images/hardware.jpg"],
];

const streets = ["La Foch", "José de Antepara", "Reinhard", "Nueva York"];
const barrios = ["La Mariscal", "Bellavista", "La Floresta", "Itchimía"];
export const demoBusinesses: Business[] = names.map(([name, category, photo], i) => ({
  id: `local-${i + 1}`,
  name,
  category,
  description:
    category === "Panaderías"
      ? "Pan recién horneado, dulces artesanales y una sonrisa cada mañana. Un pequeño rincón de tradición para compartir con tu familia."
      : category === "Tiendas de barrio"
        ? "Todo lo que necesitas para el día a día, con la atención cercana de un negocio de barrio. Frutas, verduras y productos de primera necesidad."
        : category === "Restaurantes"
          ? "El sabor de la cocina casera en un ambiente acogedor. Disfruta recetas tradicionales preparadas con ingredientes frescos y mucho cariño."
          : "Herramientas, materiales y consejos para tus proyectos. Atención personalizada para encontrar justo lo que necesitas.",
  address: `Calle ${streets[i % 4] ?? "La Foch"} #${12 + i * 3}, ${barrios[i % 4] ?? "La Mariscal"}, Quito`,
  phone: `+593 2 255 ${String(1000 + i)}`,
  photos: [photo],
  openingTime: "08:00",
  closingTime: "20:00",
  lat: -0.183 + (i % 4) * 0.004,
  lng: -78.47 + Math.floor(i / 4) * 0.005,
}));
export function filterBusinesses(businesses: Business[], query: string, category: string) {
  const normalized = query
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return businesses.filter(
    (b) =>
      (category === "Todos" || b.category === category) &&
      b.name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(normalized),
  );
}
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r,
    dLng = (b.lng - a.lng) * r;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
export function isBusinessOpen(
  business: Business,
  date: Date = new Date(),
) {
  // Priorizar el estado configurado manualmente.
  if (business.manualStatus === "abierto") return true;
  if (business.manualStatus === "cerrado") return false;
  const [openingHour = 0, openingMinute = 0] = business.openingTime
    .split(":")
    .map(Number);

  const [closingHour = 0, closingMinute = 0] = business.closingTime
    .split(":")
    .map(Number);

  const opening = openingHour * 60 + openingMinute;
  const closing = closingHour * 60 + closingMinute;
  const current = date.getHours() * 60 + date.getMinutes();

  if (opening === closing) return false;

  if (opening < closing) {
    return current >= opening && current < closing;
  }

  return current >= opening || current < closing;
}
export function photoLimitError(existing: number, added: number) {
  return existing + added > MAX_PHOTOS
    ? "Puedes subir un máximo de 5 fotografías. Elimina una foto antes de añadir otra."
    : "";
}
export const directionsUrl = (b: Business) =>
  `https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}`;
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Cerca de Ti` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Cerca de Ti` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
