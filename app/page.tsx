import { Header } from "@/components/Header";
import { Section, Title } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { FeatureList } from "@/components/FeatureList";
import { StepCard } from "@/components/StepCard";
import { FAQ } from "@/components/FAQ";
import { ClientesCta } from "@/components/RegistroLink";
import { StickyCta } from "@/components/StickyCta";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ButtonLink } from "@/components/Button";
import { Phone, PhoneRow } from "@/components/app/Phone";
import {
  AceptadoScreen,
  AgendaScreen,
  CercaScreen,
  ChatScreen,
  MapaScreen,
  Notif,
  PendientesScreen,
  ReputacionScreen,
  TurnoScreen,
} from "@/components/app/screens";
import { home as c } from "@/content/clientes";

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2 text-sm">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span className="text-red" aria-hidden="true">
            ✓
          </span>
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Portada: tarjeta verde con la app a la derecha */}
        <section className="bg-cream px-4 pb-6 md:px-10">
          <div className="mx-auto grid max-w-[1200px] overflow-hidden rounded-2xl bg-ink text-cream md:grid-cols-[1.05fr_1fr]">
            <div className="flex flex-col justify-center px-6 py-10 md:px-12 md:py-16">
              <Tag dark>La app de los barberos del barrio</Tag>
              <Title
                as="h1"
                accent={c.hero.accent}
                dark
                block
                className="mt-4 text-[44px] md:text-[64px]"
              >
                {c.hero.title}
              </Title>
              <p className="mt-6 max-w-md text-sm text-cream/85 md:text-base">{c.hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ClientesCta ubicacion="hero" variant="light" />
                <ButtonLink href="/barberos" variant="outline">
                  Soy barbero
                </ButtonLink>
              </div>
            </div>
            <div className="relative flex items-end justify-center gap-4 overflow-hidden bg-[#22392f] px-4 pt-10 md:min-h-[600px] md:pt-14">
              <Phone
                label="Pantalla Libres cerca tuyo: tres barberos disponibles a menos de 3 km, dos elegidos para pedirles corte."
                className="translate-y-6 md:translate-y-10"
              >
                <CercaScreen />
              </Phone>
              <Phone
                label="Inicio del cliente con el corte confirmado: Martín te espera en la próxima hora."
                className="hidden translate-y-20 lg:block"
                overlay={
                  <Notif
                    title="Martín aceptó tu corte ✂️"
                    text="Te espera en la próxima hora"
                    delay={1}
                  />
                }
              >
                <AceptadoScreen />
              </Phone>
            </div>
          </div>
        </section>

        {/* 2. Dos formas de cortarte */}
        <Section id="como">
          <Tag>Para clientes</Tag>
          <Title accent={c.modos.accent} className="mt-4 mb-10 text-[38px] md:text-[52px]">
            {c.modos.title}
          </Title>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                m: c.modos.ahora,
                phone: (
                  <Phone
                    label="Inicio del cliente con la notificación: Martín aceptó tu corte y te espera en la próxima hora."
                    overlay={
                      <Notif
                        title="Martín aceptó tu corte ✂️"
                        text="Te espera en la próxima hora"
                      />
                    }
                  >
                    <AceptadoScreen />
                  </Phone>
                ),
              },
              {
                m: c.modos.turno,
                phone: (
                  <Phone label="Pantalla Sacá turno: el sábado 19 con los horarios y cuántos barberos tienen lugar en cada uno.">
                    <TurnoScreen />
                  </Phone>
                ),
              },
            ].map(({ m, phone }) => (
              <article
                key={m.tag}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper"
              >
                <div className="p-6 md:p-8">
                  <Tag>{m.tag}</Tag>
                  <h3 className="mt-3 font-display text-[28px] leading-tight md:text-[34px]">
                    {m.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-text">{m.text}</p>
                  <Checks items={m.items} />
                </div>
                <div className="mt-auto flex justify-center bg-gray px-4 pt-8 [&>figure]:-mb-28">
                  {phone}
                </div>
              </article>
            ))}
          </div>
        </Section>

        {/* 3. El mapa */}
        <section className="overflow-hidden bg-[#e4e8e1] text-ink">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 py-16 md:grid-cols-2 md:gap-14 md:px-10 md:py-24">
            <div>
              <Tag>El mapa</Tag>
              <Title accent={c.mapa.accent} className="mt-4 text-[38px] md:text-[52px]">
                {c.mapa.title}
              </Title>
              <p className="mt-6 max-w-md text-sm text-gray-text md:text-base">{c.mapa.text}</p>
            </div>
            <Phone label="Mapa de Cortarme ahora con los pins de cinco barberos libres cerca y la tarjeta de Nico Paz a 1,4 km.">
              <MapaScreen />
            </Phone>
          </div>
        </section>

        {/* 4. Paso a paso */}
        <Section>
          <Tag>Cómo funciona</Tag>
          <Title accent={c.pasos.accent} className="mt-4 mb-10 text-[38px] md:text-[52px]">
            {c.pasos.title}
          </Title>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.pasos.items.map((p, i) => (
              <StepCard key={p.title} n={i + 1} {...p} />
            ))}
          </ol>
        </Section>

        {/* 5. Chat */}
        <Section id="chat" bg="dark">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14">
            <div className="md:order-2">
              <Tag dark>Chat</Tag>
              <Title accent={c.chat.accent} dark className="mt-4 text-[38px] md:text-[52px]">
                {c.chat.title}
              </Title>
              <p className="mt-6 text-sm text-cream/80 md:text-base">{c.chat.text}</p>
              <div className="mt-6">
                <FeatureList items={c.chat.items} dark />
              </div>
            </div>
            <Phone label="Chat con Martín: arriba el turno del sábado 20 a las 15:00 con Agregar al calendario y Cancelar turno, abajo los mensajes.">
              <ChatScreen />
            </Phone>
          </div>
        </Section>

        {/* 6. Para barberos (adelanto) */}
        <Section id="barberos">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div>
              <Tag>Para barberos</Tag>
              <Title accent={c.barberos.accent} className="mt-4 text-[38px] md:text-[48px]">
                {c.barberos.title}
              </Title>
              <p className="mt-6 text-sm text-gray-text">{c.barberos.text}</p>
              <div className="mt-6">
                <FeatureList items={c.barberos.items} />
              </div>
              <div className="mt-8">
                <ButtonLink href="/barberos">Conocé Unbarber para barberos</ButtonLink>
              </div>
            </div>
            <PhoneRow className="lg:justify-end">
              <Phone
                dark
                label="Inicio del barbero: Estoy libre ahora prendido y dos solicitudes para aceptar o pasar."
                overlay={
                  <Notif
                    title="Te pidieron corte ahora ✂️"
                    text="Lucía está a 1,2 km. Tocá para responder."
                    delay={2}
                  />
                }
              >
                <PendientesScreen />
              </Phone>
              <Phone
                dark
                label="Agenda del barbero: el sábado con cinco turnos, el almuerzo bloqueado y un hueco libre."
              >
                <AgendaScreen />
              </Phone>
            </PhoneRow>
          </div>
        </Section>

        {/* 7. Confianza */}
        <Section id="confianza" bg="dark">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr] md:gap-14">
            <Phone label="Reputación de Martín: 4,8 con 182 calificaciones, el detalle por estrellas, servicio y ambiente, y lo más mencionado.">
              <ReputacionScreen />
            </Phone>
            <div>
              <Tag dark>Confianza</Tag>
              <Title
                accent={c.confianza.accent}
                dark
                className="mt-4 mb-8 text-[38px] md:text-[52px]"
              >
                {c.confianza.title}
              </Title>
              <FeatureList items={c.confianza.items} dark />
              <p className="mt-6 font-display text-xl text-peach md:text-2xl">
                {c.confianza.privacidad}
              </p>
            </div>
          </div>
        </Section>

        {/* 8. Sumate */}
        <Section id="sumate">
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <Tag>Sumate</Tag>
              <Title accent={c.sumate.accent} className="mt-4 text-[38px] md:text-[52px]">
                {c.sumate.title}
              </Title>
              <p className="mt-6 max-w-sm text-sm text-gray-text">{c.sumate.text}</p>
            </div>
            <WaitlistForm />
          </div>
        </Section>

        {/* 9. Preguntas */}
        <Section id="faq" className="pt-0 md:pt-0">
          <div className="grid gap-8 md:grid-cols-2 md:gap-14">
            <Title accent="clientes." className="text-[38px] md:text-[52px]">
              Preguntas de
            </Title>
            <FAQ items={c.faq} />
          </div>
        </Section>
      </main>
      <StickyCta>
        <ClientesCta ubicacion="barra_fija" variant="solid" />
      </StickyCta>
    </>
  );
}
