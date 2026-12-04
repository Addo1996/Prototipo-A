import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Search,
  MapPin,
  ArrowRight,
  Store,
  Navigation,
  Compass,
  Heart,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
const hero = "/images/restaurant.jpg";
import { BusinessCard, CategoryGrid } from "./components";
import { useCerca } from "./store";
export function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { businesses } = useCerca();
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={hero}
          alt="Un restaurante local acogedor con mesas y vegetación"
        />
        <div className="hero-shade" />
        <div className="container-wide hero-content">
          <div className="hero-eyebrow">
            <span className="w-2 h-2 rounded-full bg-primary" /> Grandes descubrimientos, a pocos
            pasos
          </div>
          <h1>
            Descubre los negocios
            <br />
            que tienes cerca<span className="text-primary">.</span>
          </h1>
          <p>
            Lo que buscas puede estar a la vuelta de la esquina.
            <br className="hidden sm:block" /> Encuentra, visita y apoya a los negocios de tu
            comunidad.
          </p>
          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              void navigate({ to: "/explorar", search: { q: query } });
            }}
          >
            <Search className="text-muted-foreground shrink-0" size={21} />
            <input
              aria-label="Buscar negocios"
              placeholder="¿Qué estás buscando hoy?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="hero-location">
              <MapPin size={16} className="text-primary" />
              Quito, Pichincha
            </span>
            <Button type="submit" className="h-11">
              Explorar
              <ArrowRight />
            </Button>
          </form>
          <div className="hero-footnote">
            <MapPin size={13} /> Negocios locales. Personas reales. Tu comunidad.
          </div>
        </div>
      </section>
      <section className="container-wide py-10">
        <div className="section-heading">
          <div>
            <h2>¿Qué necesitas hoy?</h2>
            <p>Un mundo de opciones en tu propio barrio.</p>
          </div>
          <Button asChild variant="ghost" className="section-all text-primary">
            <Link to="/explorar">
              Ver todas
              <ChevronRight />
            </Link>
          </Button>
        </div>
        <CategoryGrid />
      </section>
      <section className="bg-muted py-11">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="text-primary text-[11px] uppercase font-bold mb-2 tracking-widest">
                El corazón de tu comunidad
              </div>
              <h2>Negocios que vale la pena descubrir</h2>
              <p>Pequeños negocios, grandes historias. Conoce nuestros destacados.</p>
            </div>
            <Button asChild variant="outline" className="section-all">
              <Link to="/explorar">
                Ver todos los negocios
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="business-grid">
            {businesses.slice(0, 4).map((b) => (
              <BusinessCard key={b.id} business={b} />
            ))}
          </div>
        </div>
      </section>
      <section className="container-wide py-14">
        <div className="section-heading mb-9">
          <div>
            <h2>Más cerca de lo que imaginas</h2>
            <p>Descubrir tu próximo lugar favorito es así de sencillo.</p>
          </div>
        </div>
        <div className="steps">
          {[
            {
              icon: Compass,
              title: "1. Encuentra lo que buscas",
              text: "Explora las categorías o busca ese negocio que necesitas en tu día a día.",
            },
            {
              icon: Store,
              title: "2. Conoce el lugar",
              text: "Mira sus fotos, conoce su historia y consulta toda la información antes de ir.",
            },
            {
              icon: Navigation,
              title: "3. Visita y apoya lo local",
              text: "Encuentra la ruta y descubre todo lo que tu comunidad tiene para ofrecer.",
            },
          ].map((s) => (
            <div key={s.title}>
              <div className="step-icon">
                <s.icon />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="owner-band py-10">
        <div className="container-wide flex flex-col sm:flex-row items-start sm:items-center justify-between gap-7">
          <div>
            <span className="text-xs text-primary font-bold flex items-center gap-2 mb-3">
              <Heart size={15} /> TU NEGOCIO TAMBIÉN TIENE UN LUGAR AQUÍ
            </span>
            <h2>Que tu comunidad te encuentre.</h2>
            <p className="text-sm text-muted-foreground mt-3">
              Dale visibilidad a tu negocio y conecta con las personas de tu barrio.
            </p>
          </div>
          <Button asChild className="h-12 px-6">
            <Link to="/registro-propietario">
              <Store />
              Registrar mi negocio
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
