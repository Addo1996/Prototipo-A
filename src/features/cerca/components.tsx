import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Store,
  Utensils,
  Croissant,
  Hammer,
  Pill,
  PencilRuler,
  ShoppingBasket,
  Shapes,
  Menu,
  X,
  Navigation,
  LocateFixed,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  defaultLocation,
  directionsUrl,
  distanceKm,
  isBusinessOpen,
  type Business,
} from "./data";
import { useCerca } from "./store";
export const categoryIcons = [
  Store,
  Utensils,
  Croissant,
  Hammer,
  Pill,
  PencilRuler,
  ShoppingBasket,
  Shapes,
];
const iconThemes = [
  "bg-soft-green text-primary",
  "bg-soft-orange text-foreground",
  "bg-soft-orange text-foreground",
  "bg-soft-blue text-foreground",
  "bg-soft-pink text-foreground",
  "bg-soft-blue text-foreground",
  "bg-soft-green text-primary",
  "bg-muted text-foreground",
];
export function Brand() {
  return (
    <Link to="/" className="brand">
      <MapPin className="brand-mark" strokeWidth={2.7} />
      <span>
        Cerca de <span className="text-primary">Ti</span>
      </span>
    </Link>
  );
}
export function Header() {
  const { user, signOut } = useCerca();
  const path = useLocation().pathname;
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <div className="container-wide h-full flex items-center justify-between gap-6">
          <Brand />
          <nav className="desktop-nav flex gap-8 items-center">
            <Link to="/" className={`nav-link ${path === "/" ? "active" : ""}`}>
              Inicio
            </Link>
            <Link to="/explorar" className={`nav-link ${path === "/explorar" ? "active" : ""}`}>
              Explorar negocios
            </Link>
            <Link to="/mapa" className={`nav-link ${path === "/mapa" ? "active" : ""}`}>
              Ver mapa
            </Link>
          </nav>
          <div className="header-actions flex gap-3 items-center">
            {user ? (
              <>
                <Button asChild variant="ghost" className="login-button">
                  <Link to={user.kind === "owner" ? "/panel" : "/explorar"}>
                    {user.kind === "owner" ? "Mi negocio" : user.name.split(" ")[0]}
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                  onClick={signOut}
                >
                  <LogOut />
                </Button>
              </>
            ) : (
              <Button asChild variant="ghost" className="login-button">
                <Link to="/iniciar-sesion">Iniciar sesión</Link>
              </Button>
            )}
            <Button asChild className="register-button h-11">
              <Link to="/registrar-negocio">
                <Store />
                Registra tu negocio
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="lg:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      {open && (
        <nav className="flex flex-col gap-4 border-b border-border bg-background px-6 py-5 lg:hidden">
          <Link to="/" onClick={() => setOpen(false)}>
            Inicio
          </Link>
          <Link to="/explorar" onClick={() => setOpen(false)}>
            Explorar negocios
          </Link>
          <Link to="/mapa" onClick={() => setOpen(false)}>
            Ver mapa
          </Link>
          <Link to="/iniciar-sesion" onClick={() => setOpen(false)}>
            Iniciar sesión
          </Link>
          <Link to="/registrar-negocio" onClick={() => setOpen(false)}>
            Registra tu negocio
          </Link>
        </nav>
      )}
    </>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-border pt-12 pb-6">
      <div className="container-wide">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="text-sm text-muted-foreground leading-7 mt-4 max-w-xs">
              Los negocios de tu barrio, más cerca que nunca.
              <br />
              Descubre, conecta y apoya lo local.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-4">Descubre</h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/explorar">Explorar negocios</Link>
              <Link to="/mapa">Negocios en el mapa</Link>
              <Link to="/registro-usuario">Únete a la comunidad</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm mb-4">Para tu negocio</h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/registro-propietario">Registra tu negocio</Link>
              <Link to="/panel">Panel del propietario</Link>
              <Link to="/iniciar-sesion">Iniciar sesión</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-10 pt-5 flex flex-wrap justify-between gap-3 text-xs text-muted-foreground">
          <span>© 2026 Cerca de Ti. Hecho para conectar comunidades.</span>
          <span>Prototipo · Negocios y datos ficticios</span>
          <span className="flex items-center gap-1">
            <MapPin size={12} /> Ecuador
          </span>
        </div>
      </div>
    </footer>
  );
}
export function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((category, i) => {
        const Icon = categoryIcons[i] ?? Store;
        return (
          <Button asChild key={category} className="category-button" variant="outline">
            <Link to="/explorar" search={{ categoria: category }}>
              <span className={`category-icon ${iconThemes[i] ?? ""}`}>
                <Icon />
              </span>
              {category === "Tiendas de barrio" ? "Tiendas de barrio" : category}
            </Link>
          </Button>
        );
      })}
    </div>
  );
}
export function BusinessCard({ business: b }: { business: Business }) {
  const { location } = useCerca();
  const distance = distanceKm(location ?? defaultLocation, b);
  const abierto = isBusinessOpen(b);
  return (
    <article className="business-card">
      <Link to="/negocio/$id" params={{ id: b.id }} className="block">
        <div className="business-photo">
          <img src={b.photos[0]} alt={b.name} loading="lazy" />

            <span
              className="open-badge"
              style={{
                backgroundColor: abierto ? "#dcfce7" : "#fee2e2",
                color: abierto ? "#166534" : "#991b1b",
              }}
            >
              <span
                className="open-dot"
                style={{
                  backgroundColor: abierto ? "#16a34a" : "#dc2626",
                }}
              />
              {abierto ? "Abierto" : "Cerrado"}
            </span>

        </div>
        <div className="business-body">
          <span className="text-primary text-[11px] font-semibold">{b.category}</span>
          <h3 className="mt-1.5">{b.name}</h3>
          <div className="business-meta">
            <MapPin size={13} />
            <span className="truncate">{b.address.split(",")[0]}</span>
          </div>
          <div className="business-bottom">
            <span className="flex gap-1.5 items-center text-muted-foreground">
              <Navigation size={12} />
              {distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(1)} km`}{" "}
              {location ? "de ti" : "del centro"}
            </span>
            <span className="flex gap-1 items-center font-semibold text-primary">
              Ver negocio
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
export function LocationControl() {
  const { location, locationStatus, locate } = useCerca();
  return (
    <div>
      <Button variant="outline" onClick={locate}>
        <LocateFixed />
        {location ? "Actualizar ubicación" : "Usar mi ubicación"}
      </Button>
      {locationStatus && (
        <p role="status" className="text-xs text-muted-foreground mt-2 max-w-sm">
          {locationStatus}
        </p>
      )}
    </div>
  );
}
export function DemoMap({ businesses }: { businesses: Business[] }) {
  const [selected, setSelected] = useState<Business | null>(null);
  return (
    <div className="demo-map">
      <svg
        className="map-drawing"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect className="map-block" x="0" y="0" width="1000" height="600" />
        <path className="map-water" d="M830 0 L1000 0 L1000 600 L910 600 Q800 300 830 0" />
        {[70, 210, 370, 540, 710].map((x) => (
          <path key={x} className="map-road" d={`M${x} 0 L${x + 80} 600`} />
        ))}
        {[80, 200, 340, 480].map((y) => (
          <path key={y} className="map-road" d={`M0 ${y} L900 ${y - 20}`} />
        ))}
        <path className="map-road-small" d="M0 40 L820 550 M50 600 L800 50" />
        <rect className="map-block" x="270" y="220" width="100" height="100" rx="10" />
        <text className="map-label" x="280" y="270">
          Parque El Ejido
        </text>
        <text className="map-label" x="440" y="60">
          BARRIO LA MARISCAL
        </text>
        <text className="map-label" x="490" y="390">
          Calle La Foch
        </text>
        <text className="map-label" x="75" y="170">
          Avenida Amazonas
        </text>
        <text className="map-label" x="700" y="530">
          Quito
        </text>
      </svg>
      {businesses.map((b, i) => (
        <Button
          className="map-pin"
          size="icon"
          variant={selected?.id === b.id ? "secondary" : "default"}
          style={{ left: `${16 + (i % 4) * 19}%`, top: `${22 + Math.floor(i / 4) * 26}%` }}
          key={b.id}
          aria-label={`Ver ${b.name} en el mapa`}
          title={b.name}
          onClick={() => setSelected(b)}
        >
          <MapPin />
        </Button>
      ))}
      {selected && (
        <div className="map-popup">
          <div className="flex justify-between gap-3">
            <h3 className="font-bold">{selected.name}</h3>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Cerrar información"
              onClick={() => setSelected(null)}
            >
              <X />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            {selected.category}
            <br />
            {selected.address}
          </p>
          <div className="flex gap-2">
            <Button asChild size="sm">
              <Link to="/negocio/$id" params={{ id: selected.id }}>
                Ver negocio
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={directionsUrl(selected)} target="_blank" rel="noreferrer">
                <Navigation />
                Cómo llegar
              </a>
            </Button>
          </div>
        </div>
      )}
      <span className="map-caption">Mapa ilustrativo · Posiciones de demostración</span>
    </div>
  );
}
