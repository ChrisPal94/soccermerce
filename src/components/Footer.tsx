export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-wood-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-lg uppercase text-cream">
            Soccermerce
          </span>
          <span className="slot-number text-[11px] uppercase tracking-wide text-brass">
            fútbol inglés · originales
          </span>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-cream-faint">
          Catálogo de demostración. Productos, precios y señales de autenticidad
          son sintéticos y se reemplazan con inventario real antes del
          lanzamiento.
        </p>
      </div>
    </footer>
  );
}
