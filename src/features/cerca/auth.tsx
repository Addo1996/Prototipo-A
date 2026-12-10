import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Store, Compass, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCerca } from "./store";
export function DemoAccess({
  signup = false,
  owner = false,
}: {
  signup?: boolean;
  owner?: boolean;
}) {
  const { signIn } = useCerca();
  const navigate = useNavigate();
  const [kind, setKind] = useState<"owner" | "visitor">(owner ? "owner" : "visitor");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const password = String(data.get("password") ?? "");
    if (signup && password !== data.get("confirm")) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    const email = String(data.get("email"));
    try {
      signIn({
        id: `${kind}-${email.trim().toLowerCase()}`,
        name: signup
          ? String(data.get("name"))
          : kind === "owner"
            ? "Propietario de ejemplo"
            : "Visitante de ejemplo",
        email: email.trim().toLowerCase(),
        phone: String(data.get("phone") ?? ""),
        kind,
      });
      void navigate({ to: kind === "owner" ? "/panel" : "/explorar" });
    } catch {
      setError("Tu navegador no permite guardar esta sesión de demostración.");
    }
  }
  return (
    <main className="auth-shell">
      <div className="step-icon">{owner ? <Store /> : <Compass />}</div>
      <h1 className="page-title">
        {signup
          ? owner
            ? "Tu negocio, más cerca de todos"
            : "Descubre tu comunidad"
          : "Qué bueno tenerte cerca"}
      </h1>
      <p className="text-muted-foreground text-sm mt-4 mb-6">
        {signup
          ? "Crea tu perfil de demostración y forma parte de Cerca de Ti."
          : "Entra y sigue descubriendo los negocios de tu barrio."}
      </p>
      <p className="demo-note mb-6">
        Acceso simulado: utiliza datos ficticios. No hay cuentas reales y no guardamos contraseñas.
        Los negocios se conservan solo en este navegador.
      </p>
      {!signup && (
        <div className="grid grid-cols-2 gap-2 mb-6">
          <Button
            variant={kind === "visitor" ? "default" : "outline"}
            onClick={() => setKind("visitor")}
          >
            <Compass />
            Soy visitante
          </Button>
          <Button
            variant={kind === "owner" ? "default" : "outline"}
            onClick={() => setKind("owner")}
          >
            <Store />
            Tengo un negocio
          </Button>
        </div>
      )}
      <form className="space-y-5" onSubmit={submit}>
        {signup && (
          <label className="field">
            Nombre completo
            <input name="name" required autoComplete="off" placeholder="Nombre de ejemplo" />
          </label>
        )}
        <label className="field">
          Correo electrónico
          <input
            type="email"
            name="email"
            autoComplete="off"
            required
            placeholder="ejemplo@correo.com"
          />
        </label>
        {signup && owner && (
          <label className="field">
            Número de teléfono
            <input type="tel" name="phone" required placeholder="0987 654 321" />
          </label>
        )}
        <label className="field">
          Contraseña de demostración
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              minLength={6}
              required
              autoComplete="off"
              placeholder="Mínimo 6 caracteres"
              className="pr-12!"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-1 right-1"
              aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff /> : <Eye />}
            </Button>
          </div>
        </label>
        {signup && (
          <label className="field">
            Confirmar contraseña
            <input
              type={show ? "text" : "password"}
              name="confirm"
              required
              minLength={6}
              autoComplete="off"
              placeholder="Repite la contraseña"
            />
          </label>
        )}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full h-12">
          {signup ? "Crear perfil de demostración" : "Entrar a la demostración"}
          <ArrowRight />
        </Button>
      </form>
      <div className="text-sm text-center text-muted-foreground mt-7">
        {signup ? (
          <>
            ¿Ya tienes un perfil?{" "}
            <Link className="text-primary font-semibold" to="/iniciar-sesion">
              Inicia sesión
            </Link>
          </>
        ) : (
          <>
            ¿Primera vez por aquí?{" "}
            <Link
              className="text-primary font-semibold"
              to={kind === "owner" ? "/registro-propietario" : "/registro-usuario"}
            >
              Regístrate
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
