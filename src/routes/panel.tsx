import { createFileRoute } from "@tanstack/react-router";
import { OwnerPanel } from "@/features/cerca/owner";
import { pageHead } from "@/features/cerca/data";
export const Route = createFileRoute("/panel")({
  head: () =>
    pageHead(
      "Mi panel de negocios",
      "Consulta y gestiona los datos y fotografías de tus establecimientos de demostración.",
    ),
  component: OwnerPanel,
});
