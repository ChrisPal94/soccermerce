import Link from "next/link";
import type { Jersey } from "@/lib/types";

export function JerseyCard({ jersey }: { jersey: Jersey }) {
  const { club, slot, name, season, edition, foil, price } = jersey;

  return (
    <Link
      href={`/producto/${jersey.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-card transition-colors hover:border-brass"
    >
      {/* Slot header — the fixture list index */}
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="slot-number text-xs text-cream-faint">
          Nº {String(slot).padStart(3, "0")}
        </span>
        <span
          className={`slot-number text-[10px] uppercase tracking-wide ${
            foil ? "text-brass" : "text-cream-faint"
          }`}
        >
          {edition}
        </span>
      </div>

      {/* Product photo — real supplier image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={jersey.image}
          alt={`${club.name} ${name}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {foil && (
          <span className="absolute right-2 top-2 rounded-sm bg-wood/80 px-2 py-1 slot-number text-[10px] uppercase tracking-wide text-brass">
            edición limitada
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-1 px-3 py-3">
        <h3 className="font-display text-lg uppercase leading-tight text-cream">
          {club.name}
        </h3>
        <p className="text-sm text-cream-soft">
          {name} · {season}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="tabular text-sm font-semibold text-cream">
            ${price}
          </span>
          <span className="slot-number text-[10px] uppercase tracking-wide text-brass">
            {foil ? "edición limitada" : "en la barra"}
          </span>
        </div>
      </div>
    </Link>
  );
}
