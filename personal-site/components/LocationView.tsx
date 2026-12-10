import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import PageShell, { JsonLd } from "@/components/PageShell";
import AskAI from "@/components/AskAI";
import { SectionHeader, FeatureCard, FaqList, DarkCTA } from "@/components/ui";
import { DottedPattern, DoodleLoop, DoodleArrowCurly } from "@/components/Doodles";
import { services } from "@/lib/services";
import type { Location } from "@/lib/locations";
import { faqPageLd, breadcrumbLd, absUrl, ogImageUrl, personRef } from "@/lib/seo";

const UI = {
  en: {
    by: "By Muhammad Hamd · Updated",
    start: "Start a project",
    how: "How I work",
    whyKicker: "Why me",
    why: "Why work with me",
    capKicker: "Capabilities",
    services: (area: string) => `Services I offer in ${area}`,
    relatedKicker: "Related",
    keepReading: "Keep reading",
    byCountryKicker: "By country",
    byCountry: "Explore by country",
    faqKicker: "Questions",
    faq: "Frequently asked",
    sources: "Sources",
    ctaTitle: (area: string) => `Need an AI engineer in ${area}?`,
    ctaText: "Tell me what you want to build or automate, and I'll reply with whether I can help and how I'd approach it.",
    call: "Book a call",
    locale: "en-US",
  },
  fr: {
    by: "Par Muhammad Hamd · Mis à jour en",
    start: "Démarrer un projet",
    how: "Ma méthode (en anglais)",
    whyKicker: "Pourquoi moi",
    why: "Pourquoi travailler avec moi",
    capKicker: "Compétences",
    services: () => "Services associés (pages en anglais)",
    relatedKicker: "À lire aussi",
    keepReading: "Pour aller plus loin",
    byCountryKicker: "Par pays",
    byCountry: "Autres pays",
    faqKicker: "Questions",
    faq: "Questions fréquentes",
    sources: "Sources",
    ctaTitle: () => "Un projet d'automatisation IA ?",
    ctaText: "Décrivez-moi ce que vous voulez automatiser. Je vous réponds en français ou en anglais, avec un avis honnête sur la faisabilité et l'approche.",
    call: "Réserver un appel",
    locale: "fr-FR",
  },
} as const;

export default function LocationView({ location }: { location: Location }) {
  const t = UI[location.lang ?? "en"];
  // Matches the ogTag each location route passes to pageMetadata(), so the
  // schema image and the page's actual OG/Twitter image are the same asset.
  const ogTag =
    location.slug.startsWith("ai-engineer") || location.slug.startsWith("hire-") ? "AI Engineer" : "AI Automation";
  const shownServices = location.serviceSlugs
    ? location.serviceSlugs
        .map((slug) => services.find((s) => s.slug === slug))
        .filter((s): s is (typeof services)[number] => Boolean(s))
    : services;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: location.schemaServiceType ?? "AI Engineering & Automation",
    name: location.schemaName ?? `AI Engineer in ${location.areaName}, Muhammad Hamd`,
    description: location.metaDescription,
    image: ogImageUrl(location.h1, ogTag),
    provider: personRef,
    areaServed: location.areaName,
    url: absUrl(`/${location.slug}`),
  };
  const webPageLd = location.updated
    ? {
        "@context": "https://schema.org",
        "@type": "WebPage",
        url: absUrl(`/${location.slug}`),
        name: location.metaTitle,
        dateModified: location.updated,
        author: personRef,
      }
    : null;
  const updatedLabel = location.updated
    ? new Date(`${location.updated}T00:00:00Z`).toLocaleDateString(t.locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : null;

  return (
    <PageShell>
      <div lang={location.lang ?? "en"}>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqPageLd(location.faqs)} />
      {webPageLd && <JsonLd data={webPageLd} />}
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          ...(location.hub ? [location.hub] : []),
          { name: location.h1, path: `/${location.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="relative">
        <DottedPattern className="w-[130px] h-[130px] -right-2 -top-6 opacity-60" />
        <span className="pointer-events-none absolute right-12 top-1 hidden h-3.5 w-3.5 rotate-45 bg-[#7c3bed] sm:block" />

        <h1 className="relative inline-block font-display text-[34px] sm:text-[48px] font-extrabold leading-[1.05] tracking-tight text-zinc-950">
          {location.h1}
          <DoodleLoop className="pointer-events-none absolute -right-12 -top-5 hidden h-10 w-10 text-violet-200 lg:block" />
        </h1>
        <div className="mt-5 max-w-[62ch] space-y-4 text-[16px] leading-relaxed text-zinc-600">
          {location.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {updatedLabel && (
          <p className="mt-4 text-[13px] font-semibold text-zinc-400">
            {t.by} {updatedLabel}
            {location.hub && (
              <>
                {" · "}
                <Link href={location.hub.path} className="text-zinc-400 underline-offset-2 hover:text-[#7c3bed]">
                  {location.hub.name}
                </Link>
              </>
            )}
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="mailto:muhammadhamdali572@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-950 bg-[#7c3bed] px-6 py-3.5 text-[15px] font-extrabold text-white no-underline shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(24,24,27,1)]"
          >
            <Mail size={17} /> {t.start}
          </a>
          <Link
            href="/hire-me"
            className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-950 bg-white px-6 py-3.5 text-[15px] font-extrabold text-zinc-950 no-underline transition-all hover:-translate-y-0.5 hover:text-[#7c3bed]"
          >
            {t.how} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <AskAI path={`/${location.slug}`} label={location.h1} />
      </section>

      {/* Why work with me */}
      {location.reasons && location.reasons.length > 0 && (
      <section className="relative mt-20">
        <SectionHeader kicker={t.whyKicker} title={location.reasonsTitle ?? t.why} doodle="double" />
        <DoodleArrowCurly className="pointer-events-none absolute right-[6%] top-2 hidden h-12 w-12 -rotate-12 text-[#7c3bed] lg:block" />
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {location.reasons.map((r, i) => (
            <FeatureCard key={r.title} index={i} title={r.title}>
              {r.body}
            </FeatureCard>
          ))}
        </div>
      </section>
      )}

      {/* Market-specific sections */}
      {location.sections?.map((sec) => (
        <section key={sec.h2} className="mt-20">
          <h2 className="font-display text-[26px] sm:text-[32px] font-extrabold leading-tight tracking-tight text-zinc-950">
            {sec.h2}
          </h2>
          <div className="mt-5 max-w-[68ch] space-y-4 text-[16px] leading-relaxed text-zinc-600">
            {sec.body?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {sec.list &&
              (sec.ordered ? (
                <ol className="list-decimal space-y-2 pl-5">
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ol>
              ) : (
                <ul className="list-disc space-y-2 pl-5">
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ))}
          </div>
          {sec.table && (
            <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-zinc-950 bg-white shadow-[4px_4px_0px_0px_rgba(24,24,27,1)]">
              <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="bg-zinc-950 text-white">
                    {sec.table.head.map((h, i) => (
                      <th key={i} scope="col" className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, r) => (
                    <tr key={r} className="border-t-2 border-zinc-100">
                      {row.map((cell, c) =>
                        c === 0 ? (
                          <th key={c} scope="row" className="px-4 py-3 font-semibold text-zinc-950">
                            {cell}
                          </th>
                        ) : (
                          <td key={c} className="px-4 py-3 text-zinc-600">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {sec.table.caption && (
                <p className="border-t-2 border-zinc-100 px-4 py-3 text-[13px] text-zinc-500">{sec.table.caption}</p>
              )}
            </div>
          )}
        </section>
      ))}

      {/* Services */}
      <section className="mt-20">
        <SectionHeader kicker={t.capKicker} title={t.services(location.areaName)} />
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {shownServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-zinc-100 bg-white p-4 no-underline transition-all hover:border-zinc-950 hover:shadow-[4px_4px_0px_0px_rgba(24,24,27,1)]"
            >
              <span className="font-display text-[15px] font-bold text-zinc-950 transition-colors group-hover:text-[#7c3bed]">
                {s.name}
              </span>
              <ArrowRight size={16} className="shrink-0 text-zinc-300 transition-colors group-hover:text-[#7c3bed]" />
            </Link>
          ))}
        </div>
      </section>

      {/* Explore by country (regional hub pages only) */}
      {location.relatedLocations && location.relatedLocations.length > 0 && (
        <section className="mt-20">
          <SectionHeader
            kicker={location.relatedTitle ? t.relatedKicker : t.byCountryKicker}
            title={location.relatedTitle ?? t.byCountry}
            doodle="none"
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {location.relatedLocations.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-zinc-100 bg-white p-4 no-underline transition-all hover:border-zinc-950 hover:shadow-[4px_4px_0px_0px_rgba(24,24,27,1)]"
              >
                <span className="font-display text-[15px] font-bold text-zinc-950 transition-colors group-hover:text-[#7c3bed]">
                  {r.label}
                </span>
                <ArrowRight size={16} className="shrink-0 text-zinc-300 transition-colors group-hover:text-[#7c3bed]" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mt-20">
        <SectionHeader kicker={t.faqKicker} title={t.faq} doodle="double" />
        <FaqList faqs={location.faqs} />
      </section>

      {/* Sources */}
      {location.sources && location.sources.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-[18px] font-bold text-zinc-950">{t.sources}</h2>
          <ul className="mt-3 space-y-1.5 text-[14px] text-zinc-600">
            {location.sources.map((src) => (
              <li key={src.href}>
                <a href={src.href} target="_blank" rel="noopener" className="underline decoration-zinc-300 underline-offset-2 hover:text-[#7c3bed]">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* CTA */}
      <section className="mt-16">
        <DarkCTA
          title={t.ctaTitle(location.areaName)}
          text={t.ctaText}
          primary={{ label: t.start, href: "mailto:muhammadhamdali572@gmail.com" }}
          secondary={{ label: t.call, href: "/contact" }}
        />
      </section>
      </div>
    </PageShell>
  );
}
