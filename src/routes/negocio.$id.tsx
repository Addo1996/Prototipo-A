import { createFileRoute } from "@tanstack/react-router";
import { BusinessDetail } from "@/features/cerca/detail";
import { demoBusinesses, pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/negocio/$id")({
  head: ({ params }) =>
    pageHead(
      demoBusinesses.find((b) => b.id === params.id)?.name ?? "Detalle del negocio",
      "Conoce las fotos, dirección y ubicación de este negocio local y descubre cómo llegar.",
    ),
  component: DetailPage,
});
function DetailPage() {
  const { id } = Route.useParams();
  return <BusinessDetail id={id} />;
}
