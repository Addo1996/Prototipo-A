import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/features/cerca/home";
import { pageHead } from "@/features/cerca/data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Descubre los negocios que tienes cerca",
      "Cerca de Ti conecta tu comunidad con tiendas, restaurantes, panaderías y pequeños negocios locales.",
    ),
  component: Home,
});
