<script setup lang="ts">
import { ArrowRight, BookOpen, Clock } from "lucide-vue-next";
import { CLOCC_GUIDES, type GuideLocale } from "@/lib/cloccGuides";

const { t, locale } = useI18n({ useScope: "local" });
const lang = computed<GuideLocale>(() => (locale.value === "en" ? "en" : "es"));

const OG_IMAGE = "https://codegahp.com/img/clocc/panel-claro.webp";

const guides = computed(() =>
  CLOCC_GUIDES.map((g) => ({
    slug: g.slug,
    publishedAt: g.publishedAt,
    ...g.copy[lang.value],
  })),
);

useSeoMeta({
  title: () => t("seo.title"),
  description: () => t("seo.description"),
  keywords: () => t("seo.keywords"),
  ogTitle: () => t("seo.title"),
  ogDescription: () => t("seo.description"),
  ogImage: OG_IMAGE,
  twitterTitle: () => t("seo.title"),
  twitterDescription: () => t("seo.description"),
  twitterImage: OG_IMAGE,
});

useHead(() => ({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t("seo.title"),
        description: t("seo.description"),
        url:
          lang.value === "en"
            ? "https://codegahp.com/en/guias"
            : "https://codegahp.com/guias",
        inLanguage: lang.value === "en" ? "en-US" : "es-MX",
        publisher: {
          "@type": "Organization",
          name: "CODEGAHP",
          url: "https://codegahp.com",
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: guides.value.map((g, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: g.title,
            url:
              lang.value === "en"
                ? `https://codegahp.com/en/guias/${g.slug}`
                : `https://codegahp.com/guias/${g.slug}`,
          })),
        },
      }),
    },
  ],
}));
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-950">
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-slate-100 dark:border-slate-900">
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(15_23_42/0.06)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] dark:bg-[radial-gradient(rgb(255_255_255/0.05)_1px,transparent_1px)]"
        aria-hidden="true"
      ></div>
      <div class="container relative mx-auto max-w-5xl px-4 pb-14 pt-28 lg:pt-32">
        <span
          class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          <BookOpen class="h-4 w-4" />
          {{ t("hero.eyebrow") }}
        </span>
        <h1
          class="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl"
        >
          {{ t("hero.titleBefore") }}
          <span
            class="bg-gradient-to-r from-sky-500 to-green-500 bg-clip-text text-transparent"
            >{{ t("hero.titleHighlight") }}</span
          >
        </h1>
        <p
          class="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {{ t("hero.subtitle") }}
        </p>
      </div>
    </section>

    <!-- Listado de guías -->
    <section class="container mx-auto max-w-5xl px-4 py-14 lg:py-20">
      <div class="grid gap-8 md:grid-cols-2">
        <NuxtLinkLocale
          v-for="guide in guides"
          :key="guide.slug"
          :to="`/guias/${guide.slug}`"
          class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50"
        >
          <div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <span
                class="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary"
              >
                {{ guide.category }}
              </span>
              <span
                class="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400"
              >
                <Clock class="h-3.5 w-3.5" />
                {{ guide.readingTime }}
              </span>
            </div>
            <h2
              class="mt-4 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-white"
            >
              {{ guide.title }}
            </h2>
            <p
              class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {{ guide.excerpt }}
            </p>
          </div>

          <span
            class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            {{ t("readGuide") }}
            <ArrowRight
              class="h-4 w-4 transition-transform group-hover:translate-x-1"
            />
          </span>
        </NuxtLinkLocale>
      </div>
    </section>

    <!-- CTA hacia Clocc -->
    <section class="container mx-auto max-w-5xl px-4 pb-20">
      <div
        class="rounded-3xl bg-gradient-to-br from-sky-600 to-green-600 px-8 py-12 text-center text-white lg:px-14"
      >
        <h2 class="text-2xl font-bold sm:text-3xl">{{ t("cta.title") }}</h2>
        <p class="mx-auto mt-3 max-w-xl text-white/90">{{ t("cta.desc") }}</p>
        <div class="mt-7 flex flex-wrap items-center justify-center gap-3">
          <NuxtLinkLocale
            to="/servicios/clocc"
            class="inline-flex items-center gap-2 rounded-[5px] bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {{ t("cta.primary") }}
            <ArrowRight class="h-4 w-4" />
          </NuxtLinkLocale>
          <NuxtLinkLocale
            to="/contacto"
            class="inline-flex items-center gap-2 rounded-[5px] border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {{ t("cta.secondary") }}
          </NuxtLinkLocale>
        </div>
      </div>
    </section>
  </div>
</template>

<i18n lang="json">
{
  "es": {
    "seo": {
      "title": "Guías de Jornada de 40 Horas, Relojes Checadores, NOM-035 y NOM-037 — Clocc · CODEGAHP",
      "description": "Guías prácticas sobre control de asistencia para la jornada laboral de 40 horas, registro de relojes checadores en la nube, cumplimiento normativo NOM-035 y teletrabajo NOM-037 en México.",
      "keywords": "jornada de 40 horas, cumplimiento normativo 40 horas laborales, guías NOM-035, NOM-037 teletrabajo, relojes checadores en la nube, control de asistencia México, Clocc, CODEGAHP"
    },
    "hero": {
      "eyebrow": "Guías prácticas de Clocc",
      "titleBefore": "Control de asistencia, jornada de 40 horas y ",
      "titleHighlight": "cumplimiento normativo",
      "subtitle": "Recursos claros para preparar tu empresa ante la jornada laboral de 40 horas, conectar tus relojes checadores a la nube y respaldar auditorías de NOM-035 y NOM-037."
    },
    "readGuide": "Leer guía",
    "cta": {
      "title": "Pon todo esto en práctica con Clocc",
      "desc": "Conoce cómo Clocc se conecta a tus relojes checadores actuales y genera la evidencia que necesita tu equipo de RRHH.",
      "primary": "Conoce Clocc",
      "secondary": "Solicitar demo"
    }
  },
  "en": {
    "seo": {
      "title": "40-Hour Workweek, Time Clocks, NOM-035 & NOM-037 Guides — Clocc · CODEGAHP",
      "description": "Practical guides on 40-hour workweek attendance tracking, connecting existing time clocks to the cloud, NOM-035 compliance and geofenced home office under Mexico's NOM-037.",
      "keywords": "40-hour workweek Mexico, labor compliance, NOM-035 guide, NOM-037 remote work, cloud time clocks, attendance tracking Mexico, Clocc, CODEGAHP"
    },
    "hero": {
      "eyebrow": "Clocc practical guides",
      "titleBefore": "Attendance tracking, 40-hour workweek and ",
      "titleHighlight": "labor compliance",
      "subtitle": "Clear guides to prepare for the 40-hour workweek, connect existing time clocks to the cloud, and back up NOM-035 and NOM-037 audits."
    },
    "readGuide": "Read guide",
    "cta": {
      "title": "Put this into practice with Clocc",
      "desc": "See how Clocc connects to your current time clocks and delivers the evidence your HR team needs.",
      "primary": "Meet Clocc",
      "secondary": "Request a demo"
    }
  }
}
</i18n>
