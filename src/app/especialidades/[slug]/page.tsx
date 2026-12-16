import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CtaSection from "@/components/CtaSection";
import WhatsAppLink from "@/components/WhatsAppLink";
import TrackedDetails from "@/components/TrackedDetails";
import JsonLd from "@/components/JsonLd";
import { especialidades, getEspecialidad } from "@/data/especialidades";
import { getCaso, getCasoThumb } from "@/data/casos";
import { getArticle } from "@/data/blog";
import { breadcrumb, medicalWebPage, faqPage } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return especialidades.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const e = getEspecialidad(slug);
  if (!e) return {};
  return {
    title: e.seoTitle ?? e.title,
    description: e.seoDescription ?? e.cardText,
    alternates: { canonical: `/especialidades/${e.slug}` },
    openGraph: {
      title: `${e.seoTitle ?? e.title} · Dra. Karla Andrade`,
      description: e.seoDescription ?? e.cardText,
      images: [{ url: "/og.jpg", width: 1200, height: 630 }]
    }
  };
}

export default async function EspecialidadPage({ params }: Props) {
  const { slug } = await params;
  const e = getEspecialidad(slug);
  if (!e) notFound();

  const relatedCasos = (e.relatedCasos ?? [])
    .map((s) => getCaso(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedArts = (e.relatedArticles ?? [])
    .map((s) => getArticle(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const schema = [
    breadcrumb([
      { name: "Inicio", url: "/" },
      { name: "Especialidades", url: "/especialidades" },
      { name: e.title, url: `/especialidades/${e.slug}` }
    ]),
    medicalWebPage({
      name: e.title,
      description: e.cardText,
      path: `/especialidades/${e.slug}`
    }),
    ...(e.faqs.length ? [faqPage(e.faqs)] : [])
  ];

  return (
    <>
      <JsonLd data={schema} />

      <section className="pagehead">
        <div className="wrap">
          <div className="crumb">
            <Link href="/">Inicio</Link> / <Link href="/especialidades">Especialidades</Link> /{" "}
            {e.title}
          </div>
          <h1>{e.title}</h1>
          <p>{e.lead}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mark" src="/face-lilac.png" alt="" aria-hidden="true" loading="lazy" />
      </section>

      <section className="block">
        <div className="wrap">
          <article className="prose-med">
            {e.sections.map((s, i) => (
              <div key={i} id={s.id}>
                {s.h && <h2>{s.h}</h2>}
                {s.p?.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li, k) => (
                      <li key={k}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.cta && (
                  <div className="related-box">
                    <div>
                      <div className="s">{s.cta.text}</div>
                    </div>
                    <WhatsAppLink
                      className="btn btn-ink"
                      location={s.cta.location}
                      message={s.cta.message}
                      serviceName={e.title}
                    >
                      {s.cta.buttonLabel}
                    </WhatsAppLink>
                  </div>
                )}
              </div>
            ))}

            {relatedCasos.length > 0 && (
              <div style={{ marginTop: 48 }}>
                <h3>Casos clínicos reales</h3>
                <div className="caso-mini-grid" style={{ marginTop: 16 }}>
                  {relatedCasos.map((rc) => {
                    const thumb = getCasoThumb(rc);
                    return (
                      <Link key={rc.slug} className="caso-mini-card" href={`/casos/${rc.slug}`}>
                        {thumb && (
                          <div className="thumb">
                            <Image src={thumb.src} alt={thumb.alt} fill sizes="(max-width:640px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                          </div>
                        )}
                        <div className="body">
                          <h3>{rc.cardTitle ?? rc.title}</h3>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {relatedArts.length > 0 && (
              <div className="related-articles">
                <h3>Tratamientos y artículos relacionados</h3>
                <ul>
                  {relatedArts.map((ra) => (
                    <li key={ra.slug}>
                      <Link href={`/blog/${ra.slug}`}>{ra.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {e.faqs.length > 0 && (
              <div className="faq" style={{ marginTop: 48 }}>
                <h2 style={{ marginBottom: 8 }}>Preguntas frecuentes</h2>
                {e.faqs.map((f, i) => (
                  <TrackedDetails key={i} question={f.q} location={`faq_${e.slug}`} defaultOpen={f.open}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </TrackedDetails>
                ))}
              </div>
            )}

            {e.faqCta && (
              <div className="related-box">
                <div>
                  <div className="s">{e.faqCta.text}</div>
                </div>
                <WhatsAppLink
                  className="btn btn-ink"
                  location={e.faqCta.location}
                  message={e.faqCta.message}
                  serviceName={e.title}
                >
                  {e.faqCta.buttonLabel}
                </WhatsAppLink>
              </div>
            )}

            <div
              className="cred"
              style={{ marginTop: 48, background: "var(--crema)" }}
            >
              <div className="name">Contenido revisado por la Dra. Karla Andrade</div>
              <div className="lines">
                Médica Especialista en Dermatología (UBA) · Reg. SENESCYT 0321234732
                <br />
                Esta página es de carácter informativo y no reemplaza una consulta médica.
              </div>
            </div>
          </article>
        </div>
      </section>

      <CtaSection serviceName={e.title} />
    </>
  );
}
