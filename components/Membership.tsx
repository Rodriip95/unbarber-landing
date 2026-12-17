"use client";

// Textos de la membresía de barberos, armados con los valores de Remote Config.
// Modelo vigente (Rodri, 17 dic 2026): pago único de USD 5. Más adelante, una membresía
// mensual opcional con funciones extra (todavía sin definir: no se promete precio ni fecha).
// Requisito legal: el precio normal siempre se muestra, también si hay promoción.
import { formatFecha, formatUsd, useMembership, type Membership } from "@/lib/membership";

function promoTexto(m: Membership) {
  const hasta = m.promoUntil ? ` hasta el ${formatFecha(m.promoUntil)}` : "";
  if (m.promoPercent >= 100) return `hoy 100 % bonificada por lanzamiento${hasta}`;
  if (m.promoPercent > 0) {
    const final = Math.round(m.priceUsd * (1 - m.promoPercent / 100) * 100) / 100;
    return `hoy con ${m.promoPercent} % de descuento${hasta}: pagás ${formatUsd(final)}`;
  }
  return "";
}

/** Línea corta que va debajo del botón de alta de barberos. */
export function MembershipNote({ className = "" }: { className?: string }) {
  const m = useMembership();
  const promo = promoTexto(m);
  return (
    <p className={`text-sm ${className}`}>
      Membresía de {formatUsd(m.priceUsd)}, en un solo pago
      {promo && ` (${promo})`}. Sin abono mensual.{" "}
      <a href="#faq-precio" className="font-bold underline underline-offset-2">
        Ver detalle
      </a>
    </p>
  );
}

/** Respuesta completa de "¿Cuánto cuesta?" para barberos. */
export function MembershipAnswer() {
  const m = useMembership();
  const promo = promoTexto(m);
  return (
    <div className="space-y-3">
      <p>
        Para aparecer en las búsquedas y recibir pedidos de clientes pagás una{" "}
        <strong className="text-ink">membresía de {formatUsd(m.priceUsd)}, en un solo pago</strong>.
        No es un abono mensual y no cobramos comisión por corte: lo que te pagan tus clientes es
        tuyo.
      </p>
      {promo && <p className="text-ink">Promoción de lanzamiento: {promo}.</p>}
      <p>
        Más adelante vamos a sumar una membresía mensual opcional con funciones extra. La de pago
        único alcanza para usar todo lo que ves en esta página.
      </p>
    </div>
  );
}
