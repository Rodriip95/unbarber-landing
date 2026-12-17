// Pantallas de ejemplo de la app mobile (versión 1.0.13), dibujadas con HTML y los colores
// de la app (lib/theme/app_colors.dart y mode_style.dart del repo unbarber-mobile):
// - Cliente: crema y papel, acento musgo. - Barbero: pino, itálicas en durazno, acción en terracota.
// Los nombres, precios y distancias son de muestra. Son decorativas: cada <Phone> lleva su aria-label.

import type { CSSProperties, ReactNode } from "react";

/* ---------- Piezas chicas ---------- */

function Avatar({
  name,
  tone = "sage",
  size = 30,
}: {
  name: string;
  tone?: "sage" | "terra" | "pine" | "peach";
  size?: number;
}) {
  const tones = {
    sage: "bg-sage text-ink",
    terra: "bg-red text-white",
    pine: "bg-pine2 text-peach",
    peach: "bg-peach text-ink",
  };
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold ${tones[tone]}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}

function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  return (
    <span className={`tracking-[1px] text-red ${className}`}>
      {"★".repeat(n)}
      <span className="text-line">{"★".repeat(5 - n)}</span>
    </span>
  );
}

function ScreenTitle({
  children,
  accent,
  dark = false,
}: {
  children: ReactNode;
  accent: string;
  dark?: boolean;
}) {
  return (
    <p className="font-display text-[22px] leading-none">
      {children} <em className={dark ? "text-peach" : "text-moss"}>{accent}</em>
    </p>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`text-[8.5px] font-bold uppercase tracking-[0.14em] ${dark ? "text-peach" : "text-moss"}`}
    >
      {children}
    </p>
  );
}

function TabBar({ active, dark = false }: { active: number; dark?: boolean }) {
  const items = dark
    ? ["Inicio", "Agenda", "Clientes", "Mensajes", "Perfil"]
    : ["Inicio", "Buscar", "Turnos", "Mensajes", "Perfil"];
  return (
    <div
      className={`absolute inset-x-0 bottom-0 flex justify-around border-t px-2 pt-2 pb-4 text-[8px] font-bold ${dark ? "border-line-dark bg-ink" : "border-line bg-app-paper"}`}
    >
      {items.map((t, i) => (
        <span
          key={t}
          className={`flex flex-col items-center gap-1 ${i === active ? (dark ? "text-peach" : "text-ink") : "opacity-45"}`}
        >
          <span
            className={`h-[5px] w-[5px] rounded-full ${i === active ? (dark ? "bg-peach" : "bg-moss") : "bg-current"}`}
          />
          {t}
        </span>
      ))}
    </div>
  );
}

/* ---------- Cliente: Libres cerca tuyo ---------- */

const libres = [
  { name: "Martín Ruiz", sub: "Barbería SM · Caballito · 600 m", until: "19:00", sel: true },
  { name: "Nico Paz", sub: "Local propio · Almagro · 1,4 km", until: "20:30", sel: true },
  { name: "Leo Díaz", sub: "En su casa · Boedo · 2,1 km", until: "18:00", sel: false },
];

export function CercaScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <ScreenTitle accent="cerca tuyo">Libres</ScreenTitle>
      <p className="mt-1 text-[9px] text-gray-text">
        Cerca de Caballito · el primero que acepta te atiende
      </p>
      <div className="mt-3 flex gap-1.5">
        {["1 km", "3 km", "5 km", "8 km"].map((k) => (
          <span
            key={k}
            className={`rounded-full border px-2.5 py-1 text-[9px] font-bold ${k === "3 km" ? "border-moss bg-moss text-white" : "border-line bg-app-paper"}`}
          >
            {k}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {libres.map((b) => (
          <div
            key={b.name}
            className={`rounded-xl border bg-app-paper p-2.5 ${b.sel ? "border-moss" : "border-line"}`}
          >
            <div className="flex items-center gap-2">
              <Avatar name={b.name} />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold leading-tight">{b.name}</p>
                <p className="truncate text-[8.5px] text-gray-text">{b.sub}</p>
              </div>
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border text-[9px] ${b.sel ? "border-moss bg-moss text-white" : "border-line"}`}
              >
                {b.sel ? "✓" : ""}
              </span>
            </div>
            <p className="mt-1.5 flex items-center gap-1 text-[8.5px] font-bold text-ok">
              <span className="h-1.5 w-1.5 rounded-full bg-ok" /> Disponible hasta las {b.until}
            </p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-[54px] rounded-full bg-moss py-2.5 text-center text-[11px] font-bold text-white">
        Pedir corte a 2 barberos
      </div>
      <TabBar active={0} />
    </div>
  );
}

/* ---------- Cliente: mapa minimalista ---------- */

const pins: { x: number; y: number; d: number; on?: boolean }[] = [
  { x: 30, y: 30, d: 0.2 },
  { x: 68, y: 24, d: 0.45 },
  { x: 58, y: 48, d: 0.7, on: true },
  { x: 22, y: 58, d: 0.95 },
  { x: 78, y: 62, d: 1.2 },
];

export function MapaScreen() {
  return (
    <div className="relative h-full overflow-hidden bg-[#eef0ea]">
      {/* Calles: estilo minimalista (CARTO Positron teñido con los colores de Unbarber) */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 200"
        preserveAspectRatio="none"
      >
        <rect x="58" y="120" width="30" height="26" rx="2" fill="#d9e2d4" />
        <rect x="6" y="18" width="18" height="14" rx="2" fill="#d9e2d4" />
        <g stroke="#ffffff" strokeLinecap="round">
          {[20, 48, 76, 104, 132, 160, 188].map((y) => (
            <line key={y} x1="-5" y1={y} x2="105" y2={y - 6} strokeWidth="2.2" />
          ))}
          {[14, 38, 62, 86].map((x) => (
            <line key={x} x1={x} y1="-5" x2={x + 4} y2="205" strokeWidth="2.2" />
          ))}
        </g>
        <line
          x1="-5"
          y1="95"
          x2="105"
          y2="70"
          stroke="#f6e2db"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
      <p className="absolute left-[8%] top-[45%] rotate-[-13deg] text-[7px] font-bold tracking-[0.2em] text-gray-text/70">
        AV. RIVADAVIA
      </p>
      <div className="absolute left-4 right-4 top-2 flex items-center justify-between rounded-full border border-line bg-app-paper/95 px-3 py-1.5 text-[9px] font-bold">
        <span>Cortarme ahora · 3 km</span>
        <span className="text-moss">Lista</span>
      </div>
      {pins.map((p) => (
        <span
          key={`${p.x}-${p.y}`}
          className="anim-pin absolute flex flex-col items-center"
          style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${p.d}s` } as CSSProperties}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[8px] font-bold shadow ${p.on ? "bg-red text-white" : "bg-ink text-peach"}`}
          >
            ✂
          </span>
          <span className={`-mt-[3px] h-2 w-2 rotate-45 ${p.on ? "bg-red" : "bg-ink"}`} />
        </span>
      ))}
      <span className="absolute left-[45%] top-[66%] h-3 w-3 -translate-x-1/2">
        <span className="anim-ring absolute inset-0 rounded-full bg-moss" />
        <span className="absolute inset-0 rounded-full border-2 border-white bg-moss" />
      </span>
      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-line bg-app-paper p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <Avatar name="Nico Paz" tone="peach" />
          <div className="flex-1">
            <p className="text-[11px] font-bold">Nico Paz</p>
            <p className="text-[8.5px] text-gray-text">Local propio · 1,4 km · ★ 4,9</p>
          </div>
          <span className="rounded-full bg-moss px-3 py-1.5 text-[9px] font-bold text-white">
            Elegir
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cliente: Sacar turno ---------- */

const dias = [
  ["HOY", "17"],
  ["VIE", "18"],
  ["SÁB", "19"],
  ["DOM", "20"],
  ["LUN", "21"],
];
const horarios = [
  { h: "10:30", n: 2, who: ["Martín Ruiz", "Leo Díaz"] },
  { h: "11:00", n: 4, who: ["Nico Paz", "Martín Ruiz", "Ana Gil", "Leo Díaz"] },
  { h: "15:00", n: 3, who: ["Ana Gil", "Nico Paz", "Tomi Sosa"] },
  { h: "16:30", n: 6, who: ["Tomi Sosa", "Martín Ruiz", "Ana Gil", "Nico Paz", "Leo Díaz"] },
  { h: "18:00", n: 1, who: ["Ana Gil"] },
];

export function TurnoScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <ScreenTitle accent="turno">Sacá</ScreenTitle>
      <p className="mt-1 text-[9px] text-gray-text">Elegí el día y mirá quién tiene lugar</p>
      <div className="mt-3 flex gap-1.5">
        {dias.map(([d, n]) => (
          <span
            key={n}
            className={`flex w-[38px] flex-col items-center rounded-xl border py-1.5 ${n === "19" ? "border-ink bg-ink text-app-paper" : "border-line bg-app-paper"}`}
          >
            <span className="text-[7px] font-bold tracking-wider opacity-70">{d}</span>
            <span className="font-display text-[15px] leading-tight">{n}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 text-[8.5px] font-bold uppercase tracking-[0.12em] text-moss">
        Sábado 19 · Corte
      </p>
      <div className="mt-1.5 divide-y divide-line rounded-xl border border-line bg-app-paper">
        {horarios.map((r) => (
          <div
            key={r.h}
            className={`flex items-center gap-2 px-3 py-2 ${r.h === "15:00" ? "bg-sage-soft" : ""}`}
          >
            <span className="w-10 font-display text-[16px]">{r.h}</span>
            <span className="flex-1 text-[8.5px] text-gray-text">
              {r.n} {r.n === 1 ? "barbero libre" : "barberos libres"}
            </span>
            <span className="flex -space-x-1.5">
              {r.who.slice(0, 3).map((w, i) => (
                <span key={w} className="rounded-full ring-2 ring-app-paper">
                  <Avatar name={w} size={18} tone={(["sage", "peach", "pine"] as const)[i % 3]} />
                </span>
              ))}
              {r.n > 3 && (
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-ink text-[7px] font-bold text-app-paper ring-2 ring-app-paper">
                  +{r.n - 3}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      <TabBar active={2} />
    </div>
  );
}

/* ---------- Cliente: corte aceptado (inicio) ---------- */

export function AceptadoScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <p className="text-[9px] text-gray-text">Hola, Lucía</p>
      <ScreenTitle accent="o con turno?">¿Ahora</ScreenTitle>
      <div className="mt-3 rounded-2xl border border-moss bg-app-paper p-3">
        <Eyebrow>Corte confirmado</Eyebrow>
        <div className="mt-2 flex items-center gap-2">
          <Avatar name="Martín Ruiz" size={34} />
          <div className="flex-1">
            <p className="font-display text-[15px] leading-tight">Martín te espera</p>
            <p className="text-[8.5px] text-gray-text">en la próxima hora · Barbería SM · 600 m</p>
          </div>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage-soft text-[11px]">
            💬
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center text-[9px] font-bold">
          <span className="rounded-full border border-line py-1.5">Cómo llegar</span>
          <span className="rounded-full bg-moss py-1.5 text-white">Ver perfil</span>
        </div>
      </div>
      <p className="mt-4 text-[8.5px] font-bold uppercase tracking-[0.12em] text-moss">
        Cerca tuyo
      </p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {["Ana Gil", "Nico Paz", "Tomi Sosa"].map((n, i) => (
          <div
            key={n}
            className={`flex aspect-[3/4] flex-col justify-end rounded-xl p-1.5 text-[8px] font-bold ${["bg-sage", "bg-peach", "bg-pine2 text-app-paper"][i]}`}
          >
            {n.split(" ")[0]}
            <span className="font-normal opacity-75">{["900 m", "1,4 km", "2 km"][i]}</span>
          </div>
        ))}
      </div>
      <TabBar active={0} />
    </div>
  );
}

/** Notificación que entra por arriba de la pantalla. */
export function Notif({ title, text, delay = 0 }: { title: string; text: string; delay?: number }) {
  return (
    <div
      className="anim-notif absolute inset-x-2 top-8 z-10 flex items-start gap-2 rounded-2xl bg-white/95 p-2.5 text-ink shadow-xl"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-ink">
        <span className="h-3.5 w-1.5 rounded-full bg-[repeating-linear-gradient(-38deg,#c4523a_0_2px,#fdf8ee_2px_3.5px,#425e78_3.5px_5px,#fdf8ee_5px_6.5px)]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[9.5px] font-bold leading-tight">{title}</span>
        <span className="block text-[8.5px] leading-tight text-gray-text">{text}</span>
      </span>
    </div>
  );
}

/* ---------- Chat ---------- */

export function ChatScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-line bg-app-paper px-3 py-2">
        <span className="text-[13px]">‹</span>
        <Avatar name="Martín Ruiz" size={26} />
        <div className="flex-1">
          <p className="text-[11px] font-bold leading-tight">Martín Ruiz</p>
          <p className="text-[8px] text-moss">Ver perfil</p>
        </div>
      </div>
      <div className="border-b border-line bg-sage-soft px-3 py-2">
        <Eyebrow>Turno</Eyebrow>
        <p className="font-display text-[14px]">Sáb 20/12 a las 15:00</p>
        <div className="mt-1.5 flex gap-1.5 text-[8.5px] font-bold">
          <span className="rounded-full bg-moss px-2.5 py-1 text-white">Agregar al calendario</span>
          <span className="rounded-full border border-line bg-app-paper px-2.5 py-1">
            Cancelar turno
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-1.5 px-3 pb-3 text-[9.5px]">
        <p
          className="anim-msg self-center rounded-full bg-app-paper px-2.5 py-1 text-[8px] text-gray-text"
          style={{ animationDelay: "0.2s" }}
        >
          Le pediste un turno · 14:02
        </p>
        <p
          className="anim-msg self-center rounded-full bg-app-paper px-2.5 py-1 text-[8px] text-gray-text"
          style={{ animationDelay: "0.6s" }}
        >
          Martín confirmó tu turno · 14:05
        </p>
        <p
          className="anim-msg max-w-[78%] self-start rounded-2xl rounded-bl-sm border border-line bg-app-paper px-2.5 py-1.5"
          style={{ animationDelay: "1s" }}
        >
          Hola Lucía, te espero el sábado. ¿Corte con tijera como la última vez?
        </p>
        <p
          className="anim-msg max-w-[78%] self-end rounded-2xl rounded-br-sm bg-moss px-2.5 py-1.5 text-white"
          style={{ animationDelay: "1.6s" }}
        >
          Sí, igual. Llego puntual
        </p>
        <p
          className="anim-typing anim-msg flex gap-1 self-start rounded-2xl border border-line bg-app-paper px-3 py-2"
          style={{ animationDelay: "2.2s" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gray-text" />
          <span className="h-1.5 w-1.5 rounded-full bg-gray-text" />
          <span className="h-1.5 w-1.5 rounded-full bg-gray-text" />
        </p>
      </div>
      <div className="mx-3 mb-4 flex items-center justify-between rounded-full border border-line bg-app-paper px-3 py-2 text-[9px] text-gray-text">
        Escribile a Martín
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-moss text-[9px] text-white">
          ↑
        </span>
      </div>
    </div>
  );
}

/* ---------- Reputación ---------- */

const barras = [
  [5, 144],
  [4, 31],
  [3, 6],
  [2, 1],
  [1, 0],
] as const;

export function ReputacionScreen() {
  const max = 144;
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <Eyebrow>Reputación de Martín</Eyebrow>
      <div className="mt-2 flex items-end gap-3">
        <span className="font-display text-[44px] leading-none">4,8</span>
        <span className="pb-1">
          <Stars n={5} className="text-[12px]" />
          <span className="block text-[8.5px] text-gray-text">182 calificaciones</span>
        </span>
      </div>
      <div className="mt-3 space-y-1">
        {barras.map(([s, n]) => (
          <div key={s} className="flex items-center gap-2 text-[8.5px]">
            <span className="w-6 font-bold">{s} ★</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-sage-soft">
              <span
                className="block h-full rounded-full bg-moss"
                style={{ width: `${(n / max) * 100}%` }}
              />
            </span>
            <span className="w-6 text-right text-gray-text">{n}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ["Servicio", "4,9"],
          ["Ambiente", "4,7"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-line bg-app-paper p-2">
            <p className="text-[8px] font-bold uppercase tracking-wider text-gray-text">{k}</p>
            <p className="font-display text-[18px]">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[8.5px] font-bold uppercase tracking-[0.12em] text-moss">
        Lo más mencionado
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5 text-[8.5px] font-bold">
        {["Excelente corte · 96", "Puntual · 71", "Muy amable · 58", "Buena charla · 33"].map(
          (t) => (
            <span key={t} className="rounded-full border border-line bg-app-paper px-2 py-1">
              {t}
            </span>
          ),
        )}
      </div>
      <div className="mt-3 rounded-xl border border-line bg-app-paper p-2.5 text-[9px]">
        <p className="flex items-center justify-between font-bold">
          Sofía <Stars n={5} className="text-[9px]" />
        </p>
        <p className="mt-0.5 text-gray-text">Excelente corte · Puntual</p>
      </div>
    </div>
  );
}

/* ---------- Barbero: Pendientes (inicio en pino) ---------- */

export function PendientesScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <p className="text-[9px] opacity-75">Sábado 19</p>
      <ScreenTitle accent="Martín" dark>
        Hola,
      </ScreenTitle>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-pine2 p-3">
        <div>
          <p className="text-[11px] font-bold">Estoy libre ahora</p>
          <p className="text-[8.5px] opacity-75">Visible hasta las 19:00 · Caballito</p>
        </div>
        <span className="flex h-5 w-9 items-center justify-end rounded-full bg-red p-0.5">
          <span className="h-4 w-4 rounded-full bg-white" />
        </span>
      </div>
      <p className="mt-4 flex items-center justify-between">
        <Eyebrow dark>Solicitudes · 2</Eyebrow>
        <span className="text-[8px] opacity-60">deslizá →</span>
      </p>
      <div className="-mr-4 mt-2 flex gap-2 overflow-hidden">
        {[
          { n: "Lucía Pérez", t: "Te pidió corte ahora", d: "a 1,2 km · ★ 4,7 · 15" },
          { n: "Juan Vega", t: "Turno · Lun 21 a las 11:00", d: "Corte y barba · ★ 5,0 · 4" },
        ].map((s) => (
          <div key={s.n} className="w-[82%] shrink-0 rounded-2xl bg-app-paper p-3 text-ink">
            <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-red">{s.t}</p>
            <div className="mt-2 flex items-center gap-2">
              <Avatar name={s.n} size={28} tone="peach" />
              <div>
                <p className="text-[11px] font-bold">{s.n}</p>
                <p className="text-[8.5px] text-gray-text">{s.d}</p>
              </div>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-center text-[9px] font-bold">
              <span className="rounded-full border border-line py-1.5">No puedo</span>
              <span className="rounded-full bg-red py-1.5 text-white">Aceptar</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Eyebrow dark>Próximos turnos</Eyebrow>
      </div>
      <div className="mt-2 space-y-1.5 text-[9.5px]">
        {[
          ["15:00", "Diego · Corte"],
          ["16:30", "Sofía · Corte y barba"],
        ].map(([h, t]) => (
          <div key={h} className="flex items-center gap-3 rounded-xl bg-pine2 px-3 py-2">
            <span className="font-display text-[14px] text-peach">{h}</span>
            {t}
          </div>
        ))}
      </div>
      <TabBar active={0} dark />
    </div>
  );
}

/* ---------- Barbero: Agenda ---------- */

const agenda: {
  h: string;
  t: string;
  s: string;
  kind: "app" | "ahora" | "mano" | "bloqueo" | "libre";
}[] = [
  { h: "10:00", t: "Lucía Pérez", s: "Corte · por la app", kind: "app" },
  { h: "11:00", t: "Juan Vega", s: "Corte · Ahora", kind: "ahora" },
  { h: "12:30", t: "Almuerzo", s: "Liberar", kind: "bloqueo" },
  { h: "14:00", t: "Libre", s: "14:00 a 15:00", kind: "libre" },
  { h: "15:00", t: "Diego Sosa", s: "Corte · cargado a mano", kind: "mano" },
  { h: "16:30", t: "Sofía Ríos", s: "Corte y barba · por la app", kind: "app" },
];

const kinds = {
  app: "bg-blue text-white",
  ahora: "bg-red text-white",
  mano: "bg-app-paper text-ink border border-line",
  bloqueo: "bg-pine2 text-app-paper/80",
  libre: "border border-dashed border-line-dark text-app-paper/70",
};

export function AgendaScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <div className="flex items-center justify-between">
        <ScreenTitle accent="agenda" dark>
          Tu
        </ScreenTitle>
        <span className="rounded-full bg-red px-2.5 py-1 text-[9px] font-bold text-white">
          + Turno
        </span>
      </div>
      <div className="mt-3 flex gap-1.5">
        {dias.map(([d, n], i) => (
          <span
            key={n}
            className={`flex w-[38px] flex-col items-center rounded-xl py-1.5 ${n === "19" ? "bg-app-paper text-ink" : "bg-pine2"}`}
          >
            <span className="text-[7px] font-bold tracking-wider opacity-70">{d}</span>
            <span className="font-display text-[15px] leading-tight">{n}</span>
            <span className={`mt-0.5 h-1 w-1 rounded-full ${i === 3 ? "" : "bg-red"}`} />
          </span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 rounded-xl bg-pine2 py-2 text-center">
        {[
          ["5", "turnos"],
          ["2", "hechos"],
          ["2 h", "libres"],
        ].map(([v, k]) => (
          <span key={k}>
            <span className="block font-display text-[17px] text-peach">{v}</span>
            <span className="text-[8px] opacity-75">{k}</span>
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        {agenda.map((a) => (
          <div key={a.h} className="flex items-stretch gap-2">
            <span className="w-8 pt-1.5 text-[8.5px] font-bold opacity-70">{a.h}</span>
            <div className={`flex-1 rounded-lg px-2.5 py-1.5 ${kinds[a.kind]}`}>
              <p className="text-[9.5px] font-bold leading-tight">{a.t}</p>
              <p className="text-[8px] opacity-80">{a.s}</p>
            </div>
          </div>
        ))}
      </div>
      <TabBar active={1} dark />
    </div>
  );
}

/* ---------- Barbero: Historial ---------- */

export function HistorialScreen() {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <ScreenTitle accent="historial" dark>
        Tu
      </ScreenTitle>
      <p className="mt-1 text-[9px] opacity-75">Últimos 30 días</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ["46", "cortes"],
          ["$ 598.000", "facturado"],
          ["61", "solicitudes"],
          ["3", "cancelados"],
        ].map(([v, k]) => (
          <div key={k} className="rounded-xl bg-pine2 p-2.5">
            <p className="font-display text-[18px] leading-tight text-peach">{v}</p>
            <p className="text-[8.5px] opacity-75">{k}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[8.5px] font-bold uppercase tracking-[0.12em] text-peach">Hoy</p>
      <div className="mt-1.5 divide-y divide-line-dark rounded-xl bg-pine2 text-[9.5px]">
        {[
          ["✂", "Corte a Lucía Pérez", "Corte · $ 13.000 · 10:40"],
          ["✓", "Aceptaste a Juan Vega", "Ahora · 10:55"],
          ["✕", "Diego canceló su turno", "Desde el chat · 9:12"],
        ].map(([i, t, s]) => (
          <div key={t} className="flex items-center gap-2.5 px-3 py-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] text-peach">
              {i}
            </span>
            <span>
              <span className="block font-bold">{t}</span>
              <span className="text-[8px] opacity-70">{s}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[8.5px] font-bold uppercase tracking-[0.12em] text-peach">Ayer</p>
      <div className="mt-1.5 rounded-xl bg-pine2 px-3 py-2 text-[9.5px]">
        <span className="font-bold">3 cortes</span> <span className="opacity-70">· $ 39.000</span>
      </div>
      <TabBar active={0} dark />
    </div>
  );
}
