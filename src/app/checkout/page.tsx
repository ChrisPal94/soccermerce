import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowIcon } from "@/components/ArrowIcon";

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h1 className="font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl">
              Cerrar la cuenta
            </h1>
            <p className="mt-2 slot-number text-xs uppercase tracking-wide text-cream-faint">
              checkout · demo
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            {/* Form */}
            <form className="flex flex-col gap-5">
              <fieldset className="flex flex-col gap-4">
                <legend className="font-display text-xl uppercase text-cream">
                  Contacto
                </legend>
                <label className="flex flex-col gap-1 text-sm">
                  <span className="font-medium text-cream">Email</span>
                  <input
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream placeholder:text-cream-faint focus:border-brass"
                  />
                </label>
              </fieldset>

              <fieldset className="flex flex-col gap-4">
                <legend className="font-display text-xl uppercase text-cream">
                  Envío
                </legend>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-cream">Nombre</span>
                    <input
                      type="text"
                      required
                      className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-cream">Apellido</span>
                    <input
                      type="text"
                      required
                      className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1 text-sm">
                  <span className="font-medium text-cream">Dirección</span>
                  <input
                    type="text"
                    required
                    className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                  />
                </label>
                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-cream">Ciudad</span>
                    <input
                      type="text"
                      required
                      className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-cream">
                      Código postal
                    </span>
                    <input
                      type="text"
                      required
                      className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-medium text-cream">País</span>
                    <input
                      type="text"
                      required
                      className="rounded-sm border border-line-strong bg-card px-3 py-2.5 text-cream focus:border-brass"
                    />
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                className="mt-2 rounded-sm bg-cream px-6 py-3 text-sm font-semibold text-wood transition-colors hover:bg-brass-bright"
              >
                Confirmar pedido
              </button>
              <p className="slot-number text-[11px] uppercase tracking-wide text-cream-faint">
                Demo — no se procesa ningún pago real.
              </p>
            </form>

            {/* Order summary */}
            <aside className="h-fit rounded-sm border border-line bg-card p-5">
              <h2 className="font-display text-xl uppercase text-cream">
                Tu pedido
              </h2>
              <p className="mt-3 text-sm text-cream-soft">
                Resumen de tu ronda (demo).
              </p>
              <Link
                href="/carrito"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cream-soft hover:text-cream"
              >
                <ArrowIcon dir="left" /> Volver al carrito
              </Link>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
