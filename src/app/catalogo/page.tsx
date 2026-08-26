import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JerseyCard } from "@/components/JerseyCard";
import { jerseys } from "@/lib/catalog";

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ edicion?: string }>;
}) {
  const { edicion } = await searchParams;
  const filtered = edicion
    ? jerseys.filter((j) => j.edition === edicion)
    : jerseys;

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h1 className="font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl">
              {edicion === "retro" ? "De otra época" : "La barra completa"}
            </h1>
            <p className="mt-3 max-w-md text-cream-soft">
              {edicion === "retro"
                ? "Camisetas retro y ediciones limitadas, con foil. Las que tienen historia."
                : "Todas las camisetas del fútbol inglés. Encontrá tu club."}
            </p>
            <p className="mt-2 slot-number text-xs uppercase tracking-wide text-cream-faint">
              {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          {filtered.length === 0 ? (
            <p className="text-cream-soft">No hay piezas en esta categoría.</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((j) => (
                <JerseyCard key={j.id} jersey={j} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
