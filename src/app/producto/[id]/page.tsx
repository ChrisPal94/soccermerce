import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowIcon } from "@/components/ArrowIcon";
import { editionLabel, getJersey } from "@/lib/catalog";

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jersey = getJersey(id);
  if (!jersey) notFound();

  const {
    club,
    slot,
    name,
    season,
    edition,
    foil,
    price,
    sizes,
    priceCny,
    weidianId,
    description,
  } = jersey;

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Link
            href="/catalogo"
            className="flex items-center gap-1 text-sm font-medium text-cream-soft hover:text-cream"
          >
            <ArrowIcon dir="left" /> Volver a la barra
          </Link>

          <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-start">
            {/* Product photo — real supplier image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={jersey.image}
                alt={`${club.name} ${name} — foto real del proveedor`}
                className="h-full w-full object-cover"
              />
              {foil && (
                <span className="absolute right-3 top-3 rounded-sm bg-wood/80 px-2 py-1 slot-number text-[10px] uppercase tracking-wide text-brass">
                  edición limitada
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col gap-5">
              <div>
                <span className="slot-number text-xs uppercase tracking-wide text-brass">
                  Nº {String(slot).padStart(3, "0")}
                </span>
                <h1 className="font-display text-4xl uppercase leading-tight tracking-tight text-cream sm:text-5xl">
                  {club.name}
                </h1>
                <p className="mt-1 text-lg text-cream-soft">
                  {name} · {editionLabel(edition)} · {season}
                </p>
              </div>

              <p className="text-cream-soft leading-relaxed">{description}</p>

              {/* Import transparency — real supplier data */}
              <div className="rounded-sm border border-line bg-card px-3 py-2">
                <p className="slot-number text-[11px] uppercase tracking-wide text-cream-faint">
                  importado bajo pedido
                </p>
                <p className="mt-1 text-sm text-cream">
                  Costo de importación ¥{priceCny} · SKU Weidian {weidianId}
                </p>
              </div>

              {/* Sizes */}
              <div>
                <p className="mb-2 text-sm font-semibold text-cream">Talle</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="rounded-sm border border-line-strong px-4 py-2 text-sm font-medium text-cream transition-colors hover:border-brass"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price + CTA — bajo pedido, cierre por WhatsApp */}
              <div className="mt-2 flex flex-col gap-3 border-t border-line pt-5">
                <p className="tabular text-3xl font-semibold text-cream">
                  ${price}
                </p>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hola, quiero pedir la ${club.name} ${name} (${season}). Talla: `,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm bg-cream px-6 py-3 text-center text-sm font-semibold text-wood transition-colors hover:bg-brass-bright"
                >
                  Pedir por WhatsApp
                </a>
                <p className="slot-number text-[11px] uppercase tracking-wide text-cream-faint">
                  Bajo pedido · seña del 50% · talla garantizada
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
