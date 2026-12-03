import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { demoBusinesses, type Business } from "./data";
interface DemoUser {
  name: string;
  email: string;
  phone: string;
  kind: "owner" | "visitor";
}
interface Store {
  businesses: Business[];
  user: DemoUser | null;
  ready: boolean;
  signIn: (user: DemoUser) => void;
  signOut: () => void;
  saveBusiness: (business: Business) => void;
  location: { lat: number; lng: number } | null;
  locationStatus: string;
  locate: () => void;
}
const Context = createContext<Store | null>(null);
export function CercaProvider({ children }: { children: ReactNode }) {
  const [businesses, setBusinesses] = useState<Business[]>(demoBusinesses);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState("");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cerca-businesses");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (b): b is Business =>
              typeof b === "object" &&
              b !== null &&
              typeof b.id === "string" &&
              typeof b.name === "string" &&
              Array.isArray(b.photos) &&
              b.photos.length <= 5 &&
              typeof b.lat === "number" &&
              typeof b.lng === "number",
          );
          setBusinesses([...demoBusinesses, ...valid]);
        }
      }
      const profile = sessionStorage.getItem("cerca-demo-user");
      if (profile) {
        const p: unknown = JSON.parse(profile);
        if (
          typeof p === "object" &&
          p !== null &&
          "name" in p &&
          "kind" in p &&
          "email" in p &&
          "phone" in p &&
          typeof p.name === "string" &&
          typeof p.email === "string" &&
          typeof p.phone === "string" &&
          (p.kind === "owner" || p.kind === "visitor")
        )
          setUser({ name: p.name, email: p.email, phone: p.phone, kind: p.kind });
      }
    } catch {
      setLocationStatus("No se pudieron recuperar los datos de esta demostración.");
    }
    setReady(true);
  }, []);
  const signIn = (u: DemoUser) => {
    sessionStorage.setItem("cerca-demo-user", JSON.stringify(u));
    setUser(u);
  };
  const signOut = () => {
    sessionStorage.removeItem("cerca-demo-user");
    setUser(null);
  };
  const saveBusiness = (b: Business) => {
    const next = businesses.some((x) => x.id === b.id)
      ? businesses.map((x) => (x.id === b.id ? b : x))
      : [...businesses, b];
    localStorage.setItem("cerca-businesses", JSON.stringify(next.filter((x) => x.owner)));
    setBusinesses(next);
  };
  const locate = () => {
    if (!navigator.geolocation) {
      setLocationStatus(
        "Tu navegador no permite consultar la ubicación. Puedes explorar los negocios de demostración.",
      );
      return;
    }
    setLocationStatus("Buscando tu ubicación…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocation({ lat: p.coords.latitude, lng: p.coords.longitude });
        setLocationStatus("Ubicación actualizada");
      },
      () =>
        setLocationStatus(
          "No pudimos acceder a tu ubicación. Puedes continuar con Santo Domingo como referencia.",
        ),
      { timeout: 10000 },
    );
  };
  return (
    <Context.Provider
      value={{
        businesses,
        user,
        ready,
        signIn,
        signOut,
        saveBusiness,
        location,
        locationStatus,
        locate,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCerca() {
  const store = useContext(Context);
  if (!store) throw new Error("CercaProvider is required");
  return store;
}
