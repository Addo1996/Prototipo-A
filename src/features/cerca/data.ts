import bakery from "@/assets/bakery.jpg.asset.json";
import restaurant from "@/assets/restaurant.jpg.asset.json";
import grocery from "@/assets/grocery.jpg.asset.json";
import hardware from "@/assets/hardware.jpg.asset.json";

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
export interface Business {
  id: string;
  name: string;
  category: Category;
  description: string;
  address: string;
  phone: string;
  photos: string[];
  lat: number;
  lng: number;
  owner?: boolean;
}
const names: [string, Category, string][] = [
  ["Panadería El Buen Pan", "Panaderías", bakery.url],
  ["Colmado Don Pepe", "Tiendas de barrio", grocery.url],
  ["Comedor Doña Rosa", "Restaurantes", restaurant.url],
  ["Ferretería La Esquina", "Ferreterías", hardware.url],
  ["Colmado La Esperanza", "Tiendas de barrio", grocery.url],
  ["Tienda Los Vecinos", "Tiendas de barrio", grocery.url],
  ["Restaurante El Patio", "Restaurantes", restaurant.url],
  ["Comedor Sabor de Casa", "Restaurantes", restaurant.url],
  ["Panadería La Espiga", "Panaderías", bakery.url],
  ["Ferretería El Constructor", "Ferreterías", hardware.url],
];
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
  address: `Calle ${["Las Flores", "Los Almendros", "La Primavera", "El Sol"][i % 4] ?? "El Sol"} #${12 + i * 3}, Barrio Jardines, Santo Domingo`,
  phone: `+1 (809) 555-${String(100 + i).padStart(4, "0")}`,
  photos: [photo],
  lat: 18.473 + (i % 4) * 0.004,
  lng: -69.908 + Math.floor(i / 4) * 0.005,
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
