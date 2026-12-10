import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Store,
  Plus,
  ArrowLeft,
  Upload,
  X,
  Save,
  Pencil,
  Eye,
  CheckCircle2,
  ImagePlus,
  LocateFixed,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  defaultLocation,
  MAX_PHOTOS,
  photoLimitError,
  type Business,
  type Category,
} from "./data";
import { useCerca } from "./store";
function OwnerGate() {
  return (
    <main className="auth-shell">
      <div className="step-icon">
        <Store />
      </div>
      <h1 className="page-title">Un espacio para tu negocio</h1>
      <p className="text-muted-foreground text-sm my-6">
        Entra como propietario para registrar y gestionar tus establecimientos de demostración.
      </p>
      <Button asChild className="w-full h-12">
        <Link to="/iniciar-sesion">Iniciar sesión</Link>
      </Button>
      <Button asChild variant="outline" className="w-full h-12 mt-3">
        <Link to="/registro-propietario">Crear perfil de propietario</Link>
      </Button>
      <p className="demo-note mt-5">
        Este panel es una demostración local, no un sistema de acceso privado.
      </p>
    </main>
  );
}
export function OwnerPanel() {
  const {
    businesses,
    user,
    ready,
    deleteBusiness,
    setBusinessStatus,
  } = useCerca();
  const [mensaje, setMensaje] = useState("");

  function eliminarNegocio(id: string) {
    const confirmar = window.confirm(
      "¿Está seguro de que desea eliminar este negocio?",
    );

    if (!confirmar) return;

    deleteBusiness(id);
    setMensaje("Negocio eliminado");

    window.setTimeout(() => {
      setMensaje("");
    }, 3000);
  }
  if (!ready) return <main className="container-wide py-16">Cargando tu panel…</main>;
  if (!user || user.kind !== "owner") return <OwnerGate />;
  const owned = businesses.filter(
    (b) => b.owner && b.ownerId === user.id,
  );
  return (
    <main className="container-wide py-12 min-h-[650px]">
      {mensaje && (
        <div
          role="status"
          className="mb-6 rounded-lg bg-green-100 text-green-800 px-4 py-3 font-semibold text-sm"
        >
          {mensaje}
        </div>
      )}
      <div className="flex flex-wrap justify-between gap-5 mb-8">
        <div>
          <span className="text-xs text-primary font-semibold uppercase tracking-widest">
            Panel del propietario
          </span>
          <h1 className="page-title mt-3">Hola, {user.name.split(" ")[0]}.</h1>
          <p className="text-sm text-muted-foreground mt-3">
            Tu comunidad está esperando descubrir tu negocio.
          </p>
        </div>
        <Button asChild className="h-11">
          <Link to="/registrar-negocio">
            <Plus />
            Registrar negocio
          </Link>
        </Button>
      </div>
      <div className="flex flex-wrap gap-8 border-y border-border py-6 mb-9">
        <div>
          <span className="text-3xl font-bold">{owned.length}</span>
          <p className="text-xs text-muted-foreground mt-1">Negocios registrados</p>
        </div>
        <div>
          <span className="text-3xl font-bold text-primary">{owned.length}</span>
          <p className="text-xs text-muted-foreground mt-1">Publicados en la demostración</p>
        </div>
      </div>
      <h2 className="text-xl font-bold mb-5">Mis establecimientos</h2>
      {owned.length ? (
        <div className="space-y-5">
          {owned.map((b) => (
            <article
              key={b.id}
              className="border-b border-border py-5 flex flex-col sm:flex-row gap-6"
            >
              <img
                src={b.photos[0]}
                alt={b.name}
                className="w-full sm:w-48 h-36 object-cover rounded-md"
              />
              <div className="flex-1">
                <span className="text-xs text-primary">{b.category}</span>
                <h3 className="text-xl font-bold mt-2">{b.name}</h3>
                <p className="text-sm text-muted-foreground mt-2">{b.address}</p>
                <p className="text-xs text-primary flex items-center gap-1 mt-3">
                  <CheckCircle2 size={13} />
                  Publicado · Solo en este navegador
                </p>
                <div className="mt-4">
                  <p className="text-sm font-semibold mb-2">
                    Estado del negocio
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={(b.manualStatus ?? "automatico") === "automatico" ? "default" : "outline"}
                      onClick={() => setBusinessStatus(b.id, "automatico")}
                    >
                      Automático
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant={b.manualStatus === "abierto" ? "default" : "outline"}
                      onClick={() => setBusinessStatus(b.id, "abierto")}
                    >
                      Abierto
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant={b.manualStatus === "cerrado" ? "default" : "outline"}
                      onClick={() => setBusinessStatus(b.id, "cerrado")}
                    >
                      Cerrado
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-col gap-3">
                <Button asChild variant="outline">
                  <Link to="/negocio/$id" params={{ id: b.id }}>
                    <Eye />
                    Ver negocio
                  </Link>
                </Button>

                <Button asChild>
                  <Link to="/editar-negocio/$id" params={{ id: b.id }}>
                    <Pencil />
                    Editar datos y fotos
                  </Link>
                </Button>

                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => eliminarNegocio(b.id)}
                >
                  <Trash2 />
                  Eliminar negocio
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center bg-muted">
          <Store size={44} className="text-primary mx-auto mb-5" />
          <h3 className="text-xl font-bold">Tu primer negocio empieza aquí</h3>
          <p className="text-sm text-muted-foreground mt-3 mb-6">
            Añade sus datos y fotos para verlo en el explorador.
          </p>
          <Button asChild>
            <Link to="/registrar-negocio">
              <Plus />
              Registrar mi primer negocio
            </Link>
          </Button>
        </div>
      )}
      <p className="demo-note mt-8">
        Los establecimientos de este panel se guardan en este navegador y son compartidos entre los
        perfiles de demostración del mismo dispositivo.
      </p>
    </main>
  );
}
async function readImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Selecciona solamente archivos de imagen.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Cada foto debe pesar menos de 10 MB.");
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1000 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("No se pudo procesar la foto."));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const result = canvas.toDataURL("image/jpeg", 0.75);
      URL.revokeObjectURL(url);
      resolve(result);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo abrir esta imagen. Prueba con una foto JPG, PNG o WebP."));
    };
    img.src = url;
  });
}
export function BusinessForm({ editId }: { editId?: string }) {
  const { businesses, user, ready, saveBusiness } = useCerca();
  const navigate = useNavigate();
  const existing = businesses.find(
    (b) => b.id === editId && b.owner && b.ownerId === user?.id,
  );
  const propietarioId = user?.id;
  const [photos, setPhotos] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const latInput = useRef<HTMLInputElement>(null);
  const lngInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (existing) setPhotos(existing.photos);
  }, [existing]);
  async function selectPhotos(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    const limitError = photoLimitError(photos.length, files.length);
    if (limitError) {
      setError(limitError);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const images = await Promise.all(files.map(readImage));
      setPhotos((p) => [...p, ...images]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos cargar las fotos.");
    } finally {
      setBusy(false);
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!photos.length) {
      setError("Añade al menos una fotografía de tu negocio.");
      return;
    }
    const d = new FormData(e.currentTarget);
    const category = String(d.get("category"));
    if (!categories.includes(category as Category)) return;
    const lat = Number(d.get("lat")),
      lng = Number(d.get("lng"));
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      Math.abs(lat) > 90 ||
      Math.abs(lng) > 180
    ) {
      setError("Introduce coordenadas válidas.");
      return;
    }
    const b: Business = {
      id: existing?.id ?? `negocio-${crypto.randomUUID()}`,
      ownerId: propietarioId ?? "",
      name: String(d.get("name")).trim(),
      description: String(d.get("description")).trim(),
      address: String(d.get("address")).trim(),
      phone: String(d.get("phone")).trim(),
      openingTime: String(d.get("openingTime")),
      closingTime: String(d.get("closingTime")),
      category: category as Category,
      photos,
      lat,
      lng,
      owner: true,
      manualStatus: existing?.manualStatus ?? "automatico",
    };
    try {
      saveBusiness(b);
      void navigate({ to: "/panel" });
    } catch {
      setError(
        "No hay espacio suficiente en este navegador. Quita una foto o usa imágenes más pequeñas y vuelve a guardar.",
      );
    }
  }
  function locateBusiness() {
    if (!navigator.geolocation) {
      setError("Tu navegador no admite geolocalización. Introduce las coordenadas manualmente.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        if (latInput.current) latInput.current.value = String(p.coords.latitude);
        if (lngInput.current) lngInput.current.value = String(p.coords.longitude);
        setError("");
      },
      () =>
        setError(
          "No pudimos acceder a tu ubicación. Puedes introducir las coordenadas manualmente.",
        ),
      { timeout: 10000 },
    );
  }
  if (!ready) return <main className="container-wide py-16">Cargando formulario…</main>;
  if (!user || user.kind !== "owner") return <OwnerGate />;
  if (editId && !existing)
    return (
      <main className="container-wide py-16">
        <h1 className="page-title">No encontramos este negocio en tu panel.</h1>
        <Button asChild className="mt-5">
          <Link to="/panel">Volver al panel</Link>
        </Button>
      </main>
    );
  return (
    <main className="container-wide">
      <div className="form-shell">
        <Button asChild variant="ghost" className="mb-6 px-0">
          <Link to="/panel">
            <ArrowLeft />
            Volver al panel
          </Link>
        </Button>
        <h1 className="page-title">
          {existing ? "Dale una nueva mirada a tu negocio" : "Cuéntanos sobre tu negocio"}
        </h1>
        <p className="text-sm text-muted-foreground mt-3 mb-7">
          {existing
            ? "Actualiza los datos y fotografías de tu establecimiento."
            : "Completa sus datos para que tu comunidad pueda encontrarlo."}
        </p>
        <form key={existing?.id ?? "new"} onSubmit={submit} className="space-y-7">
          <section>
            <h2 className="font-bold text-lg mb-5 flex gap-2 items-center">
              <Store size={19} />
              Información del establecimiento
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="field">
                Nombre del negocio
                <input
                  name="name"
                  defaultValue={existing?.name}
                  required
                  placeholder="Ej. Panadería del Barrio"
                  maxLength={80}
                />
              </label>
              <label className="field">
                Categoría
                <select name="category" defaultValue={existing?.category ?? ""} required>
                  <option value="" disabled>
                    Selecciona una categoría
                  </option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="field sm:col-span-2">
                Descripción
                <textarea
                  name="description"
                  defaultValue={existing?.description}
                  required
                  placeholder="¿Qué hace especial a tu negocio?"
                  maxLength={1000}
                />
              </label>
              <label className="field sm:col-span-2">
                Dirección
                <input
                  name="address"
                  defaultValue={existing?.address}
                  required
                  placeholder="Calle, número, barrio y ciudad"
                />
              </label>
              <label className="field">
                Teléfono de contacto
                <input
                  name="phone"
                  type="tel"
                  defaultValue={existing?.phone}
                  required
                  placeholder="0987 654 321"
                />
              </label>
              <label className="field">
                Hora de apertura
                <input
                  name="openingTime"
                  type="time"
                  defaultValue={existing?.openingTime ?? "08:00"}
                  required
                />
              </label>

              <label className="field">
                Hora de cierre
                <input
                  name="closingTime"
                  type="time"
                  defaultValue={existing?.closingTime ?? "20:00"}
                  required
                />
              </label>
            </div>
          </section>
          <section className="border-t border-border pt-7">
            <h2 className="font-bold text-lg mb-2 flex gap-2 items-center">
              <ImagePlus size={19} />
              Fotografías del negocio
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Selecciona hasta 5 fotos de la galería de tu teléfono o computadora. JPG, PNG o WebP ·
              Máximo 10 MB por foto.
            </p>
            <input
              ref={input}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              aria-label="Seleccionar fotos de la galería"
              onChange={(e) => {
                void selectPhotos(e);
              }}
              disabled={busy || photos.length >= MAX_PHOTOS}
            />
            <div className="gallery-upload">
              <Upload className="text-primary mx-auto mb-3" size={28} />
              <Button
                type="button"
                variant="outline"
                onClick={() => input.current?.click()}
                disabled={busy || photos.length >= MAX_PHOTOS}
              >
                <Plus />
                {busy ? "Preparando fotografías…" : "Seleccionar de la galería"}
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                {photos.length} de 5 fotografías seleccionadas
              </p>
            </div>
            {!!photos.length && (
              <div className="photo-preview mt-4">
                {photos.map((p, i) => (
                  <div className="relative" key={`${p.slice(0, 30)}-${i}`}>
                    <img src={p} alt={`Foto seleccionada ${i + 1}`} />
                    <Button
                      type="button"
                      size="icon"
                      variant="secondary"
                      className="absolute top-1 right-1 h-7 w-7"
                      aria-label={`Eliminar foto ${i + 1}`}
                      onClick={() => {
                        setPhotos(photos.filter((_, j) => j !== i));
                        setError("");
                      }}
                      disabled={busy}
                    >
                      <X />
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      {i === 0 ? "Foto principal" : `Foto ${i + 1}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
          <section className="border-t border-border pt-7">
            <div className="flex flex-wrap justify-between gap-3 items-center mb-5">
              <h2 className="font-bold text-lg">Ubicación geográfica</h2>
              <Button type="button" variant="outline" onClick={locateBusiness}>
                <LocateFixed />
                Usar ubicación actual
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="field">
                Latitud
                <input
                  ref={latInput}
                  type="number"
                  name="lat"
                  step="any"
                  min="-90"
                  max="90"
                  required
                  defaultValue={existing?.lat ?? defaultLocation.lat}
                />
              </label>
              <label className="field">
                Longitud
                <input
                  ref={lngInput}
                  type="number"
                  name="lng"
                  step="any"
                  min="-180"
                  max="180"
                  required
                  defaultValue={existing?.lng ?? defaultLocation.lng}
                />
              </label>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Coordenadas iniciales de demostración en Quito, Pichincha.
            </p>
          </section>
          <p className="demo-note">
            Usa información ficticia. Las fotos y los datos se conservarán únicamente en este
            navegador.
          </p>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button asChild variant="outline">
              <Link to="/panel">Cancelar</Link>
            </Button>
            <Button type="submit" disabled={busy}>
              <Save />
              {existing ? "Guardar cambios" : "Publicar en la demostración"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
