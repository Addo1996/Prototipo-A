import { createFileRoute } from "@tanstack/react-router";
import { Explorer } from "@/features/cerca/explorer";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/explorar")({
  validateSearch: (s: Record<string, unknown>): { q?: string; categoria?: string } => ({
    ...(typeof s["q"] === "string" ? { q: s["q"] } : {}),
    ...(typeof s["categoria"] === "string" ? { categoria: s["categoria"] } : {}),
  }),
  head: () =>
    pageHead(
      "Explorar negocios",
      "Encuentra tiendas, panaderías, restaurantes y más negocios locales cerca de ti.",
    ),
  component: ExplorePage,
});
function ExplorePage() {
  const s = Route.useSearch();
  return (
    <Explorer
      key={`${s.q ?? ""}-${s.categoria ?? ""}`}
      initialQuery={s.q ?? ""}
      initialCategory={s.categoria ?? "Todos"}
    />
  );
}
