<script setup lang="ts">
import {
  ShieldCheck,
  Layers,
  MonitorSmartphone,
  Clock,
  ArrowRight,
  Check,
  Fingerprint,
  Server,
  Cloud,
  Building2,
  MapPin,
  CalendarCheck,
  UserCog,
  Wifi,
  DoorClosed,
  UserSearch,
  Users,
  FileSpreadsheet,
  QrCode,
  ChevronLeft,
  ChevronDown,
  Paperclip,
  Mic,
  Smile,
} from "lucide-vue-next";
import CloccShowcase from "@/components/landing/CloccShowcase.vue";
import IPhoneFrame from "@/components/landing/IPhoneFrame.vue";
import CloccAppMovil from "@/components/mockup/clocc/CloccAppMovil.vue";
import { CLOCC_GUIDES, type GuideLocale } from "@/lib/cloccGuides";

const { t, locale } = useI18n({ useScope: "local" });
const lang = computed<GuideLocale>(() => (locale.value === "en" ? "en" : "es"));

const guides = computed(() =>
  CLOCC_GUIDES.map((g) => ({
    slug: g.slug,
    category: g.copy[lang.value].category,
    title: g.copy[lang.value].title,
    excerpt: g.copy[lang.value].excerpt,
  })),
);

const CLOCC_OG_IMAGE = "https://codegahp.com/img/clocc/panel-claro.webp";

useSeoMeta({
  title: () => t("seo.title"),
  description: () => t("seo.description"),
  keywords: () => t("seo.keywords"),
  ogTitle: () => t("seo.ogTitle"),
  ogDescription: () => t("seo.ogDescription"),
  ogImage: CLOCC_OG_IMAGE,
  twitterTitle: () => t("seo.ogTitle"),
  twitterDescription: () => t("seo.ogDescription"),
  twitterImage: CLOCC_OG_IMAGE,
});

// Preguntas frecuentes (visibles y enlazadas al schema FAQPage)
const faqs = computed(() => [
  { q: t("faq.q1"), a: t("faq.a1") },
  { q: t("faq.q2"), a: t("faq.a2") },
  { q: t("faq.q3"), a: t("faq.a3") },
  { q: t("faq.q4"), a: t("faq.a4") },
  { q: t("faq.q5"), a: t("faq.a5") },
  { q: t("faq.q6"), a: t("faq.a6") },
  { q: t("faq.q7"), a: t("faq.a7") },
]);

// Datos estructurados (JSON-LD): SoftwareApplication + FAQPage
useHead(() => ({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Clocc",
        alternateName: "Clocc — Control de Asistencia y Relojes Checadores",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android, Windows, Linux",
        url:
          locale.value === "en"
            ? "https://codegahp.com/en/servicios/clocc"
            : "https://codegahp.com/servicios/clocc",
        image: CLOCC_OG_IMAGE,
        description: t("seo.jsonLdDesc"),
        keywords: t("seo.keywords"),
        inLanguage: locale.value === "en" ? "en-US" : "es-MX",
        featureList: [
          t("feat.f1.title"),
          t("feat.f2.title"),
          t("feat.f3.title"),
          t("feat.f4.title"),
          t("feat.f5.title"),
          t("feat.f6.title"),
        ],
        publisher: {
          "@type": "Organization",
          name: "CODEGAHP",
          url: "https://codegahp.com",
        },
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.value.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      }),
    },
  ],
}));

// Cómo encaja con la infraestructura que ya tienes (relojes → agente → nube)
const steps = computed(() => [
  { icon: Fingerprint, title: t("how.s1.title"), desc: t("how.s1.desc") },
  { icon: Server, title: t("how.s2.title"), desc: t("how.s2.desc") },
  { icon: Cloud, title: t("how.s3.title"), desc: t("how.s3.desc") },
]);

// Capacidades reales del producto
const features = computed(() => [
  { icon: Clock, title: t("feat.f1.title"), desc: t("feat.f1.desc") },
  { icon: Building2, title: t("feat.f2.title"), desc: t("feat.f2.desc") },
  { icon: MapPin, title: t("feat.f3.title"), desc: t("feat.f3.desc") },
  { icon: CalendarCheck, title: t("feat.f4.title"), desc: t("feat.f4.desc") },
  { icon: UserCog, title: t("feat.f5.title"), desc: t("feat.f5.desc") },
  { icon: Wifi, title: t("feat.f6.title"), desc: t("feat.f6.desc") },
]);

// Puntos de cumplimiento / auditoría
const compliance = computed(() => [
  { icon: DoorClosed, text: t("comply.c1") },
  { icon: ShieldCheck, text: t("comply.c2") },
  { icon: Check, text: t("comply.c3") },
]);

// Lo esencial del producto, bajo los botones del hero
const highlights = computed(() => [
  t("hero.points.p1"),
  t("hero.points.p2"),
  t("hero.points.p3"),
  t("hero.points.p4"),
]);

// Asistente en Telegram (capacidades reales del bot)
const telegram = computed(() => [
  { icon: UserSearch, title: t("tg.f1.title"), desc: t("tg.f1.desc") },
  { icon: Users, title: t("tg.f2.title"), desc: t("tg.f2.desc") },
  { icon: FileSpreadsheet, title: t("tg.f3.title"), desc: t("tg.f3.desc") },
  { icon: QrCode, title: t("tg.f4.title"), desc: t("tg.f4.desc") },
]);
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-slate-950">
    <!-- ============ HERO ============ -->
    <section class="relative overflow-hidden">
      <!-- retícula de puntos, desvanecida hacia los bordes -->
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(15_23_42/0.07)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] dark:bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)]"
      ></div>
      <!-- resplandor cyan→verde (identidad Clocc) -->
      <div
        class="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[680px] rounded-full bg-gradient-to-br from-sky-500/20 to-green-500/20 blur-[140px]"
      ></div>

      <div
        class="container relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-24 lg:grid-cols-2 lg:gap-10 lg:pt-28 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:[@media(max-height:800px)]:pt-24"
      >
        <!-- Texto -->
        <div>
          <!-- Logo animado (reloj ⇄ CLOCC) en lugar del nombre; la animación ya
               viene anclada a la izquierda. Los márgenes negativos mantienen el
               titular en su sitio y -translate-y lo sube sin mover el contenido
               (z-10: si llega a tocar el texto, queda por encima) -->
          <div
            class="relative z-10 -mb-[23px] w-52 -translate-y-2 sm:-mb-[21px] sm:w-64 lg:[@media(max-height:800px)]:w-56"
          >
            <CloccMotion />
          </div>

          <h1
            class="mt-6 text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-4xl xl:text-[2.6rem]"
          >
            <span class="sr-only">Clocc: </span>
            {{ t("hero.tagBefore") }}
            <span
              class="bg-gradient-to-r from-sky-500 to-green-500 bg-clip-text text-transparent"
              >{{ t("hero.tagHighlight") }}</span
            >.
          </h1>
          <p
            class="mt-5 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-300"
          >
            {{ t("hero.subtitle") }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="https://www.clocc.codegahp.com/entrar"
              class="inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:-translate-y-0.5 sm:w-auto"
            >
              {{ t("hero.ctaPrimary") }}
              <ArrowRight class="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/529381065606"
              target="_blank"
              rel="noopener"
              class="inline-flex w-full items-center justify-center gap-2 rounded-[5px] border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200 sm:w-auto"
            >
              {{ t("hero.ctaSecondary") }}
            </a>
          </div>

          <!-- Lo esencial, en una línea -->
          <ul
            class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            <li
              v-for="h in highlights"
              :key="h"
              class="inline-flex items-center gap-2"
            >
              <Check class="h-4 w-4 text-primary" /> {{ h }}
            </li>
          </ul>
        </div>

        <!-- Panel real de Clocc, dinámico (inclinación con el cursor, chips vivos) -->
        <CloccShowcase />
      </div>
    </section>

    <!-- ============ APP MÓVIL ============ -->
    <CloccAppMovil />

    <!-- ============ ASISTENTE EN TELEGRAM ============ -->
    <section class="relative overflow-hidden border-t border-slate-100 dark:border-slate-900">
      <div
        class="pointer-events-none absolute -left-32 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-gradient-to-br from-[#26A5E4]/10 to-primary/5 blur-[120px]"
        aria-hidden="true"
      ></div>
      <div class="container relative mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <!-- Teléfono con la conversación real -->
          <div class="relative order-last flex justify-center lg:order-first">
            <div
              class="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-[#26A5E4]/15 to-primary/10 blur-3xl"
              aria-hidden="true"
            ></div>
            <!-- Telegram claro (fondo verde de la app) u oscuro, según el tema -->
            <IPhoneFrame
              time="11:00"
              screen-class="bg-gradient-to-r from-[#c8d27d] to-[#85be83] dark:from-[#0b0b10] dark:to-[#0b0b10]"
              class="w-[280px] sm:w-[300px] lg:-rotate-2"
            >
              <!-- cabecera de Telegram (iOS) -->
              <div
                class="relative z-10 flex items-center justify-between px-3 pb-2"
                aria-hidden="true"
              >
                <span
                  class="flex h-7 items-center gap-1 rounded-full bg-white/75 pl-1 pr-1.5 text-slate-900 shadow-sm backdrop-blur dark:bg-white/10 dark:text-white dark:shadow-none"
                >
                  <ChevronLeft class="h-4 w-4" />
                  <span
                    class="rounded-full bg-slate-900 px-1.5 text-[11px] font-semibold leading-4 text-white dark:bg-white dark:text-slate-900"
                    >17</span
                  >
                </span>
                <span
                  class="rounded-full bg-white/75 px-4 py-0.5 text-center leading-tight shadow-sm backdrop-blur dark:bg-white/10 dark:shadow-none"
                >
                  <span class="block text-[13px] font-semibold text-slate-900 dark:text-white"
                    >Clocc</span
                  >
                  <span class="block text-[10px] text-slate-500 dark:text-white/55">{{
                    t("tg.bot")
                  }}</span>
                </span>
                <span
                  class="grid h-8 w-8 place-items-center rounded-full bg-slate-900 p-1.5 ring-2 ring-white/70 dark:bg-slate-800 dark:ring-white/10"
                >
                  <CloccLogo class="h-full w-full" />
                </span>
              </div>
              <!-- conversación real (versión clara u oscura) -->
              <img
                src="/img/clocc/telegram-bot-claro.webp"
                :alt="t('tg.alt')"
                width="720"
                height="1164"
                loading="lazy"
                decoding="async"
                class="block w-full dark:hidden"
              />
              <img
                src="/img/clocc/telegram-bot.webp"
                :alt="t('tg.alt')"
                width="720"
                height="1164"
                loading="lazy"
                decoding="async"
                class="hidden w-full dark:block"
              />
              <!-- barra para escribir (flota sobre el chat, como en Telegram) -->
              <div class="relative -mt-8 px-2.5 pb-7 pt-8" aria-hidden="true">
                <div
                  class="absolute inset-0 bg-gradient-to-r from-[#63ab83] to-[#c7d0ac] [mask-image:linear-gradient(to_bottom,transparent,black_45%)] dark:from-[#0b0b10] dark:to-[#0b0b10]"
                ></div>
                <div class="relative flex items-center gap-2">
                  <span
                    class="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-slate-600 shadow-sm dark:bg-white/10 dark:text-white/80 dark:shadow-none"
                  >
                    <Paperclip class="h-4 w-4" />
                  </span>
                  <span
                    class="flex h-8 flex-1 items-center justify-between rounded-full bg-white/80 pl-3.5 pr-2.5 text-[12px] text-slate-400 shadow-sm dark:bg-white/10 dark:text-white/45 dark:shadow-none"
                  >
                    {{ t("tg.message") }}
                    <Smile class="h-4 w-4 text-slate-500 dark:text-white/55" />
                  </span>
                  <span
                    class="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-slate-600 shadow-sm dark:bg-white/10 dark:text-white/80 dark:shadow-none"
                  >
                    <Mic class="h-4 w-4" />
                  </span>
                </div>
              </div>
            </IPhoneFrame>
            <!-- chip: reporte entregado -->
            <div
              class="absolute -right-2 bottom-16 flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-xl shadow-slate-900/10 backdrop-blur-md sm:right-2 lg:-right-4 dark:border-white/10 dark:bg-slate-900/85"
              aria-hidden="true"
            >
              <span
                class="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              >
                <FileSpreadsheet class="h-4 w-4" />
              </span>
              <div class="leading-tight">
                <p class="text-xs font-semibold text-slate-900 dark:text-white">
                  {{ t("tg.chipTitle") }}
                </p>
                <p class="text-[11px] text-slate-500 dark:text-slate-400">
                  {{ t("tg.chipMeta") }}
                </p>
              </div>
            </div>
          </div>

          <!-- Texto y capacidades (sin tarjetas) -->
          <div>
            <h2
              class="text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
            >
              {{ t("tg.title1") }}
              <span
                class="bg-gradient-to-r from-[#26A5E4] to-green-500 bg-clip-text text-transparent"
                >{{ t("tg.title2") }}</span
              >
            </h2>
            <p
              class="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {{ t("tg.subtitle") }}
            </p>

            <div class="relative mt-10">
              <div
                class="pointer-events-none absolute bottom-7 left-[27px] top-7 border-l-2 border-dashed border-[#26A5E4]/25"
                aria-hidden="true"
              ></div>
              <ul class="relative space-y-7">
                <li
                  v-for="f in telegram"
                  :key="f.title"
                  class="flex items-start gap-5"
                >
                  <div
                    class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[#26A5E4]/25 bg-white shadow-sm dark:bg-slate-900"
                  >
                    <component :is="f.icon" class="h-6 w-6 text-[#26A5E4]" />
                  </div>
                  <div class="pt-1.5">
                    <h3 class="font-bold text-slate-900 dark:text-white">
                      {{ f.title }}
                    </h3>
                    <p
                      class="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400"
                    >
                      {{ f.desc }}
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CÓMO ENCAJA (relojes → agente → nube) ============ -->
    <section class="border-t border-slate-100 dark:border-slate-900">
      <div class="container mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div class="mx-auto mb-14 max-w-2xl text-center">
          <span
            class="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            {{ t("how.eyebrow") }}
          </span>
          <h2
            class="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
          >
            {{ t("how.title") }}
          </h2>
          <p class="mt-3 text-slate-500 dark:text-slate-400">
            {{ t("how.subtitle") }}
          </p>
        </div>

        <div class="relative grid gap-8 md:grid-cols-3">
          <!-- línea guía entre pasos (solo desktop) -->
          <div
            class="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-primary/25 md:block"
            aria-hidden="true"
          ></div>

          <div
            v-for="(s, i) in steps"
            :key="s.title"
            class="relative flex flex-col items-center text-center"
          >
            <div
              class="relative z-10 grid h-16 w-16 place-items-center rounded-2xl border border-primary/20 bg-white shadow-sm dark:bg-slate-900"
            >
              <component :is="s.icon" class="h-7 w-7 text-primary" />
              <span
                class="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-sky-500 to-green-500 text-xs font-bold text-white"
              >
                {{ i + 1 }}
              </span>
            </div>
            <h3 class="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              {{ s.title }}
            </h3>
            <p
              class="mt-2 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400"
            >
              {{ s.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CAPACIDADES ============ -->
    <section class="border-t border-slate-100 dark:border-slate-900">
      <div class="container mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div class="mx-auto mb-14 max-w-2xl text-center">
          <span
            class="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            {{ t("feat.eyebrow") }}
          </span>
          <h2
            class="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
          >
            {{ t("feat.title") }}
          </h2>
        </div>

        <!-- Mismo lenguaje que "Cómo encaja": sin tarjetas, ícono en mosaico -->
        <div class="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="f in features"
            :key="f.title"
            class="group flex flex-col items-center text-center"
          >
            <div
              class="grid h-16 w-16 place-items-center rounded-2xl border border-primary/20 bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-1 dark:bg-slate-900"
            >
              <component :is="f.icon" class="h-7 w-7 text-primary" />
            </div>
            <h3 class="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              {{ f.title }}
            </h3>
            <p
              class="mt-2 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400"
            >
              {{ f.desc }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CUMPLIMIENTO / AUDITORÍAS ============ -->
    <section class="border-t border-slate-100 dark:border-slate-900">
      <div class="container mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div class="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span
              class="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              {{ t("comply.eyebrow") }}
            </span>
            <h2
              class="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
            >
              {{ t("comply.title") }}
            </h2>
            <p
              class="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {{ t("comply.subtitle") }}
            </p>
          </div>

          <!-- Sin tarjetas: mosaicos unidos por una línea guía vertical -->
          <div class="relative">
            <div
              class="pointer-events-none absolute bottom-8 left-[31px] top-8 border-l-2 border-dashed border-primary/25"
              aria-hidden="true"
            ></div>
            <ul class="relative space-y-8">
              <li
                v-for="c in compliance"
                :key="c.text"
                class="flex items-center gap-5"
              >
                <div
                  class="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-primary/20 bg-white shadow-sm dark:bg-slate-900"
                >
                  <component :is="c.icon" class="h-7 w-7 text-primary" />
                </div>
                <p
                  class="text-base leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {{ c.text }}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <!-- Línea de refuerzo -->
        <div
          class="mt-12 flex flex-col items-center justify-center gap-3 text-sm text-slate-500 dark:text-slate-400 sm:flex-row"
        >
          <span class="inline-flex items-center gap-2">
            <MonitorSmartphone class="h-4 w-4 text-primary" />
            {{ t("comply.tagRemote") }}
          </span>
          <span class="hidden text-slate-300 dark:text-slate-700 sm:inline">·</span>
          <span class="inline-flex items-center gap-2">
            <Layers class="h-4 w-4 text-primary" /> {{ t("comply.tagMulti") }}
          </span>
        </div>
      </div>
    </section>

    <!-- ============ GUÍAS PRÁCTICAS (SEO cluster) ============ -->
    <section
      id="clocc-guias"
      class="border-t border-slate-100 dark:border-slate-900"
    >
      <div class="container mx-auto max-w-7xl px-4 py-16 lg:py-20">
        <div class="mx-auto mb-12 max-w-2xl text-center">
          <span
            class="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            {{ t("guides.eyebrow") }}
          </span>
          <h2
            class="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
          >
            {{ t("guides.title") }}
          </h2>
          <p class="mt-3 text-slate-500 dark:text-slate-400">
            {{ t("guides.subtitle") }}
          </p>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <NuxtLinkLocale
            v-for="g in guides"
            :key="g.slug"
            :to="`/guias/${g.slug}`"
            class="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div>
              <span
                class="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
              >
                {{ g.category }}
              </span>
              <h3
                class="mt-4 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-white"
              >
                {{ g.title }}
              </h3>
              <p
                class="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
              >
                {{ g.excerpt }}
              </p>
            </div>
            <span
              class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              {{ t("guides.read") }}
              <ArrowRight
                class="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </NuxtLinkLocale>
        </div>

        <div class="mt-8 text-center">
          <NuxtLinkLocale
            to="/guias"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            {{ t("guides.viewAll") }}
            <ArrowRight class="h-4 w-4" />
          </NuxtLinkLocale>
        </div>
      </div>
    </section>

    <!-- ============ PREGUNTAS FRECUENTES ============ -->
    <section
      id="clocc-faq"
      class="border-t border-slate-100 dark:border-slate-900"
    >
      <div class="container mx-auto max-w-3xl px-4 py-16 lg:py-20">
        <div class="mb-12 text-center">
          <span
            class="text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            {{ t("faq.eyebrow") }}
          </span>
          <h2
            class="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl"
          >
            {{ t("faq.title1") }}
            <span
              class="bg-gradient-to-r from-sky-500 to-green-500 bg-clip-text text-transparent"
              >{{ t("faq.title2") }}</span
            >
          </h2>
        </div>

        <div class="space-y-3">
          <details
            v-for="faq in faqs"
            :key="faq.q"
            class="group overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/50"
          >
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-slate-900 transition-colors hover:text-primary dark:text-white dark:hover:text-primary [&::-webkit-details-marker]:hidden"
            >
              {{ faq.q }}
              <ChevronDown
                class="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
              />
            </summary>
            <p
              class="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {{ faq.a }}
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <section class="container mx-auto max-w-7xl px-4 pb-20">
      <div
        class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 to-green-600 px-8 py-12 text-center text-white lg:px-16 lg:py-16"
      >
        <h2 class="text-2xl font-bold sm:text-3xl">
          {{ t("cta.title") }}
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-white/90">
          {{ t("cta.desc") }}
        </p>
        <NuxtLinkLocale
          to="/contacto"
          class="mt-7 inline-flex items-center gap-2 rounded-[5px] bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition-transform hover:-translate-y-0.5"
        >
          {{ t("cta.button") }}
          <ArrowRight class="h-4 w-4" />
        </NuxtLinkLocale>
      </div>
    </section>
  </div>
</template>

<i18n lang="json">
{
  "es": {
    "seo": {
      "title": "Clocc — Control de Asistencia, Jornada de 40 Horas, Relojes Checadores y NOM-035 · CODEGAHP",
      "description": "Clocc centraliza el registro electrónico de tus relojes checadores, controla la asistencia para la jornada de 40 horas laborales en oficina o home office con geocerca (NOM-037) y respalda el cumplimiento normativo y NOM-035, con asistente en Telegram.",
      "keywords": "Clocc, control de asistencia jornada de 40 horas, jornada laboral 40 horas México, cumplimiento normativo 40 horas, registro de relojes checadores, reloj checador en la nube, control de asistencia, NOM-035, NOM-037 teletrabajo, home office geocerca, registro electrónico de jornada laboral, horas extra, retardos, CODEGAHP",
      "ogTitle": "Clocc — Control de Asistencia, Jornada de 40 Horas y Cumplimiento Normativo · CODEGAHP",
      "ogDescription": "Conecta tus relojes checadores actuales, lleva el control de asistencia para la jornada de 40 horas y home office (NOM-037) y llega listo a auditorías y cumplimiento NOM-035.",
      "jsonLdDesc": "Clocc es el software de CODEGAHP para el registro electrónico de relojes checadores, control de asistencia para la jornada laboral de 40 horas, oficina o home office con geocerca (NOM-037), control de horas ordinarias y extra, vacaciones y evidencia lista para cumplimiento normativo y NOM-035 en México."
    },
    "hero": {
      "tagBefore": "Asistencia y cumplimiento normativo,",
      "tagHighlight": "sin cambiar tu infraestructura",
      "subtitle": "Conecta los relojes checadores que ya tienes, lleva el control de asistencia para la jornada de 40 horas en oficina o home office con geocerca y llega a cada auditoría —NOM-035, NOM-037 y STPS— con la evidencia lista y ordenada.",
      "ctaPrimary": "Ir al sitio",
      "ctaSecondary": "Hablar con el equipo",
      "points": {
        "p1": "Usa tus relojes checadores actuales",
        "p2": "Jornada de 40 horas y horas extra",
        "p3": "Cumplimiento NOM-035 y NOM-037",
        "p4": "Asistente en Telegram"
      }
    },
    "tg": {
      "title1": "Pregúntale a Clocc",
      "title2": "desde Telegram",
      "subtitle": "Consulta la asistencia de tu equipo y pide reportes en lenguaje natural, desde el chat que ya usas y sin abrir la computadora.",
      "bot": "bot",
      "message": "Mensaje",
      "alt": "Chat con el bot de Clocc en Telegram: explica lo que puede hacer y envía el reporte semanal en Excel",
      "chipTitle": "Reporte semanal en Excel",
      "chipMeta": "Enviado por el bot al chat",
      "f1": {
        "title": "Consulta a cualquier persona",
        "desc": "Días trabajados, faltas y retardos en el periodo que le pidas."
      },
      "f2": {
        "title": "Resumen de toda la plantilla",
        "desc": "Quién llegó primero, quién falta, horas acumuladas y horas extra."
      },
      "f3": {
        "title": "Reportes directo al chat",
        "desc": "En PDF, Excel o Word, de todo el equipo o de una sola persona."
      },
      "f4": {
        "title": "Solo tu información",
        "desc": "Lo vinculas con un enlace o un código QR y únicamente ve los datos de tu empresa."
      }
    },
    "how": {
      "eyebrow": "Se conecta a lo que ya tienes",
      "title": "Sin reemplazar tus relojes checadores",
      "subtitle": "Clocc centraliza el registro de tus relojes checadores actuales dentro de tu propia red; tú solo supervisas desde la nube.",
      "s1": {
        "title": "Tus relojes checadores de siempre",
        "desc": "Aprovecha los relojes checadores y lectores biométricos que ya tienes en planta. No compras equipo nuevo ni migras nada."
      },
      "s2": {
        "title": "Un agente en tu red",
        "desc": "Un agente ligero corre en tu mini PC o servidor local y recoge cada registro dentro de tu propia red."
      },
      "s3": {
        "title": "Consola en la nube",
        "desc": "Supervisas asistencia, expedientes y reportes desde cualquier lugar, con los datos de cada empresa aislados."
      }
    },
    "feat": {
      "eyebrow": "Todo en una sola cuenta",
      "title": "Lo que Clocc controla por ti",
      "f1": {
        "title": "Registro de asistencia",
        "desc": "Entradas y salidas desde tus relojes, con el registro formal de cada persona y su historial."
      },
      "f2": {
        "title": "Varias razones sociales",
        "desc": "Cada empresa con sus datos aislados. Un registro pertenece a quien emplea a la persona, no a quien compró el reloj."
      },
      "f3": {
        "title": "Home office con geocerca",
        "desc": "Registro remoto para quien trabaja desde casa, delimitado por una geocerca que tú defines en el mapa."
      },
      "f4": {
        "title": "Vacaciones y permisos",
        "desc": "Solicitud, autorización de RRHH con firma y comprobante en PDF que llega por correo a quien corresponde."
      },
      "f5": {
        "title": "Expediente del empleado",
        "desc": "Datos, adscripciones y la forma en que registra cada quien, ordenados en un solo lugar."
      },
      "f6": {
        "title": "Relojes y agentes al día",
        "desc": "El estado en línea o desconectado de cada reloj y agente, siempre visible para actuar a tiempo."
      }
    },
    "comply": {
      "eyebrow": "Cumplimiento normativo (Jornada de 40 h, NOM-035 y NOM-037)",
      "title": "Llega tranquilo a cada auditoría laboral",
      "subtitle": "Documenta electrónicamente jornadas de 40 horas, tiempo extra, descansos y trabajo remoto con geocerca para respaldar el cumplimiento normativo, la NOM-035, la NOM-037 y revisiones de la STPS.",
      "c1": "El acceso a puertas solo se abre dentro de la geocerca: el registro de home office (NOM-037) nunca desbloquea puertas físicas.",
      "c2": "Registro electrónico formal de jornadas de 40 horas, retardos y horas extra por persona y empresa, respaldo clave para la norma laboral y la NOM-035.",
      "c3": "Comprobantes de vacaciones, permisos firmados y evidencia ordenada, listos para presentar en una auditoría.",
      "tagRemote": "Gabinete o home office (NOM-037)",
      "tagMulti": "Datos aislados por empresa"
    },
    "guides": {
      "eyebrow": "Guías prácticas",
      "title": "Aprende más sobre jornada de 40 horas, relojes checadores, NOM-035 y NOM-037",
      "subtitle": "Recursos claros para implementar control de asistencia en la nube y respaldar tu cumplimiento normativo.",
      "read": "Leer guía",
      "viewAll": "Ver todas las guías"
    },
    "faq": {
      "eyebrow": "Preguntas frecuentes",
      "title1": "Dudas comunes sobre ",
      "title2": "Clocc",
      "q1": "¿Cómo funciona el registro de relojes checadores en Clocc?",
      "a1": "Un agente ligero se instala en un equipo o servidor dentro de tu red local y recoge automáticamente las checadas de tus relojes checadores para sincronizarlas en la nube. Así consultas entradas, salidas, retardos y horas extra en tiempo real sin cambiar tu hardware.",
      "q2": "¿Clocc ayuda a cumplir con la NOM-035 y la NOM-037?",
      "a2": "Sí. Clocc mantiene registros verificables de jornadas laborales, horas extra, faltas, vacaciones y permisos con autorización de RRHH —evidencia clave para gestionar cargas de trabajo bajo la NOM-035— y ofrece registro de home office delimitado por geocerca para respaldar el esquema de teletrabajo de la NOM-037.",
      "q3": "¿Tengo que cambiar mis relojes checadores actuales para usar Clocc?",
      "a3": "No. Clocc está diseñado para conectarse a los relojes checadores que ya tienes operando en tus oficinas o plantas, evitando compras innecesarias de equipo o migraciones complejas.",
      "q4": "¿Cómo funciona el registro de asistencia en home office?",
      "a4": "El colaborador registra su entrada y salida desde su teléfono dentro de la geocerca que tú defines en el mapa. El registro remoto queda documentado en su expediente, pero nunca abre puertas físicas ni accesos de planta.",
      "q5": "¿Puedo manejar varias razones sociales con los mismos relojes checadores?",
      "a5": "Sí. En Clocc cada razón social tiene sus datos y expedientes aislados: cada registro de asistencia pertenece a la empresa que emplea a la persona, sin mezclar reportes aunque compartan ubicación física o relojes checadores.",
      "q6": "¿Qué reportes genera Clocc y cómo se usan con Telegram?",
      "a6": "Puedes exportar reportes de asistencia, horas trabajadas, retardos, faltas y tiempo extra en Excel, PDF o Word desde la consola web o pidiéndoselos directamente en lenguaje natural al asistente de Clocc en Telegram.",
      "q7": "¿Clocc sirve para el control de asistencia de la jornada laboral de 40 horas?",
      "a7": "Sí. Clocc lleva el registro electrónico formal de entradas, salidas, horas ordinarias acumuladas y tiempo extra por trabajador y por empresa, ayudándote a cumplir con la normativa de la jornada de 40 horas y llegar con evidencia lista a cualquier inspección laboral."
    },
    "cta": {
      "title": "Ordena la asistencia de tu equipo con Clocc",
      "desc": "Cuéntanos cómo trabaja tu equipo y te mostramos cómo Clocc te ayuda a cumplir sin complicarte.",
      "button": "Solicitar una demo"
    }
  },
  "en": {
    "seo": {
      "title": "Clocc — 40-Hour Workweek Attendance, Time Clocks & NOM-035 Compliance · CODEGAHP",
      "description": "Clocc centralizes your existing time clocks, tracks attendance for Mexico's 40-hour workweek on-site or via geofenced home office (NOM-037), and delivers audit-ready evidence for labor compliance and NOM-035, with a Telegram assistant.",
      "keywords": "Clocc, 40-hour workweek attendance Mexico, labor compliance, time clock software, attendance tracking, cloud time clock, NOM-035, NOM-037 remote work, geofenced home office, overtime tracking, CODEGAHP",
      "ogTitle": "Clocc — 40-Hour Workweek Attendance & Labor Compliance · CODEGAHP",
      "ogDescription": "Connect your existing time clocks, track 40-hour workweek and geofenced home office attendance (NOM-037), and stay ready for audits and NOM-035 compliance.",
      "jsonLdDesc": "Clocc by CODEGAHP centralizes existing time clocks, electronic attendance tracking for Mexico's 40-hour workweek, geofenced home office (NOM-037), overtime, vacations and audit-ready evidence for NOM-035 labor compliance."
    },
    "hero": {
      "tagBefore": "Attendance and labor compliance,",
      "tagHighlight": "without changing your infrastructure",
      "subtitle": "Connect the time clocks you already have, track attendance for the 40-hour workweek on-site or from home with geofencing, and reach every audit — NOM-035, NOM-037 and labor inspections — with organized evidence.",
      "ctaPrimary": "Go to site",
      "ctaSecondary": "Talk to the team",
      "points": {
        "p1": "Works with your current time clocks",
        "p2": "40-hour workweek & overtime tracking",
        "p3": "NOM-035 & NOM-037 compliance",
        "p4": "Telegram assistant"
      }
    },
    "tg": {
      "title1": "Ask Clocc",
      "title2": "right from Telegram",
      "subtitle": "Check your team's attendance and request reports in plain language, from the chat you already use and without opening your computer.",
      "bot": "bot",
      "message": "Message",
      "alt": "Chat with the Clocc bot on Telegram: it explains what it can do and sends the weekly report in Excel",
      "chipTitle": "Weekly report in Excel",
      "chipMeta": "Sent by the bot to the chat",
      "f1": {
        "title": "Look up anyone",
        "desc": "Days worked, absences and late arrivals for any period you ask."
      },
      "f2": {
        "title": "Whole-team summary",
        "desc": "Who arrived first, who's missing, accumulated hours and overtime."
      },
      "f3": {
        "title": "Reports straight to the chat",
        "desc": "PDF, Excel or Word, for the whole team or a single person."
      },
      "f4": {
        "title": "Only your data",
        "desc": "Link it with a link or a QR code and it only sees your company's data."
      }
    },
    "how": {
      "eyebrow": "It connects to what you already have",
      "title": "Without replacing your equipment",
      "subtitle": "Clocc relies on your current time clocks and your own network; you just supervise.",
      "s1": {
        "title": "Your existing time clocks",
        "desc": "Use the time clocks and readers you already have on-site. No new hardware, no migration."
      },
      "s2": {
        "title": "An agent on your network",
        "desc": "A lightweight agent runs on your mini PC or local server and collects every record inside your own network."
      },
      "s3": {
        "title": "Cloud console",
        "desc": "Supervise attendance, employee files and reports from anywhere, with each company's data isolated."
      }
    },
    "feat": {
      "eyebrow": "Everything in a single account",
      "title": "What Clocc controls for you",
      "f1": {
        "title": "Attendance tracking",
        "desc": "Clock-ins and clock-outs from your time clocks, with a formal record and history for each person."
      },
      "f2": {
        "title": "Multiple legal entities",
        "desc": "Each company with its data isolated. A record belongs to whoever employs the person, not whoever bought the clock."
      },
      "f3": {
        "title": "Home office with geofencing",
        "desc": "Remote check-in for people working from home, bounded by a geofence you define on the map."
      },
      "f4": {
        "title": "Vacations and permits",
        "desc": "Request, HR approval with a signature, and a PDF receipt emailed to the right people."
      },
      "f5": {
        "title": "Employee file",
        "desc": "Data, assignments and how each person checks in, organized in a single place."
      },
      "f6": {
        "title": "Clocks and agents in sync",
        "desc": "The online or offline status of every clock and agent, always visible so you can act in time."
      }
    },
    "comply": {
      "eyebrow": "Labor compliance (40-hour week, NOM-035 & NOM-037)",
      "title": "Reach every labor audit with peace of mind",
      "subtitle": "Electronically document 40-hour workweeks, overtime, rest days and geofenced remote work to support labor compliance, NOM-035, NOM-037 and inspections.",
      "c1": "Door access only opens inside the geofence: a home-office check-in (NOM-037) never unlocks physical doors.",
      "c2": "Formal electronic logs of 40-hour shifts, lateness and overtime per person and company, supporting labor reform and NOM-035 compliance.",
      "c3": "Signed leave receipts and organized evidence, ready to present in an audit.",
      "tagRemote": "On-site or home office (NOM-037)",
      "tagMulti": "Data isolated per company"
    },
    "guides": {
      "eyebrow": "Practical guides",
      "title": "Learn more about the 40-hour workweek, time clocks, NOM-035 and NOM-037",
      "subtitle": "Clear guides to run cloud attendance tracking and keep your team ready for labor compliance.",
      "read": "Read guide",
      "viewAll": "View all guides"
    },
    "faq": {
      "eyebrow": "Frequently asked questions",
      "title1": "Common questions about ",
      "title2": "Clocc",
      "q1": "How does time clock tracking work in Clocc?",
      "a1": "A lightweight agent runs on a computer or server inside your local network and automatically collects check-ins from your time clocks to sync them to the cloud, giving you real-time visibility into attendance, tardiness and overtime.",
      "q2": "Does Clocc help with NOM-035 and NOM-037 compliance?",
      "a2": "Yes. Clocc keeps verifiable records of shifts, overtime, absences, vacations and HR-approved permits — key evidence for workload control under NOM-035 — and provides geofenced remote check-in to back up NOM-037 telework policies.",
      "q3": "Do I need to replace my current time clocks to use Clocc?",
      "a3": "No. Clocc connects to the time clocks you already operate on-site, so you avoid buying new hardware or running complex migrations.",
      "q4": "How does home-office attendance work?",
      "a4": "Employees clock in and out from their phone within a geofence you set on the map. Remote check-ins are logged in their record without ever unlocking physical office doors.",
      "q5": "Can I manage multiple legal entities with the same time clocks?",
      "a5": "Yes. Each legal entity has isolated data and employee files: every attendance record belongs to the employing company, keeping reports separate even when sharing a site or time clocks.",
      "q6": "What reports does Clocc generate and how does Telegram work?",
      "a6": "You can export attendance, hours worked, tardiness, absences and overtime in Excel, PDF or Word from the web console or by asking Clocc's Telegram bot in plain language.",
      "q7": "Does Clocc help with Mexico's 40-hour workweek attendance compliance?",
      "a7": "Yes. Clocc keeps formal electronic records of clock-ins, clock-outs, accumulated regular hours and overtime per employee and company, giving you audit-ready compliance evidence for the 40-hour workweek."
    },
    "cta": {
      "title": "Get your team's attendance in order with Clocc",
      "desc": "Tell us how your team works and we'll show you how Clocc helps you stay compliant without the hassle.",
      "button": "Request a demo"
    }
  }
}
</i18n>
