import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { jerseys } from "@/lib/catalog";

// Static demo cart — no state persistence in this iteration.
const demoCart = [
  { jerseyId: "ars-2025", size: "L", qty: 1 },
  { jerseyId: "liv-2025", size: "M", qty: 1 },
];

export default function CarritoPage() {
  const items = demoCart
    .map((item) => {
      const jersey = jerseys.find((j) => j.id === item.jerseyId);
      return jersey ? { ...item, jersey } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = items.reduce((sum, i) => sum + i.jersey.price * i.qty, 0);

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h1 className="font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl">
              Tu ronda
            </h1>
            <p className="mt-2 slot-number text-xs uppercase tracking-wide text-cream-faint">
              {items.length} {items.length === 1 ? "pieza" : "piezas"} en la
              mesa
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-start gap-4">
              <p className="text-cream-soft">Tu carrito está vacío.</p>
              <Link
                href="/catalogo"
                className="rounded-sm bg-cream px-5 py-3 text-sm font-semibold text-wood hover:bg-brass-bright"
              >
                Ir a la barra
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
              {/* Line items */}
              <ul className="flex flex-col divide-y divide-line border-y border-line">
                {items.map(({ jersey, size, qty }) => {
                  return (
                    <li
                      key={jersey.id}
                      className="flex items-center gap-4 py-4"
                    >
                      <div className="h-16 w-14 shrink-0 overflow-hidden rounded-sm border border-line bg-card">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={jersey.image}
                          alt={jersey.club.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-display text-lg uppercase leading-tight text-cream">
                          {jersey.club.name}
                        </p>
                        <p className="text-sm text-cream-soft">
                          {jersey.name} · {jersey.season} · Talle {size}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="tabular text-sm font-semibold text-cream">
                          ${jersey.price}
                        </p>
                        <p className="slot-number text-[10px] uppercase tracking-wide text-cream-faint">
                          cant. {qty}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Summary */}
              <aside className="h-fit rounded-sm border border-line bg-card p-5">
                <h2 className="font-display text-xl uppercase text-cream">
                  La cuenta
                </h2>
                <dl className="mt-4 flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-cream-soft">Subtotal</dt>
                    <dd className="tabular font-medium text-cream">
                      ${subtotal}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-cream-soft">Envío</dt>
                    <dd className="tabular font-medium text-cream">—</dd>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-line pt-3 text-base">
                    <dt className="font-semibold text-cream">Total</dt>
                    <dd className="tabular font-semibold text-cream">
                      ${subtotal}
                    </dd>
                  </div>
                </dl>
                <Link
                  href="/checkout"
                  className="mt-5 block rounded-sm bg-cream px-5 py-3 text-center text-sm font-semibold text-wood hover:bg-brass-bright"
                >
                  Ir al checkout
                </Link>
                <p className="mt-3 slot-number text-[10px] uppercase tracking-wide text-cream-faint">
                  Demo · sin pagos reales
                </p>
              </aside>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
