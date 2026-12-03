import { createFileRoute } from "@tanstack/react-router";
import { DemoAccess } from "@/features/cerca/auth";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/registro-propietario")({
  head: () =>
    pageHead(
      "Registro de propietarios",
      "Crea un perfil de demostración para dar visibilidad a tu establecimiento local.",
    ),
  component: OwnerSignup,
});
function OwnerSignup() {
  return <DemoAccess signup owner />;
}
