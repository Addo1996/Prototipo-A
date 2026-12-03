import { createFileRoute } from "@tanstack/react-router";
import { DemoAccess } from "@/features/cerca/auth";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/registro-usuario")({
  head: () =>
    pageHead(
      "Únete a la comunidad",
      "Crea tu perfil de visitante de demostración y descubre negocios de tu comunidad.",
    ),
  component: VisitorSignup,
});
function VisitorSignup() {
  return <DemoAccess signup />;
}
