import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-wood/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl uppercase leading-none tracking-tight text-cream">
            Soccermerce
          </span>
          <span className="slot-number text-[11px] uppercase tracking-wide text-brass">
            el pub del barrio
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-cream-soft">
          <Link href="/catalogo" className="hover:text-cream">
            La barra
          </Link>
          <Link href="/catalogo?edicion=retro" className="hover:text-cream">
            Retro
          </Link>
          <Link
            href="/carrito"
            className="flex items-center gap-1.5 rounded-sm border border-line-strong px-3 py-1.5 hover:border-brass hover:text-cream"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="square"
              aria-hidden
            >
              <path d="M3 4h2l2.4 12.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 8H6" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            Carrito
          </Link>
        </nav>
      </div>
    </header>
  );
}
