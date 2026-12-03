import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Navigation,
  Store,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { directionsUrl } from "./data";
import { DemoMap } from "./components";
import { useCerca } from "./store";
export function BusinessDetail({ id }: { id: string }) {
  const { businesses, ready } = useCerca();
  const b = businesses.find((b) => b.id === id);
  const [photo, setPhoto] = useState(0);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoom(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [zoom]);
  if (!b)
    return (
      <main className="container-wide py-20">
        <h1 className="page-title">{ready ? "Negocio no encontrado" : "Cargando negocio…"}</h1>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/explorar">
            <ArrowLeft />
            Volver a explorar
          </Link>
        </Button>
      </main>
    );
  return (
    <main className="container-wide py-8">
      <Button asChild variant="ghost" className="mb-7 px-0">
        <Link to="/explorar">
          <ArrowLeft />
          Volver a los negocios
        </Link>
      </Button>
      <div className="detail-layout">
        <div>
          <Button
            variant="ghost"
            className="h-auto w-full p-0"
            aria-label="Ampliar fotografía"
            onClick={() => setZoom(true)}
          >
            <img
              className="detail-photo"
              src={b.photos[photo] ?? b.photos[0]}
              alt={`${b.name}, fotografía ${photo + 1}`}
            />
          </Button>
          <div className="flex gap-3 mt-3 flex-wrap">
            {b.photos.map((p, i) => (
              <Button
                key={`${p.slice(0, 40)}-${i}`}
                variant={photo === i ? "default" : "outline"}
                className="p-1 h-20 w-24"
                onClick={() => setPhoto(i)}
                aria-label={`Ver fotografía ${i + 1}`}
              >
                <img
                  src={p}
                  alt={`Vista ${i + 1}`}
                  className="w-full h-full object-cover rounded"
                />
              </Button>
            ))}
          </div>
        </div>
        <div>
          <span className="text-xs text-primary font-bold flex items-center gap-2">
            <Store size={15} />
            {b.category}
          </span>
          <h1 className="page-title mt-3">{b.name}</h1>
          <div className="text-xs text-primary mt-4 font-semibold">
            Negocio independiente · Quito, Pichincha
          </div>
          <p className="text-muted-foreground leading-7 text-sm my-6">{b.description}</p>
          <div className="border-t border-border pt-5 space-y-5">
            <div className="flex gap-3">
              <MapPin size={20} className="text-primary shrink-0" />
              <div>
                <h2 className="text-sm font-bold">Dirección</h2>
                <p className="text-sm text-muted-foreground mt-1">{b.address}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone size={20} className="text-primary" />
              <div>
                <h2 className="text-sm font-bold">Teléfono de demostración</h2>
                <p className="text-sm text-muted-foreground mt-1">{b.phone}</p>
              </div>
            </div>
          </div>
          <Button asChild className="h-12 w-full mt-8">
            <a href={directionsUrl(b)} target="_blank" rel="noreferrer">
              <Navigation />
              Cómo llegar
              <ChevronRight />
            </a>
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">
            Se abrirá Google Maps con este destino.
          </p>
        </div>
      </div>
      <section className="mt-12 mb-8">
        <h2 className="text-xl font-bold mb-5">Encuéntralo en el barrio</h2>
        <DemoMap businesses={[b]} />
      </section>
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galería del negocio"
          className="fixed inset-0 z-50 bg-ink text-ink-foreground flex flex-col items-center justify-center p-6"
        >
          <Button
            variant="secondary"
            className="absolute top-5 right-5"
            onClick={() => setZoom(false)}
          >
            Cerrar
          </Button>
          <img
            src={b.photos[photo]}
            alt={b.name}
            className="max-h-[75vh] max-w-full object-contain"
          />
          <div className="flex items-center gap-6 mt-5">
            <Button
              variant="secondary"
              size="icon"
              aria-label="Foto anterior"
              onClick={() => setPhoto((photo + b.photos.length - 1) % b.photos.length)}
            >
              <ChevronLeft />
            </Button>
            <span>
              {photo + 1} / {b.photos.length}
            </span>
            <Button
              variant="secondary"
              size="icon"
              aria-label="Foto siguiente"
              onClick={() => setPhoto((photo + 1) % b.photos.length)}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
