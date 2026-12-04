export type GuideLocale = "es" | "en";

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideCopy {
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  category: string;
  readingTime: string;
  excerpt: string;
  intro: string;
  keyTakeawaysTitle: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs: GuideFaq[];
  ctaTitle: string;
  ctaDesc: string;
}

export interface CloccGuide {
  slug: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  copy: Record<GuideLocale, GuideCopy>;
}

export const CLOCC_GUIDES: CloccGuide[] = [
  {
    slug: "relojes-checadores-en-la-nube",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    image: "https://codegahp.com/img/clocc/panel-claro.webp",
    copy: {
      es: {
        title: "Cómo conectar tus relojes checadores a la nube sin cambiar de equipo",
        seoTitle:
          "Cómo conectar relojes checadores a la nube sin cambiar equipo — Clocc · CODEGAHP",
        description:
          "Guía práctica para centralizar el registro de tus relojes checadores en la nube con un agente local, gestionar varias razones sociales y obtener reportes al instante con Clocc.",
        keywords:
          "registro de relojes checadores, conectar reloj checador a la nube, software para reloj checador, reloj checador biométrico nube, control de asistencia México, Clocc, CODEGAHP",
        category: "Relojes checadores",
        readingTime: "5 min de lectura",
        excerpt:
          "Aprovecha los relojes checadores que ya operan en tus oficinas o plantas y lleva cada checada a una consola en la nube sin comprar hardware nuevo.",
        intro:
          "Muchas empresas en México ya tienen relojes checadores instalados en sus oficinas o plantas, pero siguen bajando registros por USB o peleando con software local que solo corre en una computadora. Conectar esos mismos relojes checadores a la nube permite centralizar la asistencia en tiempo real sin reemplazar tu infraestructura.",
        keyTakeawaysTitle: "Lo más importante de esta guía",
        keyTakeaways: [
          "No necesitas desechar tus relojes checadores actuales ni migrar huellas o tarjetas de todo el personal.",
          "Un agente ligero en tu red local recoge las checadas y las sincroniza de forma segura con la nube.",
          "Puedes separar registros por razón social aunque varias empresas compartan la misma oficina o reloj checador.",
          "Recursos Humanos consulta entradas, retardos, faltas y horas extra desde la web o directo por Telegram.",
        ],
        sections: [
          {
            id: "problema-actual",
            heading: "El problema clásico de los relojes checadores locales",
            paragraphs: [
              "Cuando cada sucursal o planta opera con un reloj checador aislado, el cierre de quincena se vuelve manual: alguien tiene que descargar archivos por USB, cruzar incidencias en hojas de cálculo y revisar a mano retardos, faltas y tiempo extra.",
              "Además, si un reloj se desconecta de la red o deja de registrar eventos, muchas veces el equipo de RRHH se entera días después, justo cuando ya toca calcular nómina o atender una auditoría.",
            ],
            bullets: [
              "Descargas manuales por USB o software instalado en una sola PC.",
              "Archivos de Excel duplicados y propensos a errores humanos.",
              "Falta de visibilidad en tiempo real cuando un reloj queda fuera de línea.",
              "Complicaciones cuando varias razones sociales comparten instalaciones.",
            ],
          },
          {
            id: "arquitectura-agente",
            heading: "Cómo funciona el esquema relojes → agente local → nube",
            paragraphs: [
              "En lugar de pedirte que compres relojes nuevos, un sistema moderno como Clocc coloca un agente ligero dentro de tu propia red local (en una mini PC o servidor existente). Ese agente se comunica con tus relojes checadores y envía cada evento a la consola en la nube.",
              "De esta forma tu infraestructura física permanece intacta, el personal sigue checando exactamente como ya está acostumbrado y tu área de RRHH gana control centralizado desde cualquier lugar.",
            ],
            callout: {
              title: "Monitoreo constante de tus equipos",
              body: "Clocc muestra el estado en línea o desconectado de cada reloj checador y cada agente local para que puedas actuar de inmediato si hay un corte de luz o de red.",
            },
          },
          {
            id: "varias-razones-sociales",
            heading: "Varias razones sociales con los mismos relojes checadores",
            paragraphs: [
              "Un caso muy común en grupos empresariales es tener personal de distintas razones sociales entrando por la misma puerta y checando en el mismo dispositivo. En software tradicional, eso obliga a separar archivos manualmente cada quincena.",
              "Con Clocc, los datos viven aislados por empresa: cada registro pertenece a la razón social que emplea a la persona, no a quien compró el reloj checador.",
            ],
          },
          {
            id: "reportes-telegram",
            heading: "Reportes listos en Excel, PDF o directo en Telegram",
            paragraphs: [
              "Una vez que tus relojes checadores sincronizan en la nube, consultar la asistencia deja de depender de estar frente a una computadora. Puedes generar reportes de horas trabajadas, retardos, faltas y tiempo extra en Excel, PDF o Word, o pedírselos en lenguaje natural al asistente de Clocc en Telegram.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Se pierde el historial o las huellas al conectar mis relojes checadores a Clocc?",
            a: "No. Los empleados continúan registrando su entrada y salida en los mismos relojes checadores sin volver a dar de alta huellas ni tarjetas; el agente simplemente sincroniza los registros hacia la nube.",
          },
          {
            q: "¿Qué pasa si se cae el internet en la oficina o planta?",
            a: "Los relojes checadores siguen guardando las checadas de forma local y, en cuanto vuelve la conexión, el agente sincroniza los registros pendientes automáticamente sin pérdida de datos.",
          },
          {
            q: "¿Puedo combinar relojes checadores físicos con empleados en home office?",
            a: "Sí. Clocc unifica en la misma consola las checadas de tus relojes físicos y el registro remoto con geocerca para personal en teletrabajo.",
          },
        ],
        ctaTitle: "Centraliza tus relojes checadores hoy con Clocc",
        ctaDesc:
          "Conecta los equipos que ya tienes, supervisa varias razones sociales y recibe reportes listos para nómina y auditorías.",
      },
      en: {
        title: "How to connect your existing time clocks to the cloud without replacing hardware",
        seoTitle:
          "Connect Existing Time Clocks to the Cloud Without Replacing Hardware — Clocc · CODEGAHP",
        description:
          "Practical guide to centralizing your existing time clocks in the cloud with a local agent, managing multiple legal entities and getting instant reports with Clocc.",
        keywords:
          "cloud time clock software, connect existing time clocks, biometric time clock cloud, attendance tracking Mexico, Clocc, CODEGAHP",
        category: "Time clocks",
        readingTime: "5 min read",
        excerpt:
          "Keep the time clocks already running at your offices or plants and bring every punch into a single cloud console with zero new hardware.",
        intro:
          "Many companies already have biometric or RFID time clocks installed on-site, yet still export logs via USB or rely on single-PC desktop software. Connecting those existing time clocks to the cloud gives HR real-time attendance visibility without replacing infrastructure.",
        keyTakeawaysTitle: "Key takeaways",
        keyTakeaways: [
          "Keep your current time clocks—no new hardware purchases or re-enrolling employees.",
          "A lightweight agent on your local network collects punches and syncs them securely to the cloud.",
          "Keep data isolated per legal entity even when multiple companies share the same building or clock.",
          "Query attendance, tardiness, absences and overtime from the web console or directly in Telegram.",
        ],
        sections: [
          {
            id: "problema-actual",
            heading: "The common bottleneck of isolated time clocks",
            paragraphs: [
              "When each branch runs an isolated time clock, payroll week turns into manual work: exporting files over USB, reconciling spreadsheets and checking late arrivals and overtime by hand.",
              "Worse still, if a clock drops offline, HR often finds out days later—right when payroll or an audit is due.",
            ],
            bullets: [
              "Manual USB exports or legacy software tied to one computer.",
              "Duplicated spreadsheets prone to copy-paste errors.",
              "No visibility when a clock or site goes offline.",
              "Friction when multiple legal entities share a single facility.",
            ],
          },
          {
            id: "arquitectura-agente",
            heading: "How the clocks → local agent → cloud setup works",
            paragraphs: [
              "Instead of forcing a hardware refresh, Clocc runs a lightweight agent inside your local network (on a mini PC or existing server) that reads punches from your time clocks and syncs them to the cloud console.",
              "Employees keep clocking in the exact same way while HR gains centralized, real-time control from anywhere.",
            ],
            callout: {
              title: "Live device health monitoring",
              body: "Clocc shows the online or offline status of every time clock and local agent so your team can respond immediately to power or network interruptions.",
            },
          },
          {
            id: "varias-razones-sociales",
            heading: "Multiple legal entities on the same time clocks",
            paragraphs: [
              "In corporate groups, employees from different legal entities often walk through the same entrance and use the same clock. Clocc isolates records by employing entity so reports stay clean and audit-ready automatically.",
            ],
          },
          {
            id: "reportes-telegram",
            heading: "Instant Excel, PDF or Telegram reports",
            paragraphs: [
              "Once your time clocks sync to the cloud, you can export attendance, hours worked, absences and overtime in Excel, PDF or Word—or simply ask Clocc's Telegram assistant in plain language.",
            ],
          },
        ],
        faqs: [
          {
            q: "Do we lose existing fingerprints or history when connecting clocks to Clocc?",
            a: "No. Employees keep using the same time clocks without re-enrollment; the local agent simply reads and syncs attendance events to the cloud.",
          },
          {
            q: "What happens if the office internet goes down?",
            a: "Your time clocks keep storing punches locally and the agent automatically syncs pending records once connectivity returns.",
          },
          {
            q: "Can we combine physical time clocks with remote employees?",
            a: "Yes. Clocc brings physical time clock punches and geofenced home-office check-ins together in one console.",
          },
        ],
        ctaTitle: "Centralize your time clocks with Clocc",
        ctaDesc:
          "Connect the hardware you already own, isolate multiple legal entities and deliver audit-ready reports.",
      },
    },
  },
  {
    slug: "nom-035-control-de-asistencia",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    image: "https://codegahp.com/img/clocc/panel-claro.webp",
    copy: {
      es: {
        title: "NOM-035 y control de asistencia: cómo respaldar jornadas y horas extra en auditorías",
        seoTitle:
          "NOM-035 y Control de Asistencia: Evidencia de Jornadas y Horas Extra — Clocc · CODEGAHP",
        description:
          "Descubre cómo un registro formal de asistencia, jornadas, horas extra, vacaciones y permisos con Clocc respalda el cumplimiento de la NOM-035 y auditorías de la STPS.",
        keywords:
          "NOM-035 control de asistencia, NOM-035 jornadas laborales, horas extra NOM-035, auditoría STPS asistencia, evidencia NOM-035 México, Clocc, CODEGAHP",
        category: "Cumplimiento NOM-035",
        readingTime: "6 min de lectura",
        excerpt:
          "Las jornadas extensas y la falta de descansos son factores clave en la NOM-035. Aprende qué evidencia documental conviene mantener al día con tu control de asistencia.",
        intro:
          "La NOM-035-STPS-2018 obliga a los centros de trabajo en México a identificar, analizar y prevenir factores de riesgo psicosocial. Entre los puntos más revisados están las cargas de trabajo, las jornadas laborales extensas y el respeto a los tiempos de descanso y vacaciones. Contar con un control de asistencia formal y verificable es una base práctica para demostrar orden y prevención.",
        keyTakeawaysTitle: "Qué debes documentar para llegar tranquilo a una revisión",
        keyTakeaways: [
          "Historial formal de entradas, salidas y duración real de cada jornada por trabajador.",
          "Detección temprana de horas extra recurrentes para prevenir sobrecarga laboral (factor de riesgo en la NOM-035).",
          "Control documentado de vacaciones, incapacidades y permisos con autorización de RRHH y comprobante en PDF.",
          "Reportes separados por razón social y listos para entregar en una inspección laboral.",
        ],
        sections: [
          {
            id: "relacion-nom035",
            heading: "¿Qué relación tiene el control de asistencia con la NOM-035?",
            paragraphs: [
              "Uno de los dominios evaluados por la NOM-035 es precisamente la jornada de trabajo y la interferencia en la relación trabajo-familia. Cuando una empresa no tiene visibilidad real de cuántas horas trabaja su equipo, es fácil que ciertas áreas acumulen tiempo extra constante sin que dirección o RRHH lo detecten a tiempo.",
              "Tener registros ordenados de asistencia no sustituye las encuestas ni la política de prevención psicosocial, pero sí te da evidencia objetiva de que las jornadas se miden, se controlan y se respetan los descansos.",
            ],
            bullets: [
              "Visibilidad inmediata de jornadas prolongadas o turnos sin descanso suficiente.",
              "Trazabilidad de horas extra acumuladas por persona, área o periodo.",
              "Respaldo documental de vacaciones disfrutadas y permisos autorizados.",
            ],
          },
          {
            id: "evidencia-auditoria",
            heading: "Evidencia ordenada frente a inspecciones laborales",
            paragraphs: [
              "En una revisión de la STPS o auditoría interna, el mayor problema suele ser dispersión: checadas en un reloj local, permisos autorizados por WhatsApp y vacaciones anotadas en correos sueltos.",
              "Clocc reúne todo en un mismo expediente por colaborador: entradas y salidas de tus relojes checadores (o home office), solicitudes de vacaciones y permisos con firma de autorización de RRHH, y comprobantes automáticos en PDF enviados por correo.",
            ],
            callout: {
              title: "Evidencia lista en segundos",
              body: "En lugar de armar carpetas de último minuto, exporta el historial formal por empleado o por razón social en Excel, PDF o Word cuando lo necesites.",
            },
          },
          {
            id: "prevencion-sobrecarga",
            heading: "Cómo usar los reportes para prevenir sobrecarga laboral",
            paragraphs: [
              "Con resúmenes semanales de horas acumuladas y tiempo extra —que incluso puedes pedirle al bot de Clocc en Telegram—, los líderes de área identifican rápido qué puestos están saturados antes de que el problema escale a rotación, ausentismo o incumplimientos de la NOM-035.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Clocc sustituye los cuestionarios de la NOM-035?",
            a: "No. Los cuestionarios y la política de prevención son obligatorios aparte; Clocc complementa ese cumplimiento dándote registros verificables de jornadas, horas extra, vacaciones y permisos para respaldar la gestión de cargas de trabajo y auditorías.",
          },
          {
            q: "¿Qué documentos genera Clocc para respaldar permisos y vacaciones?",
            a: "Cada solicitud pasa por autorización de RRHH con firma y genera un comprobante en PDF que queda archivado en el expediente del empleado y se envía por correo a quien corresponde.",
          },
          {
            q: "¿Sirve si mi empresa tiene personal en planta y personal en home office?",
            a: "Sí. Clocc combina tus relojes checadores físicos con el registro remoto con geocerca (NOM-037) bajo los mismos reportes y expedientes.",
          },
        ],
        ctaTitle: "Llega listo a tu próxima auditoría con Clocc",
        ctaDesc:
          "Ordena el registro de jornadas, horas extra, vacaciones y permisos de tu equipo sin cambiar tus relojes actuales.",
      },
      en: {
        title: "NOM-035 & attendance tracking: backing up shifts and overtime for labor audits",
        seoTitle:
          "NOM-035 & Attendance Tracking: Shift and Overtime Evidence — Clocc · CODEGAHP",
        description:
          "Learn how verifiable attendance, shift, overtime, vacation and permit records with Clocc support NOM-035 compliance and labor inspections in Mexico.",
        keywords:
          "NOM-035 attendance tracking, NOM-035 working hours, overtime compliance Mexico, STPS audit evidence, Clocc, CODEGAHP",
        category: "NOM-035 Compliance",
        readingTime: "6 min read",
        excerpt:
          "Long shifts and unmanaged overtime are core risk factors in Mexico's NOM-035. Here is the attendance documentation worth keeping ready.",
        intro:
          "Mexico's NOM-035-STPS-2018 requires workplaces to identify and prevent psychosocial risk factors—including excessive workloads, extended shifts and lack of rest. Formal, verifiable attendance records give HR objective evidence that working hours and leave are actively monitored.",
        keyTakeawaysTitle: "What to keep documented before an inspection",
        keyTakeaways: [
          "Formal clock-in, clock-out and actual shift duration history per employee.",
          "Early detection of recurring overtime to prevent workload burnout under NOM-035.",
          "Documented vacations and permits with HR approval signatures and PDF receipts.",
          "Reports isolated per legal entity and ready for labor audits.",
        ],
        sections: [
          {
            id: "relacion-nom035",
            heading: "How attendance tracking supports NOM-035",
            paragraphs: [
              "Working hours and work-life balance are key domains in NOM-035. Without clear visibility into actual hours worked, teams can accumulate chronic overtime long before HR notices.",
              "While attendance tracking does not replace psychosocial surveys or company policies, it provides concrete evidence that shifts, overtime and rest days are tracked and managed.",
            ],
            bullets: [
              "Immediate visibility into extended shifts or insufficient rest periods.",
              "Clear overtime tracking by employee, department or date range.",
              "Audit trail of approved vacations and time-off requests.",
            ],
          },
          {
            id: "evidencia-auditoria",
            heading: "Organized evidence for labor audits",
            paragraphs: [
              "During an audit, scattered evidence—local clock exports, chat approvals and ad-hoc emails—creates unnecessary risk. Clocc unifies time clock punches, geofenced remote check-ins, HR-signed permits and PDF receipts in one employee record.",
            ],
            callout: {
              title: "Audit-ready in seconds",
              body: "Export formal attendance histories per employee or legal entity in Excel, PDF or Word whenever an inspection requires it.",
            },
          },
          {
            id: "prevencion-sobrecarga",
            heading: "Using reports to prevent burnout early",
            paragraphs: [
              "Weekly summaries of accumulated hours and overtime—accessible from the web console or Clocc's Telegram assistant—help managers spot overloaded teams before absenteeism or compliance issues grow.",
            ],
          },
        ],
        faqs: [
          {
            q: "Does Clocc replace NOM-035 surveys?",
            a: "No. Psychosocial surveys and policies are separate requirements; Clocc supports compliance by providing verifiable records of shifts, overtime, vacations and HR-approved permits.",
          },
          {
            q: "What proof does Clocc generate for leave and vacations?",
            a: "Each request includes HR approval with a signature and generates an automated PDF receipt emailed to the right people and stored in the employee's file.",
          },
          {
            q: "Does it work for hybrid teams with on-site and remote staff?",
            a: "Yes. Clocc combines your physical time clocks with geofenced home-office check-ins (NOM-037) in the same reports.",
          },
        ],
        ctaTitle: "Reach every audit prepared with Clocc",
        ctaDesc:
          "Organize shifts, overtime, vacations and permits without replacing your existing time clocks.",
      },
    },
  },
  {
    slug: "nom-037-home-office-geocerca",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    image: "https://codegahp.com/img/clocc/panel-claro.webp",
    copy: {
      es: {
        title: "Registro de asistencia en home office con geocerca para cumplir la NOM-037",
        seoTitle:
          "Home Office con Geocerca y NOM-037: Registro de Asistencia Remoto — Clocc · CODEGAHP",
        description:
          "Aprende cómo registrar la asistencia del personal en home office en México con geocerca en mapa, sin abrir puertas físicas y respaldando la NOM-037 de teletrabajo con Clocc.",
        keywords:
          "NOM-037 teletrabajo, registro de asistencia home office, checador home office geocerca, control de asistencia remoto México, desconexión digital NOM-037, Clocc, CODEGAHP",
        category: "Teletrabajo NOM-037",
        readingTime: "5 min de lectura",
        excerpt:
          "Cómo llevar un control de asistencia remoto claro y respetuoso con la NOM-037 usando geocercas, sin mezclar el acceso físico de tu oficina o planta.",
        intro:
          "La NOM-037-STPS-2023 regula el teletrabajo en México y exige claridad sobre el lugar convenido de trabajo, los horarios de la jornada y el derecho a la desconexión digital. Para equipos híbridos o remotos, depender de mensajes en un chat no es formal ni auditable; el registro de asistencia con geocerca resuelve el problema de forma ordenada.",
        keyTakeawaysTitle: "Claves para un registro de home office bien implementado",
        keyTakeaways: [
          "Delimita en el mapa el domicilio convenido mediante una geocerca para validar cada registro remoto.",
          "Separa por completo la asistencia remota del control de acceso: checar en home office nunca abre puertas físicas.",
          "Documenta inicio y fin de jornada para respaldar el respeto a los horarios y la desconexión digital.",
          "Unifica en un solo reporte a quienes trabajan en oficina/planta y a quienes hacen home office.",
        ],
        sections: [
          {
            id: "que-pide-nom037",
            heading: "Qué implica la NOM-037 para el control de asistencia",
            paragraphs: [
              "Cuando un colaborador trabaja más del 40 % de su tiempo fuera del centro de trabajo, aplica la NOM-037. Entre otras obligaciones, la empresa debe mantener registro del lugar de teletrabajo acordado y asegurar que se respeten las jornadas laborales y el derecho a la desconexión al terminar el turno.",
              "Un registro formal de entradas y salidas permite demostrar tanto el cumplimiento de horarios como la ausencia de jornadas fuera de lo pactado.",
            ],
          },
          {
            id: "como-funciona-geocerca",
            heading: "Cómo funciona el registro remoto con geocerca en Clocc",
            paragraphs: [
              "En Clocc defines en el mapa la zona autorizada (geocerca) para cada colaborador que trabaja en esquema remoto o híbrido. Al iniciar y terminar su jornada, el empleado registra su asistencia desde su teléfono y el evento queda asentado en su expediente formal.",
            ],
            bullets: [
              "Validación geográfica solo al momento de registrar entrada o salida, sin rastreo invasivo constante.",
              "Aislamiento de seguridad: el registro de home office nunca desbloquea puertas físicas ni torniquetes.",
              "Historial unificado junto con los días en los que la persona asiste a oficina y checa en reloj físico.",
            ],
            callout: {
              title: "Seguridad física garantizada",
              body: "En Clocc el acceso a puertas solo opera dentro de la geocerca del centro de trabajo: una checada desde casa registra asistencia, pero jamás abre un acceso físico.",
            },
          },
          {
            id: "esquemas-hibridos",
            heading: "Equipos híbridos sin doble trabajo para RRHH",
            paragraphs: [
              "El mayor dolor de los esquemas híbridos es llevar dos controles distintos: uno para los relojes checadores de planta y otro para quienes están en casa. Con Clocc, ambos tipos de registro aterrizan en la misma consola, bajo las mismas reglas de horarios, retardos, vacaciones y reportes.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿El empleado puede abrir la puerta de la oficina si checa desde home office?",
            a: "No. En Clocc el desbloqueo de accesos físicos solo funciona dentro de la geocerca autorizada del sitio; el registro de home office únicamente guarda la asistencia.",
          },
          {
            q: "¿Funciona para esquemas híbridos (unos días en oficina y otros en casa)?",
            a: "Sí. El mismo colaborador puede checar en el reloj biométrico cuando va a la oficina y desde su teléfono con geocerca en sus días de home office, todo en un solo expediente.",
          },
          {
            q: "¿Se pueden exportar reportes separados o consolidados de asistencia remota?",
            a: "Sí. Desde la consola web o mediante el asistente de Telegram puedes descargar reportes en Excel, PDF o Word con el detalle de cada jornada.",
          },
        ],
        ctaTitle: "Ordena tu esquema híbrido y home office con Clocc",
        ctaDesc:
          "Combina tus relojes checadores actuales con registro remoto por geocerca y llega listo a cualquier auditoría.",
      },
      en: {
        title: "Geofenced home-office attendance tracking for NOM-037 remote work compliance",
        seoTitle:
          "Geofenced Home-Office Attendance & NOM-037 Telework — Clocc · CODEGAHP",
        description:
          "Learn how to track remote employee attendance in Mexico using map geofencing, without unlocking physical office doors, supporting NOM-037 compliance with Clocc.",
        keywords:
          "NOM-037 remote work, geofenced home office attendance, hybrid attendance tracking Mexico, Clocc, CODEGAHP",
        category: "NOM-037 Remote Work",
        readingTime: "5 min read",
        excerpt:
          "How to run clean, audit-ready remote attendance tracking under NOM-037 using geofences while keeping physical door access strictly separate.",
        intro:
          "Mexico's NOM-037-STPS-2023 regulates telework and requires clarity on agreed work locations, shift schedules and the right to digital disconnection. Relying on chat messages is neither formal nor auditable—geofenced attendance check-ins solve this cleanly.",
        keyTakeawaysTitle: "Keys to well-implemented remote attendance",
        keyTakeaways: [
          "Define the agreed remote workplace on a map geofence to validate check-ins.",
          "Keep remote attendance strictly separate from physical door access.",
          "Log shift starts and ends clearly to back up digital disconnection schedules.",
          "Unify on-site time clock punches and remote check-ins in one HR console.",
        ],
        sections: [
          {
            id: "que-pide-nom037",
            heading: "What NOM-037 means for attendance tracking",
            paragraphs: [
              "When an employee works remotely more than 40% of the time, NOM-037 applies. Employers must document the agreed remote location and ensure working hours and digital disconnection are respected.",
              "A formal attendance log helps demonstrate both schedule compliance and respect for off-hours.",
            ],
          },
          {
            id: "como-funciona-geocerca",
            heading: "How geofenced remote check-in works in Clocc",
            paragraphs: [
              "In Clocc you set an authorized map zone (geofence) for each remote or hybrid employee. They clock in and out from their phone and every event is stored in their formal employee record.",
            ],
            bullets: [
              "Location check only at clock-in/clock-out—no continuous background tracking.",
              "Strict physical security: home-office check-ins never unlock office doors.",
              "Unified history alongside on-site time clock punches.",
            ],
            callout: {
              title: "Physical security preserved",
              body: "Door access in Clocc only operates inside the facility geofence: a remote check-in records attendance and never opens physical doors.",
            },
          },
          {
            id: "esquemas-hibridos",
            heading: "Hybrid teams without double work for HR",
            paragraphs: [
              "Running two separate attendance systems for on-site and remote staff doubles HR effort. Clocc consolidates both into one console with unified rules, leave approvals and reports.",
            ],
          },
        ],
        faqs: [
          {
            q: "Can a remote check-in unlock physical office doors?",
            a: "No. Physical door access only works inside the site's authorized geofence; home-office check-ins strictly record attendance.",
          },
          {
            q: "Does it support hybrid schedules?",
            a: "Yes. The same employee can punch in on physical time clocks when on-site and via geofenced mobile check-in on remote days, all in one record.",
          },
          {
            q: "Can we export consolidated reports for hybrid teams?",
            a: "Yes. Export Excel, PDF or Word reports from the web console or request them through Clocc's Telegram assistant.",
          },
        ],
        ctaTitle: "Streamline hybrid and remote attendance with Clocc",
        ctaDesc:
          "Pair your existing time clocks with geofenced remote check-ins and stay audit-ready.",
      },
    },
  },
  {
    slug: "jornada-de-40-horas-control-de-asistencia",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    image: "https://codegahp.com/img/clocc/panel-claro.webp",
    copy: {
      es: {
        title: "Jornada laboral de 40 horas: control de asistencia y cumplimiento normativo en México",
        seoTitle:
          "Jornada de 40 Horas: Control de Asistencia y Cumplimiento Normativo — Clocc · CODEGAHP",
        description:
          "Guía práctica para adaptar tu control de asistencia a la jornada laboral de 40 horas en México: registro electrónico de entradas y salidas, control de horas extra y evidencia para cumplimiento normativo con Clocc.",
        keywords:
          "jornada de 40 horas, control de asistencia jornada de 40 horas, cumplimiento normativo 40 horas laborales, reforma laboral 40 horas México, registro electrónico de jornada laboral, horas extra 40 horas, reloj checador 40 horas, Clocc, CODEGAHP",
        category: "Jornada de 40 horas",
        readingTime: "6 min de lectura",
        excerpt:
          "Cómo preparar tu registro de asistencia, turnos y control de tiempo extra para cumplir con la normativa de la jornada laboral de 40 horas sin cambiar tus relojes checadores.",
        intro:
          "La transición hacia la jornada laboral de 40 horas en México pone el foco en algo muy concreto: demostrar con precisión cuántas horas ordinarias y extraordinarias trabaja cada persona. Llevar el control en hojas sueltas o sin trazabilidad ya no alcanza; un registro electrónico formal de asistencia es la pieza clave para el cumplimiento normativo ante cualquier revisión laboral.",
        keyTakeawaysTitle: "Qué exige en la práctica el cumplimiento de la jornada de 40 horas",
        keyTakeaways: [
          "Registro electrónico verificable de entradas, salidas y horas acumuladas por trabajador y por semana.",
          "Separación clara entre horas ordinarias y tiempo extra para evitar pagos incorrectos o sanciones.",
          "Control centralizado de turnos, descansos, vacaciones y permisos autorizados por RRHH.",
          "Evidencia ordenada y exportable por razón social, integrando relojes checadores actuales y home office.",
        ],
        sections: [
          {
            id: "por-que-importa-registro",
            heading: "Por qué el control de asistencia es clave en la norma de 40 horas",
            paragraphs: [
              "Al reducirse el tope semanal de horas ordinarias, el margen de error en el control de horarios se vuelve mucho más estrecho. Una hora mal registrada o un turno sin cierre claro puede convertirse rápidamente en tiempo extra no previsto o en observaciones durante una inspección de la STPS.",
              "Contar con un registro electrónico confiable protege tanto a la empresa como al trabajador: deja constancia objetiva de la jornada real, los días de descanso y las horas extra autorizadas.",
            ],
            bullets: [
              "Elimina discrepancias entre lo trabajado en planta u oficina y lo reportado en nómina.",
              "Permite detectar a tiempo cuando un área supera su tope semanal de horas.",
              "Respalda el cumplimiento normativo conjunto con la NOM-035 (cargas de trabajo) y la NOM-037 (teletrabajo).",
            ],
          },
          {
            id: "horas-ordinarias-y-extra",
            heading: "Control preciso de horas ordinarias, retardos y tiempo extra",
            paragraphs: [
              "Con Clocc, cada checada de tus relojes checadores actuales —y cada registro remoto con geocerca— se consolida automáticamente en la nube. Así puedes ver en tiempo real las horas acumuladas de la semana, quién acumula tiempo extra y qué incidencias requieren autorización.",
            ],
            callout: {
              title: "Alertas y resúmenes directos en Telegram",
              body: "Sin abrir la computadora, puedes preguntarle al asistente de Clocc en Telegram el resumen semanal de horas acumuladas y tiempo extra de toda tu plantilla y recibir el archivo en Excel o PDF al instante.",
            },
          },
          {
            id: "sin-cambiar-infraestructura",
            heading: "Cumplimiento normativo sin reemplazar tus relojes checadores",
            paragraphs: [
              "Adaptarte a la jornada de 40 horas no requiere invertir en hardware nuevo. Clocc se conecta a los relojes checadores que ya operan en tus oficinas o plantas mediante un agente ligero en tu red local, y separa los expedientes por razón social para que cada empresa tenga su evidencia lista para auditar.",
            ],
          },
        ],
        faqs: [
          {
            q: "¿Clocc sirve para el cumplimiento normativo de la jornada de 40 horas?",
            a: "Sí. Clocc registra de forma electrónica las entradas, salidas, horas acumuladas, retardos, horas extra, vacaciones y permisos con comprobante en PDF, generando evidencia formal y ordenada para revisiones laborales.",
          },
          {
            q: "¿Cómo ayuda Clocc a controlar el límite semanal de horas y el tiempo extra?",
            a: "La consola web y el asistente de Telegram muestran las horas acumuladas y el tiempo extra por persona o por equipo en el periodo que elijas, permitiéndote actuar antes de que se disparen las horas extraordinarias.",
          },
          {
            q: "¿Necesito comprar relojes checadores nuevos para llevar el registro electrónico?",
            a: "No. Clocc se conecta a tus relojes checadores actuales dentro de tu propia red local y también integra a tu personal de home office con geocerca en la misma cuenta.",
          },
        ],
        ctaTitle: "Prepara tu empresa para la jornada de 40 horas con Clocc",
        ctaDesc:
          "Lleva un registro electrónico de asistencia, horas extra y cumplimiento normativo sin cambiar tus relojes checadores actuales.",
      },
      en: {
        title: "40-hour workweek in Mexico: attendance tracking and labor compliance",
        seoTitle:
          "40-Hour Workweek Attendance Tracking & Labor Compliance — Clocc · CODEGAHP",
        description:
          "Practical guide to adapting attendance tracking for Mexico's 40-hour workweek reform: electronic time logs, overtime control and audit-ready compliance evidence with Clocc.",
        keywords:
          "40-hour workweek Mexico, attendance tracking 40 hours, labor compliance Mexico, electronic time tracking, overtime control, cloud time clock, Clocc, CODEGAHP",
        category: "40-hour workweek",
        readingTime: "6 min read",
        excerpt:
          "How to prepare your attendance records, schedules and overtime tracking for Mexico's 40-hour workweek compliance without replacing your time clocks.",
        intro:
          "Transitioning to a 40-hour workweek in Mexico makes accurate, verifiable tracking of regular and overtime hours essential. Electronic attendance logs give HR and operations the formal evidence needed for labor compliance and inspections.",
        keyTakeawaysTitle: "What 40-hour workweek compliance requires in practice",
        keyTakeaways: [
          "Verifiable electronic logs of clock-ins, clock-outs and weekly accumulated hours per employee.",
          "Clear separation between regular hours and overtime to avoid payroll errors or penalties.",
          "Centralized control of shifts, rest days, vacations and HR-approved permits.",
          "Audit-ready reports isolated per legal entity across physical time clocks and home office.",
        ],
        sections: [
          {
            id: "por-que-importa-registro",
            heading: "Why electronic attendance tracking matters under the 40-hour rule",
            paragraphs: [
              "With a tighter weekly regular-hours cap, untracked shifts quickly turn into unplanned overtime or audit findings. Formal electronic attendance records protect both employer and employees with objective shift data.",
            ],
            bullets: [
              "Eliminates mismatches between on-site hours and payroll reports.",
              "Spots teams approaching weekly hour limits early.",
              "Reinforces NOM-035 workload management and NOM-037 telework compliance.",
            ],
          },
          {
            id: "horas-ordinarias-y-extra",
            heading: "Tracking regular hours, tardiness and overtime accurately",
            paragraphs: [
              "Clocc consolidates punches from your existing time clocks and geofenced remote check-ins in the cloud, giving real-time visibility into weekly hours and overtime.",
            ],
            callout: {
              title: "Instant summaries via Telegram",
              body: "Ask Clocc's Telegram assistant for weekly hours and overtime summaries across your team and receive Excel or PDF reports straight in chat.",
            },
          },
          {
            id: "sin-cambiar-infraestructura",
            heading: "Compliance without replacing your time clocks",
            paragraphs: [
              "Clocc connects to the time clocks already running on your network via a lightweight local agent and isolates records per legal entity so every company stays audit-ready.",
            ],
          },
        ],
        faqs: [
          {
            q: "Does Clocc support 40-hour workweek compliance in Mexico?",
            a: "Yes. Clocc maintains electronic records of clock-ins, clock-outs, accumulated hours, overtime, vacations and HR-approved permits with PDF receipts ready for audits.",
          },
          {
            q: "How does Clocc help monitor weekly hours and overtime?",
            a: "Both the web console and Telegram assistant show accumulated hours and overtime per person or team for any period, helping managers act before overtime escalates.",
          },
          {
            q: "Do we need new time clocks for electronic attendance tracking?",
            a: "No. Clocc connects to your current time clocks on your local network and unifies them with geofenced home-office check-ins.",
          },
        ],
        ctaTitle: "Get ready for the 40-hour workweek with Clocc",
        ctaDesc:
          "Run electronic attendance, overtime tracking and labor compliance without replacing your current time clocks.",
      },
    },
  },
];

export function getCloccGuideBySlug(slug: string): CloccGuide | undefined {
  return CLOCC_GUIDES.find((g) => g.slug === slug);
}
