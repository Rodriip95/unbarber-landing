// Textos de /barberos (docs/specs/02-contenido.md). Voseo, sin signos de exclamación.
// Actualizados el 17 dic 2026 a la app mobile 1.0.13 y a la membresía de USD 5 en un pago.
// La pregunta "¿Cuánto cuesta?" se arma en components/Membership.tsx con Remote Config.
import type { Faq } from "@/components/FAQ";
import type { Feature } from "@/components/FeatureList";
import { config } from "@/lib/config";

export const barberos = {
  hero: {
    title: "Clientes de tu zona,",
    accent: "cuando vos estás disponible.",
    subtitle:
      "Prendé «Estoy libre ahora» cuando te quede un hueco y te llegan pedidos de gente que está cerca. Pendientes, agenda, clientes e historial, en una sola app.",
  },
  pasos: [
    {
      title: "Armás tu perfil",
      text: "Seis pasos: presentación, dónde atendés, servicios y precios, horarios y fotos. Al terminar quedás activo.",
    },
    {
      title: "Prendés Estoy libre",
      text: "Cuando tenés un hueco, lo prendés y aparecés en la lista y el mapa de los clientes cercanos.",
    },
    {
      title: "Te llega el pedido",
      text: "Una notificación con la distancia y la reputación del cliente. Aceptás o pasás.",
    },
    {
      title: "Cortás y calificás",
      text: "Chatean por la app, terminás el servicio y calificás al cliente.",
    },
  ],
  dia: {
    title: "Tu día,",
    accent: "en tres pantallas.",
    items: [
      {
        title: "Pendientes",
        text: "Las solicitudes en un carrusel, tus próximos turnos y los cortes que te faltan calificar.",
      },
      {
        title: "Agenda",
        text: "Turnos por color según cómo llegaron, bloqueos como el almuerzo y los huecos libres a la vista.",
      },
      {
        title: "Historial",
        text: "Cortes, facturado, solicitudes y cancelados de los últimos 30 días, con el detalle de cada día.",
      },
    ] satisfies Feature[],
  },
  beneficios: [
    { title: "Horarios libres", text: "Clientes nuevos los domingos y en los huecos de la tarde." },
    {
      title: "Mis clientes",
      text: "Se arma solo con tus cortes: cuántas veces vino cada uno, el último corte y su reputación.",
    },
    {
      title: "Antes de aceptar",
      text: "Ves el perfil del cliente: su promedio, lo más mencionado y si alguna vez faltó.",
    },
    {
      title: "Tu vidriera",
      text: "Tu foto, tu local, hasta 6 trabajos, servicios con precio e Instagram. Podés ver tu perfil como lo ve un cliente.",
    },
  ] satisfies Feature[],
  reglas: [
    "Los clientes entran con su cuenta de Google.",
    "Calificás a cada cliente después del corte. Los que faltan sin avisar quedan marcados.",
    "Los clientes te califican en servicio y ambiente. Los comentarios escritos solo los ve el equipo.",
    "Si atendés en tu casa, mostramos solo tu barrio. La dirección la pasás vos por el chat.",
  ],
  faq: [
    {
      q: "¿Cómo me contactan los clientes?",
      a: "Por la app: te llega una notificación con cada pedido y hablan por el chat de Unbarber, desde el primer contacto hasta un día después del corte.",
    },
    {
      q: "¿Tengo que estar siempre disponible?",
      a: "No. «Estoy libre ahora» lo prendés cuando querés y vence solo. Los turnos los toman según los horarios que cargues.",
    },
    {
      q: "¿Puedo cargar turnos de clientes que no usan la app?",
      a: "Sí. Desde la Agenda agregás turnos a mano y bloqueás horarios, así todo queda en un solo lugar.",
    },
    {
      q: "¿Qué pasa si un cliente cancela o no viene?",
      a: "Si cancela, te llega un aviso y el horario se libera. Si no viene, lo marcás y queda en su reputación.",
    },
    {
      q: "¿Cómo pago la membresía?",
      a: "Con Mercado Pago. Recibís el comprobante por mail.",
    },
    {
      q: "¿Me puedo arrepentir?",
      a: "Sí. Tenés 10 días corridos desde el pago para pedir la devolución desde el Botón de arrepentimiento, al pie de esta página.",
    },
    {
      q: "¿Dónde funciona?",
      a: `En ${config.zonaPiloto}: los barrios de CABA y las localidades de la provincia.`,
    },
  ] satisfies Faq[],
  cierre: { title: "Tu próximo cliente", accent: "está a pocas cuadras." },
};
