import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, LayoutGrid, Map, SlidersHorizontal, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, distanceKm, filterBusinesses } from "./data";
import { BusinessCard, DemoMap, LocationControl } from "./components";
import { useCerca } from "./store";
export function Explorer({
  map = false,
  initialQuery = "",
  initialCategory = "Todos",
}: {
  map?: boolean;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const { businesses, location } = useCerca();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("near");
  const [nearby, setNearby] = useState(false);
  let results = filterBusinesses(businesses, query, category);
  if (nearby && location) results = results.filter((b) => distanceKm(location, b) <= 5);
  results = [...results].sort((a, b) =>
    sort === "name"
      ? a.name.localeCompare(b.name)
      : distanceKm(location ?? { lat: 18.475, lng: -69.905 }, a) -
        distanceKm(location ?? { lat: 18.475, lng: -69.905 }, b),
  );
  return (
    <main className="container-wide py-10 min-h-[650px]">
      <div className="flex flex-wrap justify-between gap-5 items-start mb-8">
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            Descubre tu comunidad
          </span>
          <h1 className="page-title mt-3">
            {map ? "Tu barrio en el mapa" : "Encuentra tu próximo lugar favorito"}
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Negocios independientes en Santo Domingo · Datos de demostración
          </p>
        </div>
        <LocationControl />
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-3.5 text-muted-foreground" />
          <input
            className="search-input pl-10!"
            aria-label="Buscar por nombre"
            placeholder="Busca un negocio por su nombre…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <label className="field sm:w-52">
          <span className="sr-only">Ordenar negocios</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="near">Más cercanos primero</option>
            <option value="name">Nombre: A – Z</option>
          </select>
        </label>
        <div className="flex gap-1">
          <Button asChild variant={map ? "outline" : "default"} className="h-11">
            <Link to="/explorar" search={{ q: query, categoria: category }}>
              <LayoutGrid />
              Lista
            </Link>
          </Button>
          <Button asChild variant={map ? "default" : "outline"} className="h-11">
            <Link to="/mapa">
              <Map />
              Mapa
            </Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {["Todos", ...categories].map((c) => (
          <Button
            size="sm"
            key={c}
            variant={category === c ? "default" : "outline"}
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-3 items-center mb-6">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{results.length}</span> negocios
          encontrados
        </p>
        <label className="flex gap-2 items-center text-sm">
          <SlidersHorizontal size={15} />
          <input
            type="checkbox"
            checked={nearby}
            disabled={!location}
            onChange={(e) => setNearby(e.target.checked)}
          />
          A menos de 5 km
        </label>
      </div>
      {nearby && location && (
        <p className="demo-note mb-5">
          Los establecimientos son ficticios y están ubicados en Santo Domingo. Puede que no haya
          negocios de demostración cerca de tu ubicación.
        </p>
      )}
      {results.length ? (
        map ? (
          <DemoMap businesses={results} />
        ) : (
          <div className="business-grid">
            {results.map((b) => (
              <BusinessCard business={b} key={b.id} />
            ))}
          </div>
        )
      ) : (
        <div className="text-center py-20">
          <Store className="mx-auto text-primary mb-4" size={40} />
          <h2 className="text-xl font-bold">No encontramos negocios</h2>
          <p className="text-muted-foreground mt-2 mb-5">
            Prueba con otro nombre o una categoría diferente.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
              setNearby(false);
            }}
          >
            Quitar filtros
          </Button>
        </div>
      )}
    </main>
  );
}
