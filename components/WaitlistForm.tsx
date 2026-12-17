"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { buttonClass } from "./Button";
import { Checkbox, Field, formCardClass, inputClass } from "./Field";
import { config } from "@/lib/config";
import { crearDocumento } from "@/lib/firebase";
import { getUtm } from "@/lib/utm";
import { track } from "@/lib/analytics";
import { barrios } from "@/content/zonas";

type Errors = Partial<Record<"contacto" | "barrio" | "consentimiento" | "envio", string>>;

const esEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const esWhatsapp = (v: string) => /^\+?[\d\s-]{8,20}$/.test(v);

export function WaitlistForm() {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [barrioOk, setBarrioOk] = useState("");
  const [otro, setOtro] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const contacto = String(fd.get("contacto") ?? "").trim();
    const barrioSel = String(fd.get("barrio") ?? "");
    const barrio = barrioSel === "otro" ? String(fd.get("barrio_otro") ?? "").trim() : barrioSel;
    const consentimiento = fd.get("consentimiento") === "on";

    const errs: Errors = {};
    if (!esEmail(contacto) && !esWhatsapp(contacto))
      errs.contacto = "Poné un email o un WhatsApp válido.";
    if (!barrio)
      errs.barrio = barrios.length ? "Elegí tu barrio." : "Escribí tu barrio o localidad.";
    if (!consentimiento) errs.consentimiento = "Necesitamos tu permiso para avisarte.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setEstado("enviando");
    try {
      const tipo_contacto = esEmail(contacto) ? "email" : "whatsapp";
      await crearDocumento("lista_espera", {
        contacto,
        tipo_contacto,
        barrio: barrio.slice(0, 60),
        consentimiento: true,
        version_privacidad: config.versionPrivacidad,
        utm: getUtm(),
      });
      track("lista_espera_alta", { barrio, tipo_contacto });
      setBarrioOk(barrios.find((b) => b.slug === barrio)?.nombre ?? barrio);
      setEstado("ok");
    } catch {
      setErrors({ envio: "No pudimos guardar tus datos. Probá de nuevo en un rato." });
      setEstado("idle");
    }
  }

  if (estado === "ok") {
    return (
      <p
        role="status"
        className="rounded-2xl border border-line bg-paper p-6 font-display text-2xl"
      >
        Listo. Te avisamos cuando puedas descargar Unbarber{barrioOk ? ` en ${barrioOk}` : ""}.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={formCardClass}>
      <Field
        id="contacto"
        name="contacto"
        label="Email o WhatsApp"
        autoComplete="email"
        error={errors.contacto}
      />
      {barrios.length === 0 ? (
        <Field
          id="barrio"
          name="barrio"
          label="Barrio o localidad"
          autoComplete="address-level2"
          error={errors.barrio}
        />
      ) : (
        <div>
          <label htmlFor="barrio" className="mb-1.5 block text-sm font-bold">
            Barrio
          </label>
          <select
            id="barrio"
            name="barrio"
            className={inputClass}
            defaultValue=""
            onChange={(e) => setOtro(e.target.value === "otro")}
          >
            <option value="" disabled>
              Elegí tu barrio
            </option>
            {barrios.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.nombre}
              </option>
            ))}
            <option value="otro">Otro</option>
          </select>
          <div hidden={!otro} className="mt-2">
            <label htmlFor="barrio_otro" className="sr-only">
              ¿Qué barrio?
            </label>
            <input
              id="barrio_otro"
              name="barrio_otro"
              placeholder="¿Qué barrio?"
              maxLength={60}
              className={inputClass}
            />
          </div>
          {errors.barrio && <p className="mt-1 text-sm font-bold text-red">{errors.barrio}</p>}
        </div>
      )}
      <Checkbox id="consentimiento" name="consentimiento" error={errors.consentimiento}>
        Acepto que Unbarber use estos datos para avisarme cuando pueda descargar la app. Ver la{" "}
        <Link href="/privacidad" className="underline">
          Política de Privacidad
        </Link>
        .
      </Checkbox>
      {errors.envio && <p className="text-sm font-bold text-red">{errors.envio}</p>}
      <button
        type="submit"
        disabled={estado === "enviando"}
        className={`${buttonClass("solid")} justify-self-start px-8`}
      >
        {estado === "enviando" ? "Guardando" : "Avisame"}
      </button>
    </form>
  );
}
