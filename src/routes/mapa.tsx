import { createFileRoute } from "@tanstack/react-router";
import { Explorer } from "@/features/cerca/explorer";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/mapa")({
  head: () =>
    pageHead(
      "Mapa de negocios",
      "Descubre establecimientos locales en el mapa de demostración de Cerca de Ti.",
    ),
  component: MapPage,
});
function MapPage() {
  return <Explorer map />;
}
