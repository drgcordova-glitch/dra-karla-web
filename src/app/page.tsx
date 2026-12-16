import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import TrustStrip from "@/components/TrustStrip";
import CtaSection from "@/components/CtaSection";
import WhatsAppLink from "@/components/WhatsAppLink";
import TrackedLink from "@/components/TrackedLink";
import { especialidades } from "@/data/especialidades";
import { problemas } from "@/data/problemas";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export default function Home() {
  const nucleo = especialidades.filter((e) => e.tier === "nucleo");
  const amplitud = especialidades.filter((e) => e.tier === "amplitud");

  return (
    <>
      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="wrap">
          <div className="hero-grid">
            <Reveal className="hero-copy">
              <span className="eyebrow">Dermatología · Machala, El Oro</span>
              <h1>
                <span className="h1-name">Dra. Karla Andrade Maldonado</span>
                Medicina de la piel,
                <br />
                <em>con criterio.</em>
              </h1>
              <p className="lead">
                La Dra. Karla Andrade es dermatóloga con formación en la Universidad de
                Buenos Aires y el Hospital Posadas. Atiende desde la enfermedad compleja
                de la piel hasta el procedimiento estético, siempre con base científica y
                trato cercano.
              </p>
              <div className="hero-actions">
                <WhatsAppLink className="btn btn-solid" location="hero_inicio" eventName="click_agendar_consulta">
                  Agendar consulta
                </WhatsAppLink>
                <TrackedLink
                  className="btn btn-light"
                  href="/especialidades"
                  eventName="click_ver_especialidades"
                  eventParams={{ location: "hero_inicio", button_text: "Ver especialidades" }}
                >
                  Ver especialidades
                </TrackedLink>
              </div>
            </Reveal>
            <TrackedLink
              href="/sobre-la-dra"
              className="hero-photo"
              eventName="click_foto_hero"
              eventParams={{ location: "hero_inicio", button_text: "Foto Dra. Karla Andrade" }}
              aria-label="Conocer la trayectoria de la Dra. Karla Andrade"
            >
              <Image
                src="/hero.jpg"
                alt="Dra. Karla Andrade, dermatóloga"
                fill
                priority
                sizes="(max-width:900px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="hero-mark" src="/face-lilac.png" alt="" aria-hidden="true" loading="lazy" />
            </TrackedLink>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* ESPECIALIDADES */}
      <section className="block" id="especialidades">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Especialidades</span>
            <h2>Una sola dermatóloga para toda la salud de tu piel.</h2>
            <p>
              Desde el diagnóstico de una enfermedad hasta el cuidado estético: cada área
              con formación específica y evidencia detrás.
            </p>
          </Reveal>

          <p className="tier-label">Áreas médicas</p>
          <div className="pillars">
            {nucleo.map((e) => (
              <Reveal key={e.slug}>
                <Link className="pillar" href={`/especialidades/${e.slug}`}>
                  <span className="num">{e.num}</span>
                  <h3>{e.title}</h3>
                  <p>{e.cardText}</p>
                  <span className="more">Conocer más →</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="amplitud">
            <p className="tier-label">Como extensión de la base médica</p>
            <div className="pillars-2">
              {amplitud.map((e) => (
                <Reveal key={e.slug}>
                  <Link className="pillar soft" href={`/especialidades/${e.slug}`}>
                    <span className="num">{e.num}</span>
                    <h3>{e.title}</h3>
                    <p>{e.cardText}</p>
                    <span className="more">Conocer más →</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOBRE LA DRA */}
      <section className="block about" id="sobre">
        <div className="wrap about-grid">
          <Reveal className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mark" src="/face-plum.png" alt="" aria-hidden="true" loading="lazy" />
            <div className="frame">
              <Image
                src="/hero.jpg"
                alt="Dra. Karla Andrade"
                fill
                sizes="(max-width:900px) 100vw, 40vw"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </div>
          </Reveal>
          <Reveal className="about-body">
            <span className="eyebrow">Sobre la Dra.</span>
            <h2>Formada afuera. Cercana como si te conociera de siempre.</h2>
            <p>
              Formación en la Universidad de Buenos Aires y en el Hospital Nacional Prof.
              Alejandro Posadas, uno de los centros de referencia de Argentina. Su práctica
              reúne la dermatología clínica, pediátrica y oncológica con la tricología y la
              medicina estética, siempre con decisiones basadas en evidencia y una escucha
              real de cada paciente.
            </p>
            <div className="cred">
              <div className="name">Dra. Karla Sophía Andrade Maldonado</div>
              <div className="lines">
                Médica Especialista en Dermatología — Universidad de Buenos Aires
                <br />
                Reg. SENESCYT 0321234732
                <br />
                Miembro de la Sociedad Argentina de Dermatología (SAD) y del CILAD
              </div>
            </div>
            <div style={{ marginTop: 28 }}>
              <Link className="btn btn-ink" href="/sobre-la-dra">
                Conocer su trayectoria
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEMAS FRECUENTES */}
      <section className="block" id="problemas">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Problemas frecuentes de la piel</span>
            <h2>¿Qué te trae a la consulta?</h2>
            <p>Empieza por lo que te preocupa. Cada tema con la orientación de la Dra. Andrade.</p>
          </Reveal>
          <div className="probs">
            {problemas.map((p) => (
              <TrackedLink
                key={p.title}
                className="prob"
                href={p.href ?? `/especialidades/${p.related}`}
                eventName="click_patologia"
                eventParams={{ location: "problemas_frecuentes", service_name: p.title }}
              >
                <h3>{p.title}</h3>
                <span className="arw">→</span>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>

      {/* TRICOLOGÍA Y RECUPERACIÓN CAPILAR */}
      <section className="block about" id="capilar-destacado">
        <div className="wrap about-grid">
          <Reveal className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mark" src="/face-lilac.png" alt="" aria-hidden="true" loading="lazy" />
            <div className="frame">
              <Image
                src="/casos/despues-coronilla.jpg"
                alt="Caso real de recuperación de densidad capilar atendido por la Dra. Karla Andrade"
                fill
                sizes="(max-width:900px) 100vw, 40vw"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </div>
          </Reveal>
          <Reveal className="about-body">
            <span className="eyebrow">Tricología y recuperación capilar</span>
            <h2>Caída del cabello, estudiada y tratada con criterio médico.</h2>
            <p>
              Diagnóstico con tricoscopía, tratamientos médicos supervisados, mesoterapia
              capilar, plasma rico en plaquetas y, en los casos que lo indican, trasplante
              capilar con técnica FUE. Cada plan parte de identificar la causa real de la
              caída, no de aplicar lo mismo a todos los casos.
            </p>
            <div className="hero-actions">
              <WhatsAppLink
                className="btn btn-solid"
                location="home_capilar_destacado"
                serviceName="Tricología y salud capilar"
                message="Hola%2C%20quisiera%20agendar%20una%20valoraci%C3%B3n%20por%20ca%C3%ADda%20del%20cabello%20con%20la%20Dra.%20Karla%20Andrade"
              >
                Agendar valoración capilar
              </WhatsAppLink>
              <Link className="btn btn-ink" href="/casos/recuperacion-densidad-capilar">
                Conocer casos clínicos
              </Link>
              <Link className="btn btn-ink" href="/especialidades/tricologia-y-salud-capilar#trasplante-capilar">
                Solicitar valoración para trasplante
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className="block reviews">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Lo que dicen sus pacientes</span>
            <h2>La confianza se construye consulta a consulta.</h2>
            <div className="review-grid">
              {reviews.map((r) => (
                <div className="review-card" key={r.name}>
                  <div className="stars" aria-label={`${r.rating} de 5 estrellas`}>
                    {"★".repeat(r.rating)}
                  </div>
                  <p>&ldquo;{r.text}&rdquo;</p>
                  <div className="who">{r.name} · Reseña de Google</div>
                </div>
              ))}
            </div>
            <a
              className="review-more"
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver todas las reseñas en Google →
            </a>
          </Reveal>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
