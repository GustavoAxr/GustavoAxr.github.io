<script setup lang="ts">
// Aviso de privacidad de Lidia. Play Store y App Store piden una liga pública;
// el texto es el mismo de la app (Ajustes → Acerca de Lidia → Aviso de
// privacidad, aviso_de_privacidad_screen.dart): si uno cambia, cambia el otro
// con su fecha. Sólo en español: es el aviso legal (LFPDPPP) y en inglés el
// sitio cae al español.
const { t } = useI18n({ useScope: "local" });

definePageMeta({
  title: "Aviso de privacidad de Lidia",
});

useSeoMeta({
  title: () => t("seo.title"),
  description: () => t("seo.description"),
});

// Por sección: párrafos antes de la lista, renglones de la lista y párrafos
// después (los textos viven en el bloque <i18n>).
const secciones: [number, number, number][] = [
  [1, 0, 0],
  [0, 6, 1],
  [1, 5, 1],
  [1, 2, 1],
  [3, 0, 0],
  [2, 0, 0],
  [1, 0, 0],
];
const rango = (n: number) => Array.from({ length: n }, (_, i) => i);
</script>

<template>
  <div class="min-h-screen py-24 lg:py-32">
    <div class="container mx-auto px-4 max-w-4xl">
      <!-- Header -->
      <div class="text-center mb-12">
        <span
          class="inline-block text-primary font-semibold text-sm uppercase tracking-widest mb-4"
        >
          {{ t("badge") }}
        </span>
        <h1
          class="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6"
        >
          {{ t("title.lead") }} <span class="text-primary underline underline-offset-2">{{ t("title.highlight") }}</span>
        </h1>
        <p class="text-slate-500 dark:text-slate-400">
          {{ t("lastUpdated") }}
        </p>
      </div>

      <!-- Content -->
      <div
        class="prose prose-slate dark:prose-invert max-w-none bg-white dark:bg-slate-900 rounded-2xl p-8 lg:p-12 shadow-lg border border-slate-200 dark:border-slate-800"
      >
        <template v-for="([antes, lista, despues], s) in secciones" :key="s">
          <h2>{{ s + 1 }}. {{ t(`sections.${s}.title`) }}</h2>
          <p v-for="i in rango(antes)" :key="`a${i}`">
            {{ t(`sections.${s}.before.${i}`) }}
          </p>
          <ul v-if="lista">
            <li v-for="i in rango(lista)" :key="i">
              {{ t(`sections.${s}.items.${i}`) }}
            </li>
          </ul>
          <p v-for="i in rango(despues)" :key="`d${i}`">
            {{ t(`sections.${s}.after.${i}`) }}
          </p>
        </template>
      </div>

      <!-- Back Link -->
      <div class="text-center mt-8">
        <NuxtLinkLocale
          to="/servicios/lidia"
          class="inline-flex items-center gap-2 text-primary hover:underline"
        >
          {{ t("back") }}
        </NuxtLinkLocale>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prose h2 {
  @apply text-slate-900 dark:text-white text-xl font-bold mt-8 mb-4;
}

.prose p {
  @apply text-slate-600 dark:text-slate-400 mb-4 leading-relaxed;
}

.prose ul {
  @apply list-disc pl-6 text-slate-600 dark:text-slate-400 mb-4 space-y-2;
}
</style>

<i18n lang="json">
{
  "es": {
    "seo": {
      "title": "Aviso de privacidad de Lidia - CODEGAHP",
      "description": "Qué datos trata Lidia, para qué, con quién se comparten y cómo ejercer tus derechos ARCO."
    },
    "badge": "Lidia",
    "title": {
      "lead": "Aviso de privacidad de",
      "highlight": "Lidia"
    },
    "lastUpdated": "Última actualización: 15 de diciembre de 2026",
    "sections": [
      {
        "title": "Quién es responsable de tus datos",
        "before": [
          "Codegahp, con domicilio en Carretera del Golfo s/n, Atasta, Carmen, Campeche, México, es responsable del tratamiento de los datos personales que nos proporcionas al usar Lidia, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares."
        ]
      },
      {
        "title": "Qué datos tratamos",
        "items": [
          "Identificación y contacto: nombre, apellidos, correo electrónico, teléfono y contraseña (se guarda transformada, nunca legible).",
          "De tu unidad de producción: clave UPP, nombre y domicilio del predio, localidad, municipio, ubicación GPS, y CURP y clave de elector del titular cuando los capturas.",
          "Patrimoniales: tu inventario de ganado, fierros, vehículos y sus placas, y los precios y condiciones de tus compraventas.",
          "Fotografías de evidencia (animales, aretes, cédulas SINIIGA, documentos de propiedad, guías) con la fecha, hora y ubicación en que se tomaron.",
          "De personas que tú registras: veterinarios (nombre, cédula profesional, teléfono y correo), choferes (nombre y licencia) y contrapartes de una compraventa. Al capturarlos confirmas que cuentas con su autorización.",
          "Del dispositivo: identificador y nombre del teléfono, dirección IP, token para enviarte notificaciones y reportes técnicos de errores."
        ],
        "after": ["No tratamos datos personales sensibles."]
      },
      {
        "title": "Para qué los usamos",
        "before": ["Finalidades necesarias para darte el servicio:"],
        "items": [
          "Crear y administrar tu cuenta y mantenerla segura (sesiones por dispositivo, detección de accesos indebidos).",
          "Llevar la trazabilidad de tu ganado (inventario, sanidad, reproducción, movilizaciones y ventas) conforme a la NOM-001-SAG/GAN-2015, y sincronizarla entre tus dispositivos.",
          "Realizar compraventas con otros productores: la contraparte ve los datos de la operación.",
          "Enviar y recibir alertas de robo de ganado en tu municipio, con los datos que tú decidas compartir en cada reporte.",
          "Darte soporte cuando nos escribes."
        ],
        "after": [
          "Finalidad adicional, a la que puedes negarte sin perder el servicio: mejorar Lidia a partir de los reportes técnicos de errores. Para negarte, escríbenos a soporte{'@'}codegahp.com."
        ]
      },
      {
        "title": "Con quién los compartimos",
        "before": [
          "No vendemos tus datos ni los compartimos sin tu consentimiento, salvo:"
        ],
        "items": [
          "Con autoridades competentes, cuando una ley o una orden fundada lo exija.",
          "Con la contraparte de una compraventa que tú inicias o aceptas, y con los productores de tu municipio en una alerta de robo que tú publicas, sólo con lo necesario para ello."
        ],
        "after": [
          "Para operar nos apoyamos en proveedores que tratan los datos sólo por nuestra cuenta y bajo nuestras instrucciones: alojamiento de servidores, almacenamiento de fotografías, envío de notificaciones y correos, reporte de errores y mapas. Algunos pueden estar fuera de México."
        ]
      },
      {
        "title": "Tus derechos (ARCO) y cómo ejercerlos",
        "before": [
          "Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso, así como revocar tu consentimiento o limitar su uso o divulgación. Tu nombre, correo y teléfono los puedes corregir tú mismo en Perfil → Mis datos, y tu cuenta la puedes borrar tú mismo en Perfil → Borrar mi cuenta (también sin la app: codegahp.com/lidia/eliminar-cuenta).",
          "Para todo lo demás, o si no puedes entrar a la app, escribe a soporte{'@'}codegahp.com con el asunto \"Derechos ARCO\", desde el correo de tu cuenta. Indica tu nombre, qué derecho quieres ejercer y sobre qué datos. Podemos pedirte confirmar tu identidad. Te responderemos en un máximo de 20 días hábiles.",
          "Al pedir que se borre tu cuenta se cierra tu sesión y la cuenta se desactiva; tienes 30 días para arrepentirte entrando de nuevo. Después borramos tus datos, salvo los que una ley nos obligue a conservar, el historial de animales que, por una venta, ya pertenecen a otro productor, y las compraventas y movilizaciones que hiciste con otras personas: también son su historial (su comprobante dice quién le vendió) y se conservan con tu nombre."
        ]
      },
      {
        "title": "Ubicación, almacenamiento y seguridad",
        "before": [
          "Lidia no usa cookies ni publicidad. Guarda tu información en el teléfono para funcionar sin señal: los registros van cifrados y las fotos y archivos que exportas quedan en el espacio privado de la app. Todo viaja a nuestros servidores por conexión cifrada.",
          "La ubicación sólo se usa, con tu permiso, al tomar fotos de evidencia, al capturar potreros y para ubicar tu predio."
        ]
      },
      {
        "title": "Cambios a este aviso",
        "before": [
          "Cualquier cambio se publicará en la app (Ajustes → Acerca de Lidia → Aviso de privacidad) y en esta página, con su fecha de actualización."
        ]
      }
    ],
    "back": "← Volver a Lidia"
  }
}
</i18n>
