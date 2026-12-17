import type { ReactNode } from "react";

/**
 * Marco de teléfono para mostrar pantallas de ejemplo de la app mobile.
 * Las pantallas se dibujan con HTML (components/app/screens.tsx) con los colores de la app,
 * así se leen bien en cualquier tamaño y se pueden cambiar por capturas reales más adelante.
 */
export function Phone({
  children,
  label,
  dark = false,
  className = "",
  overlay,
}: {
  children: ReactNode;
  /** Descripción de la pantalla para lectores de pantalla. */
  label: string;
  /** Barra de estado clara (pantallas del modo barbero, en pino). */
  dark?: boolean;
  className?: string;
  /** Algo que se dibuja arriba de la pantalla (por ejemplo, una notificación). */
  overlay?: ReactNode;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative mx-auto h-fit w-[260px] shrink-0 rounded-[2.6rem] bg-[#0f1a16] p-[9px] shadow-[0_30px_60px_-25px_rgba(24,45,38,0.55)] md:w-[280px] ${className}`}
    >
      <div
        aria-hidden="true"
        className={`relative flex aspect-[9/19] flex-col overflow-hidden rounded-[2.1rem] text-left ${dark ? "bg-ink text-app-paper" : "bg-app-cream text-ink"}`}
      >
        <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[10px] font-bold">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-[18px] w-[70px] -translate-x-1/2 rounded-full bg-[#0f1a16]" />
          <span className="flex items-center gap-1">
            <span className="inline-block h-[7px] w-[11px] rounded-[2px] border border-current" />
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
        {overlay}
      </div>
    </figure>
  );
}

/** Fila de teléfonos: en escritorio van lado a lado; en el celu, en carrusel horizontal. */
export function PhoneRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`snap-row -mx-4 flex items-start gap-6 overflow-x-auto px-4 pb-4 md:mx-0 md:justify-center md:gap-8 md:overflow-visible md:px-0 ${className}`}
    >
      {children}
    </div>
  );
}
