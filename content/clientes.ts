// Textos de / (docs/specs/02-contenido.md). Voseo, sin signos de exclamación.
// Actualizados el 17 dic 2026 a lo que hace la app mobile 1.0.13: solicitudes, push y chat
// dentro de la app (ya no WhatsApp), reputación de los dos lados y app para el teléfono.
import type { Faq } from "@/components/FAQ";
import type { Feature } from "@/components/FeatureList";
import { config } from "@/lib/config";

export const home = {
  hero: {
    title: "Tu próximo corte,",
    accent: "a la vuelta de la esquina.",
    subtitle:
      "Mirá qué barberos están libres cerca tuyo y cortate hoy, o sacá turno para otro día. Todo desde la app, sin llamadas ni mensajes sueltos.",
  },
  modos: {
    title: "Dos formas",
    accent: "de cortarte.",
    ahora: {
      tag: "Cortarme ahora",
      title: "Para hoy, con el que esté libre.",
      text: "Mirá en la lista o en el mapa quién está disponible cerca. Pedile corte a hasta 5 barberos a la vez: el primero que acepta te espera en la próxima hora.",
      items: [
        "Filtro de 1, 3, 5 u 8 km",
        "Te avisamos con una notificación cuando acepta",
        "Si nadie puede, te lo decimos al toque",
      ],
    },
    turno: {
      tag: "Sacar turno",
      title: "Para otro día, con el que vos elijas.",
      text: "Elegí el día y mirá cada horario con los barberos que tienen lugar. Reservás, el barbero confirma y el turno queda en Mis turnos.",
      items: [
        "Calendario de hoy a un mes",
        "Horarios en lista o en el mapa",
        "Agregalo al calendario de tu teléfono",
      ],
    },
  },
  mapa: {
    title: "Los barberos de tu barrio,",
    accent: "a pocas cuadras.",
    text: "Un mapa simple, sin ruido: solo las calles y los barberos libres. Tocás un pin y ves su perfil, sus trabajos y cuánto cobra.",
  },
  pasos: {
    title: "Así de",
    accent: "simple.",
    items: [
      {
        title: "Entrás con Google",
        text: "Sin contraseñas ni formularios largos. Elegís si buscás barbero o clientes.",
      },
      {
        title: "Elegís barbero",
        text: "Por cercanía, por sus fotos de trabajos o por su reputación.",
      },
      {
        title: "Te confirma",
        text: "Te llega una notificación cuando acepta tu corte o confirma tu turno.",
      },
      {
        title: "Te cortás y calificás",
        text: "Pagás el corte directo al barbero y después lo calificás.",
      },
    ],
  },
  chat: {
    title: "Todo se habla",
    accent: "en la app.",
    text: "Desde el primer mensaje hasta un día después del corte, hablan por el chat de Unbarber. El turno queda arriba de la conversación, con su día y hora.",
    items: [
      { title: "Sin pasar tu número", text: "No hace falta compartir tu WhatsApp con nadie." },
      {
        title: "Cancelar desde el chat",
        text: "Si te surge algo, cancelás con un toque y al barbero le llega el aviso.",
      },
      {
        title: "Al calendario",
        text: "Un botón y el turno queda en el calendario de tu teléfono.",
      },
    ] satisfies Feature[],
  },
  barberos: {
    title: "¿Cortás el pelo?",
    accent: "Que te encuentren cuando tenés lugar.",
    text: "Prendé «Estoy libre ahora» cuando te quede un hueco y recibí pedidos de vecinos que están cerca. Tu agenda, tus clientes y tu historial, en el mismo lugar.",
    items: [
      {
        title: "Pedidos al instante",
        text: "Una notificación por cada pedido. Aceptás o pasás desde Pendientes.",
      },
      {
        title: "Agenda",
        text: "Turnos de la app, de Cortarme ahora y los que cargás a mano, con bloqueos y huecos libres.",
      },
      {
        title: "Mis clientes",
        text: "Se arma sola con tus cortes: quién vino, cuántas veces y su reputación.",
      },
    ] satisfies Feature[],
  },
  confianza: {
    title: "Confianza",
    accent: "de los dos lados.",
    items: [
      {
        title: "Reputación real",
        text: "El cliente califica servicio y ambiente; el barbero califica al cliente. Se ve desde la primera calificación, con el detalle por estrellas y lo más mencionado.",
      },
      {
        title: "Perfiles completos",
        text: "Foto, local, servicios con precio y duración, horarios y hasta 6 fotos de trabajos. Un barbero aparece solo con el perfil completo.",
      },
      {
        title: "Reportar y bloquear",
        text: "Desde cualquier perfil. Nunca le decimos a nadie quién lo reportó, y un bloqueado deja de verte.",
      },
    ] satisfies Feature[],
    privacidad: "Tu dirección no se muestra nunca: el barbero ve a qué distancia estás, no dónde.",
  },
  sumate: {
    title: "Estamos probando la app",
    accent: `en ${config.zonaPiloto}.`,
    text: "Unbarber ya funciona en los barrios de CABA y en la provincia. Dejanos tu contacto y te avisamos cuando puedas descargarla en tu teléfono.",
  },
  faq: [
    {
      q: "¿Cuánto cuesta?",
      a: "Para vos, nada. El corte se lo pagás directo al barbero, como siempre. Unbarber no cobra el corte.",
    },
    {
      q: "¿Cómo hablo con el barbero?",
      a: "Por el chat de la app, desde que le pedís el corte o el turno hasta un día después. No hace falta pasar tu número.",
    },
    {
      q: "¿Puedo cancelar?",
      a: "Sí, desde el chat o desde Mis turnos, antes de la hora del turno. Al barbero le llega una notificación. Las faltas sin aviso cuentan en tu reputación.",
    },
    {
      q: "¿Qué ve el barbero de mí?",
      a: "Tu nombre, tu foto, a qué distancia estás y tu reputación como cliente. Nunca tu dirección.",
    },
    {
      q: "¿Está para iPhone?",
      a: "Estamos probando primero la versión para Android. La de iPhone viene después. Dejanos tu contacto y te avisamos.",
    },
    {
      q: "¿Dónde funciona?",
      a: `En ${config.zonaPiloto}: los barrios de CABA y las localidades de la provincia.`,
    },
  ] satisfies Faq[],
};
