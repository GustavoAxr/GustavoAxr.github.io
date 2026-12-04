<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ShieldCheck,
} from "lucide-vue-next";
import {
  CLOCC_GUIDES,
  getCloccGuideBySlug,
  type GuideLocale,
} from "@/lib/cloccGuides";

const route = useRoute();
const { t, locale } = useI18n({ useScope: "local" });
const lang = computed<GuideLocale>(() => (locale.value === "en" ? "en" : "es"));

const slug = computed(() => String(route.params.slug || ""));
const guide = computed(() => getCloccGuideBySlug(slug.value));

if (!guide.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Guide not found",
  });
}

const copy = computed(() => guide.value!.copy[lang.value]);

const relatedGuides = computed(() =>
  CLOCC_GUIDES.filter((g) => g.slug !== slug.value).map((g) => ({
    slug: g.slug,
    ...g.copy[lang.value],
  })),
);

const pageUrl = computed(() =>
  lang.value === "en"
    ? `https://codegahp.com/en/guias/${slug.value}`
    : `https://codegahp.com/guias/${slug.value}`,
);

useSeoMeta({
  title: () => copy.value.seoTitle,
  description: () => copy.value.description,
  keywords: () => copy.value.keywords,
  ogType: "article",
  ogTitle: () => copy.value.seoTitle,
  ogDescription: () => copy.value.description,
  ogImage: () => guide.value!.image,
  articlePublishedTime: () => guide.value!.publishedAt,
  articleModifiedTime: () => guide.value!.updatedAt,
  twitterTitle: () => copy.value.seoTitle,
  twitterDescription: () => copy.value.description,
  twitterImage: () => guide.value!.image,
});

useHead(() => ({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: copy.value.title,
        description: copy.value.description,
        image: guide.value!.image,
        datePublished: guide.value!.publishedAt,
        dateModified: guide.value!.updatedAt,
        inLanguage: lang.value === "en" ? "en-US" : "es-MX",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl.value,
        },
        author: {
          "@type": "Organization",
          name: "CODEGAHP",
          url: "https://codegahp.com",
        },
        publisher: {
          "@type": "Organization",
          name: "CODEGAHP",
          url: "https://codegahp.com",
          logo: {
            "@type": "ImageObject",
            url: "https://codegahp.com/icon-512.png",
          },
        },
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "CODEGAHP",
            item:
              lang.value === "en"
                ? "https://codegahp.com/en"
                : "https://codegahp.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t("breadcrumb.guides"),
            item:
              lang.value === "en"
                ? "https://codegahp.com/en/guias"
                : "https://codegahp.com/guias",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: copy.value.title,
            item: pageUrl.value,
          },
        ],
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: copy.value.faqs.map((item) => ({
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
</script>

<template>
  <article class="min-h-screen bg-white dark:bg-slate-950">
    <!-- Cabecera del artículo -->
    <header class="border-b border-slate-100 dark:border-slate-900">
      <div class="container mx-auto max-w-3xl px-4 pb-12 pt-28 lg:pt-32">
        <nav
          aria-label="Breadcrumb"
          class="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <NuxtLinkLocale
            to="/guias"
            class="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            <ArrowLeft class="h-3.5 w-3.5" />
            {{ t("breadcrumb.allGuides") }}
          </NuxtLinkLocale>
          <span aria-hidden="true">/</span>
          <NuxtLinkLocale to="/servicios/clocc" class="hover:text-primary">
            Clocc
          </NuxtLinkLocale>
        </nav>

        <div class="flex flex-wrap items-center gap-3 text-xs">
          <span
            class="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary"
          >
            {{ copy.category }}
          </span>
          <span
            class="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400"
          >
            <Clock class="h-3.5 w-3.5" />
            {{ copy.readingTime }}
          </span>
        </div>

        <h1
          class="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          {{ copy.title }}
        </h1>

        <p
          class="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300"
        >
          {{ copy.intro }}
        </p>
      </div>
    </header>

    <!-- Cuerpo -->
    <div class="container mx-auto max-w-3xl px-4 py-12 lg:py-16">
      <!-- Puntos clave -->
      <aside
        class="rounded-2xl border border-primary/20 bg-slate-50 p-6 dark:bg-slate-900/60"
      >
        <p
          class="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"
        >
          <ShieldCheck class="h-4 w-4 text-primary" />
          {{ copy.keyTakeawaysTitle }}
        </p>
        <ul class="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
          <li
            v-for="point in copy.keyTakeaways"
            :key="point"
            class="flex items-start gap-2.5"
          >
            <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{{ point }}</span>
          </li>
        </ul>
      </aside>

      <!-- Secciones -->
      <div class="mt-12 space-y-12">
        <section
          v-for="sec in copy.sections"
          :id="sec.id"
          :key="sec.id"
          class="scroll-mt-24"
        >
          <h2
            class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            {{ sec.heading }}
          </h2>
          <p
            v-for="p in sec.paragraphs"
            :key="p"
            class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300"
          >
            {{ p }}
          </p>

          <ul
            v-if="sec.bullets?.length"
            class="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <li
              v-for="b in sec.bullets"
              :key="b"
              class="flex items-start gap-2.5"
            >
              <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{{ b }}</span>
            </li>
          </ul>

          <div
            v-if="sec.callout"
            class="mt-6 rounded-xl border-l-4 border-primary bg-primary/5 p-5 dark:bg-primary/10"
          >
            <p class="text-sm font-bold text-slate-900 dark:text-white">
              {{ sec.callout.title }}
            </p>
            <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {{ sec.callout.body }}
            </p>
          </div>
        </section>
      </div>

      <!-- FAQs de la guía -->
      <section class="mt-16 border-t border-slate-100 pt-12 dark:border-slate-900">
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          {{ t("faqHeading") }}
        </h2>
        <div class="mt-6 space-y-3">
          <details
            v-for="faq in copy.faqs"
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
      </section>

      <!-- CTA directo a Clocc -->
      <section class="mt-16">
        <div
          class="rounded-3xl bg-gradient-to-br from-sky-600 to-green-600 px-8 py-10 text-white sm:px-10"
        >
          <h2 class="text-2xl font-bold">{{ copy.ctaTitle }}</h2>
          <p class="mt-2.5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            {{ copy.ctaDesc }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <NuxtLinkLocale
              to="/servicios/clocc"
              class="inline-flex items-center gap-2 rounded-[5px] bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-transform hover:-translate-y-0.5"
            >
              {{ t("cta.viewClocc") }}
              <ArrowRight class="h-4 w-4" />
            </NuxtLinkLocale>
            <NuxtLinkLocale
              to="/contacto"
              class="inline-flex items-center gap-2 rounded-[5px] border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {{ t("cta.demo") }}
            </NuxtLinkLocale>
          </div>
        </div>
      </section>

      <!-- Guías relacionadas -->
      <section class="mt-14 border-t border-slate-100 pt-12 dark:border-slate-900">
        <h2 class="text-lg font-bold text-slate-900 dark:text-white">
          {{ t("relatedHeading") }}
        </h2>
        <div class="mt-5 grid gap-5 sm:grid-cols-2">
          <NuxtLinkLocale
            v-for="rel in relatedGuides"
            :key="rel.slug"
            :to="`/guias/${rel.slug}`"
            class="group rounded-xl border border-slate-200 p-5 transition-colors hover:border-primary/40 dark:border-slate-800"
          >
            <span class="text-xs font-semibold text-primary">
              {{ rel.category }}
            </span>
            <p
              class="mt-2 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary dark:text-white"
            >
              {{ rel.title }}
            </p>
          </NuxtLinkLocale>
        </div>
      </section>
    </div>
  </article>
</template>

<i18n lang="json">
{
  "es": {
    "breadcrumb": {
      "guides": "Guías",
      "allGuides": "Todas las guías"
    },
    "faqHeading": "Preguntas frecuentes",
    "cta": {
      "viewClocc": "Conoce Clocc",
      "demo": "Solicitar una demo"
    },
    "relatedHeading": "Otras guías sobre Clocc y cumplimiento"
  },
  "en": {
    "breadcrumb": {
      "guides": "Guides",
      "allGuides": "All guides"
    },
    "faqHeading": "Frequently asked questions",
    "cta": {
      "viewClocc": "Meet Clocc",
      "demo": "Request a demo"
    },
    "relatedHeading": "More guides on Clocc and compliance"
  }
}
</i18n>
