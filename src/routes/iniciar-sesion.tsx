import { createFileRoute } from "@tanstack/react-router";
import { DemoAccess } from "@/features/cerca/auth";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/iniciar-sesion")({
  head: () =>
    pageHead(
      "Iniciar sesión",
      "Accede a la demostración de Cerca de Ti como visitante o propietario de un negocio.",
    ),
  component: LoginPage,
});
function LoginPage() {
  return <DemoAccess />;
}
