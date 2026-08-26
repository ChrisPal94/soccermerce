import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JerseyCard } from "@/components/JerseyCard";
import { ArrowIcon } from "@/components/ArrowIcon";
import { jerseys } from "@/lib/catalog";

export default function Home() {
  const featured = jerseys.slice(0, 3);
  const retro = jerseys.filter((j) => j.edition === "retro");

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero — the pub's front bar */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center md:py-24">
            <div className="flex flex-col gap-5">
              <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-cream sm:text-6xl md:text-7xl">
                Tu club.
                <br />
                <span className="text-brass">Tu pub.</span>
              </h1>
              <p className="max-w-md text-lg leading-relaxed text-cream-soft">
                Camisetas del fútbol inglés, originales y verificadas. Las que
                se lucen en la grada y se celebran con una pinta después.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/catalogo"
                  className="rounded-sm bg-cream px-5 py-3 text-sm font-semibold text-wood transition-colors hover:bg-brass-bright"
                >
                  Ver la barra
                </Link>
                <Link
                  href="/catalogo?edicion=retro"
                  className="rounded-sm border border-line-strong px-5 py-3 text-sm font-semibold text-cream transition-colors hover:border-brass"
                >
                  Ediciones retro
                </Link>
              </div>
            </div>

            {/* Brass plaque — the pub sign */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-panel p-5">
              <div className="chalk-texture absolute inset-0" aria-hidden />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="slot-number text-xs uppercase tracking-wide text-brass">
                    establecido 2026
                  </span>
                  <span className="foil h-2 w-2 rounded-full" aria-hidden />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {featured.map((j) => (
                    <div
                      key={j.id}
                      className="aspect-square overflow-hidden rounded-full border border-line-strong bg-card"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={j.image}
                        alt={j.club.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="slot-number text-[10px] uppercase tracking-wide text-cream-faint">
                  la barra de tu club · desde siempre
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured — on the bar */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-display text-3xl uppercase tracking-tight text-cream">
              En la barra
            </h2>
            <Link
              href="/catalogo"
              className="flex items-center gap-1 text-sm font-medium text-cream-soft hover:text-cream"
            >
              Ver todo <ArrowIcon />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((j) => (
              <JerseyCard key={j.id} jersey={j} />
            ))}
          </div>
        </section>

        {/* Retro — the chalkboard */}
        {retro.length > 0 && (
          <section className="chalk-texture border-t border-line bg-chalk">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <div className="mb-6 flex items-baseline justify-between">
                <h2 className="font-display text-3xl uppercase tracking-tight text-cream">
                  De otra época
                </h2>
                <Link
                  href="/catalogo?edicion=retro"
                  className="flex items-center gap-1 text-sm font-medium text-cream-soft hover:text-cream"
                >
                  Ver retro <ArrowIcon />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {retro.map((j) => (
                  <JerseyCard key={j.id} jersey={j} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
