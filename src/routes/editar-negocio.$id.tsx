import { createFileRoute } from "@tanstack/react-router";
import { BusinessForm } from "@/features/cerca/owner";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/editar-negocio/$id")({
  head: () =>
    pageHead(
      "Editar negocio",
      "Actualiza la información y las fotos de la galería de tu establecimiento.",
    ),
  component: EditBusiness,
});
function EditBusiness() {
  const { id } = Route.useParams();
  return <BusinessForm editId={id} />;
}
