import { createFileRoute } from "@tanstack/react-router";
import { BusinessForm } from "@/features/cerca/owner";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/registrar-negocio")({
  head: () =>
    pageHead(
      "Registrar negocio",
      "Añade tu establecimiento con su dirección, ubicación y hasta cinco fotografías de la galería.",
    ),
  component: NewBusiness,
});
function NewBusiness() {
  return <BusinessForm />;
}
