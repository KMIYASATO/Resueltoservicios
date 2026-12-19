export type ServiceItem = {
  name: string;
  slug: string;
  description: string;
  price: string;
  icon: string;
  category: string;
};

export const services: ServiceItem[] = [
  {
    name: "Colegio",
    slug: "colegio",
    description: "Apoyo escolar y refuerzo por materias.",
    price: "Desde S/ 45",
    icon: "School",
    category: "Clases"
  },
  {
    name: "Universidad",
    slug: "universidad",
    description: "Tutorías para cursos universitarios.",
    price: "Desde S/ 60",
    icon: "BriefcaseBusiness",
    category: "Clases"
  },
  {
    name: "Idiomas",
    slug: "idiomas",
    description: "Clases particulares de idiomas.",
    price: "Desde S/ 50",
    icon: "Languages",
    category: "Clases"
  },
  {
    name: "Música",
    slug: "musica",
    description: "Clases de instrumento y teoría musical.",
    price: "Desde S/ 55",
    icon: "Music2",
    category: "Clases"
  },
  {
    name: "Casa",
    slug: "casa",
    description: "Limpieza para casas y departamentos.",
    price: "Desde S/ 60",
    icon: "House",
    category: "Limpieza"
  },
  {
    name: "Oficinas",
    slug: "oficinas",
    description: "Limpieza para espacios de trabajo.",
    price: "Desde S/ 90",
    icon: "Building2",
    category: "Limpieza"
  },
  {
    name: "Ventanas",
    slug: "ventanas",
    description: "Limpieza puntual de ventanas y mamparas.",
    price: "Desde S/ 50",
    icon: "PanelsTopLeft",
    category: "Limpieza"
  },
  {
    name: "Tapicería",
    slug: "tapiceria",
    description: "Limpieza de muebles y tapizados.",
    price: "Desde S/ 70",
    icon: "Armchair",
    category: "Limpieza"
  },
  {
    name: "Auto",
    slug: "auto",
    description: "Limpieza interior y exterior de autos.",
    price: "Desde S/ 55",
    icon: "Car",
    category: "Limpieza"
  },
  {
    name: "Electricidad",
    slug: "electricidad",
    description: "Tomacorrientes, luminarias y revisiones.",
    price: "Desde S/ 50",
    icon: "Zap",
    category: "Hogar"
  },
  {
    name: "Electrodomésticos",
    slug: "electrodomesticos",
    description: "Revisión e instalación de equipos del hogar.",
    price: "Desde S/ 60",
    icon: "WashingMachine",
    category: "Hogar"
  },
  {
    name: "Cerrajería",
    slug: "cerrajeria",
    description: "Aperturas, chapas y cerraduras.",
    price: "Desde S/ 45",
    icon: "KeyRound",
    category: "Hogar"
  },
  {
    name: "Jardinería",
    slug: "jardineria",
    description: "Macetas, patios, terrazas y áreas verdes.",
    price: "Desde S/ 50",
    icon: "Sprout",
    category: "Hogar"
  }
];

export const districts = [
  { name: "Miraflores", slug: "miraflores", enabled: true },
  { name: "San Isidro", slug: "san-isidro", enabled: true },
  { name: "Santiago de Surco", slug: "surco", enabled: false },
  { name: "La Molina", slug: "la-molina", enabled: false },
  { name: "Barranco", slug: "barranco", enabled: false },
  { name: "Jesús María", slug: "jesus-maria", enabled: false },
  { name: "Magdalena", slug: "magdalena", enabled: false },
  { name: "San Borja", slug: "san-borja", enabled: true }
] as const;

export const enabledDistrictSlugs = districts.filter((district) => district.enabled).map((district) => district.slug);

const sampleProfiles = [
  {
    id: "carlos-r",
    name: "Carlos Rojas",
    specialty: "Electricista domiciliario",
    serviceSlugs: ["electricidad"],
    rating: "4.8",
    reviews: "36 opiniones",
    services: "82 servicios realizados",
    responseTime: "Responde en menos de 1 hora",
    price: "Desde S/ 55",
    availability: "Disponible hoy desde las 3:00 p. m.",
    zone: "Miraflores, San Isidro y Surco",
    initials: "CR",
    verified: "Identidad y experiencia verificadas",
    availabilityStatus: "available",
    verificationStatus: "approved",
    coverageDistricts: ["miraflores", "san-isidro", "surco"],
    etaMinutes: 18,
    activeJobs: 1,
    level: "Oro",
    commissionRate: 0.14,
    completionRate: 0.97,
    repeatRisk: "Bajo"
  },
  {
    id: "mariela-p",
    name: "Mariela Pérez",
    specialty: "Limpieza del hogar y oficinas",
    serviceSlugs: ["casa", "oficinas", "ventanas", "tapiceria"],
    rating: "4.9",
    reviews: "51 opiniones",
    services: "110 servicios realizados",
    responseTime: "Responde en el día",
    price: "Desde S/ 65",
    availability: "Próxima disponibilidad mañana desde las 9:00 a. m.",
    zone: "Barranco, Miraflores y Magdalena",
    initials: "MP",
    verified: "Identidad verificada",
    availabilityStatus: "busy",
    verificationStatus: "approved",
    coverageDistricts: ["barranco", "miraflores", "magdalena"],
    etaMinutes: 42,
    activeJobs: 2,
    level: "Plata",
    commissionRate: 0.16,
    completionRate: 0.95,
    repeatRisk: "Medio"
  },
  {
    id: "jorge-a",
    name: "Jorge Álvarez",
    specialty: "Electrodomésticos y hogar",
    serviceSlugs: ["electrodomesticos", "electricidad"],
    rating: "4.7",
    reviews: "24 opiniones",
    services: "58 servicios realizados",
    responseTime: "Responde en menos de 2 horas",
    price: "Desde S/ 45",
    availability: "Agenda disponible esta semana",
    zone: "San Borja, Surco y La Molina",
    initials: "JA",
    verified: "Identidad y oficio verificados",
    availabilityStatus: "offline",
    verificationStatus: "approved",
    coverageDistricts: ["san-borja", "surco", "la-molina"],
    etaMinutes: 35,
    activeJobs: 0,
    level: "Bronce",
    commissionRate: 0.18,
    completionRate: 0.93,
    repeatRisk: "Bajo"
  }
] as const;

// Perfiles ficticios para recorrer el catálogo mientras se conecta el directorio.
const additionalProfiles = [
  { id: "ana-s", name: "Ana Soto", initials: "AS", specialty: "Jardinería", serviceSlugs: ["jardineria"] },
  { id: "diego-c", name: "Diego Castro", initials: "DC", specialty: "Cerrajería", serviceSlugs: ["cerrajeria"] },
  { id: "lucia-p", name: "Lucía Prado", initials: "LP", specialty: "Limpieza y tapicería", serviceSlugs: ["casa", "oficinas", "ventanas", "tapiceria", "auto"] },
  { id: "marco-v", name: "Marco Vega", initials: "MV", specialty: "Electricidad y electrodomésticos", serviceSlugs: ["electricidad", "electrodomesticos"] },
  { id: "sofia-r", name: "Sofía Ruiz", initials: "SR", specialty: "Clases particulares de matemáticas", serviceSlugs: ["colegio", "universidad"] },
  { id: "julia-m", name: "Julia Mora", initials: "JM", specialty: "Clases de inglés", serviceSlugs: ["idiomas"] },
  { id: "bruno-d", name: "Bruno Díaz", initials: "BD", specialty: "Clases de guitarra", serviceSlugs: ["musica"] }
];

export const professionals = [
  ...sampleProfiles,
  ...additionalProfiles.map((profile, index) => ({
    ...sampleProfiles[index % sampleProfiles.length],
    ...profile,
    coverageDistricts: enabledDistrictSlugs,
    zone: districts.filter((district) => district.enabled).map((district) => district.name).join(", ")
  }))
];

export type Professional = (typeof professionals)[number];

export const servicePricing = [
  { category: "Clases", baseRange: "S/ 45 - S/ 90", urgentRange: "S/ 65 - S/ 130", onsiteAdjustmentLimit: "20% o S/ 35", guaranteeReserve: "3%" },
  { category: "Limpieza", baseRange: "S/ 60 - S/ 120", urgentRange: "S/ 85 - S/ 160", onsiteAdjustmentLimit: "20% o S/ 35", guaranteeReserve: "3%" },
  { category: "Hogar", baseRange: "S/ 45 - S/ 140", urgentRange: "S/ 70 - S/ 190", onsiteAdjustmentLimit: "25% o S/ 45", guaranteeReserve: "4%" }
] as const;

export const assignmentPolicy = {
  title: "Asignación por aceptación rápida",
  rule: "Cuando el cliente envía una solicitud, Queda notifica a profesionales compatibles para que revisen el detalle antes de responder.",
  manualRule: "Si el cliente elige un profesional específico, la solicitud se envía a esa persona y puede recibir una nueva propuesta de horario.",
  timeout: "Si no hay respuesta, el cliente puede solicitar otra opción compatible."
} as const;

export const paymentPolicy = {
  preAuthorization: "Se solicita una retención por el rango estimado antes de confirmar.",
  capture: "El cobro se libera cuando el cliente confirma la finalización con código o fotos.",
  retry: "Si falta información, se muestra reintento y se mantiene la solicitud pendiente hasta completarla.",
  split: "La comisión de plataforma y liquidación al profesional se calculan fuera de la interfaz pública.",
  disputeWindow: "El cliente puede reportar un problema dentro de las primeras 24 horas."
} as const;

export const commissionLevels = [
  { level: "Bronce", commission: "18%", condition: "Ingreso inicial o menos de 30 servicios" },
  { level: "Plata", commission: "16%", condition: "30+ servicios y rating sostenido sobre 4.5" },
  { level: "Oro", commission: "14%", condition: "80+ servicios, baja cancelación y buena respuesta" },
  { level: "Diamante", commission: "12%", condition: "150+ servicios, rating alto y cero alertas recientes" }
] as const;

export const operatingRules = [
  { title: "Verificación", text: "Solo aparecen profesionales con identidad y datos de contacto confirmados." },
  { title: "Reputación", text: "Si el rating baja de 3.5 de forma sostenida, el perfil se pausa y pasa a revisión." },
  { title: "Finalización", text: "Cada atención puede adjuntar evidencia antes de cerrar la solicitud." },
  { title: "Cancelaciones", text: "Cliente y profesional pueden coordinar cambios antes de confirmar la atención." },
  { title: "Geofencing", text: "En la fase inicial solo se activan solicitudes en Miraflores, San Isidro y San Borja." },
  { title: "Disputas", text: "Reclamos por daño, mal servicio o cobro excesivo pasan a revisión con acciones trazables." },
  { title: "Balanceo", text: "El ranking reduce prioridad a profesionales saturados para repartir demanda." },
  { title: "Referidos", text: "Cada invitación queda asociada a cliente o profesional para aplicar bono o descuento." },
  { title: "Fuga fuera de plataforma", text: "Se monitorean patrones de contacto repetido sin nuevas solicitudes para revisión preventiva." },
  { title: "Auditoría", text: "Se registra solicitud, aceptación, precio, cambios, confirmaciones y resolución." }
] as const;

export const notificationSteps = ["Solicitud creada", "Profesional notificado", "Horario propuesto", "Atención coordinada", "Solicitud cerrada"] as const;

export const onboardingSteps = ["Registro", "Documentos", "Antecedentes", "Entrevista", "Aprobación", "Activación"] as const;

export const adminMetrics = [
  { label: "Pedidos activos", value: "14", tone: "brand" },
  { label: "Profesionales disponibles", value: "8", tone: "success" },
  { label: "Pendientes de aprobar", value: "5", tone: "action" },
  { label: "Disputas abiertas", value: "2", tone: "neutral" }
] as const;

export const adminQueues = [
  { title: "Solicitud pendiente", detail: "Electricidad en Miraflores, 2 profesionales notificados", status: "Revisión activa" },
  { title: "Verificación pendiente", detail: "Documento de identidad y antecedentes por revisar", status: "Revisión requerida" },
  { title: "Disputa abierta", detail: "Cliente reporta ajuste de precio mayor al límite permitido", status: "Mediación" },
  { title: "Balanceo de carga", detail: "Un profesional concentra 38% de solicitudes de la categoría Hogar", status: "Redistribuir prioridad" }
] as const;

export function getPricingForService(slug?: string | null) {
  const service = findService(slug);
  return servicePricing.find((pricing) => pricing.category === service.category) ?? servicePricing[0];
}

export function matchProfessionals(districtSlug: string, serviceSlug: string) {
  if (!enabledDistrictSlugs.some((slug) => slug === districtSlug)) return [];
  const selectedDistrict = findDistrict(districtSlug);
  const districtEnabled = Boolean(selectedDistrict.enabled);

  return professionals
    .filter((professional) => professional.verificationStatus === "approved"
      && professional.serviceSlugs.some((slug) => slug === serviceSlug)
      && professional.coverageDistricts.some((slug) => slug === districtSlug))
    .map((professional) => {
      const coversDistrict = (professional.coverageDistricts as readonly string[]).includes(selectedDistrict.slug);
      const availabilityScore = professional.availabilityStatus === "available" ? 34 : professional.availabilityStatus === "busy" ? 12 : 0;
      const coverageScore = districtEnabled && coversDistrict ? 32 : coversDistrict ? 16 : 0;
      const ratingScore = Math.round(Number(professional.rating) * 5);
      const loadPenalty = professional.activeJobs * 4;
      const etaPenalty = Math.round(professional.etaMinutes / 6);
      const score = Math.max(0, coverageScore + availabilityScore + ratingScore - loadPenalty - etaPenalty);

      return {
        ...professional,
        coversDistrict,
        districtEnabled,
        matchScore: score,
        distanceLabel: coversDistrict ? "Dentro de zona" : "Fuera de zona prioritaria",
        etaLabel: professional.availabilityStatus === "available" ? `${professional.etaMinutes} min aprox.` : professional.availabilityStatus === "busy" ? "Próxima disponibilidad mañana" : "Agenda disponible esta semana"
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore || a.etaMinutes - b.etaMinutes);
}

export const steps = [
  {
    title: "Cuéntanos qué necesitas",
    text: "Elige un servicio e indica en qué distrito de Lima lo necesitas."
  },
  {
    title: "Compara opciones",
    text: "Revisa los perfiles, las opiniones y los precios de tu zona."
  },
  {
    title: "Coordina la atención",
    text: "Describe el trabajo y propón la fecha y hora que te convienen."
  }
] as const;

export const trustItems = [
  { title: "Profesionales identificables", text: "Conoce a quién estás contactando antes de coordinar." },
  { title: "Precios referenciales", text: "Revisa rangos estimados antes de enviar la solicitud." },
  { title: "Solicitud registrada", text: "Mantén el detalle y la coordinación en un solo lugar." }
] as const;

export const benefits = [
  "Menos llamadas y mensajes sueltos.",
  "Comparación ordenada antes de decidir.",
  "Servicios para hogar, mantenimiento y cuidado.",
  "Experiencia pensada para Lima Metropolitana."
] as const;

export const faqs = [
  {
    question: "¿En qué distritos puedo buscar?",
    answer: "Puedes explorar los servicios de " + new Intl.ListFormat("es-PE").format(districts.filter((district) => district.enabled).map((district) => district.name)) + "."
  },
  {
    question: "¿Qué ocurre después de enviar una solicitud?",
    answer: "Por ahora, las solicitudes son de prueba y se guardan en este navegador. Puedes revisar el proceso en Mis solicitudes sin contratar un servicio real."
  },
  {
    question: "¿Cuándo se comparten mis datos de contacto?",
    answer: "El contacto se habilita al elegir una propuesta. Para probar el proceso, utiliza datos ficticios."
  },
  {
    question: "¿El profesional puede proponer otro horario?",
    answer: "Sí. Puede responder con una alternativa si el horario solicitado no está disponible."
  },
  {
    question: "¿Queda realiza directamente el servicio?",
    answer: "No. Queda conecta personas con profesionales independientes y ayuda a ordenar la solicitud."
  },
  {
    question: "¿Cómo se define el precio?",
    answer: "Mostramos precios referenciales. El monto final depende del detalle, horario y condiciones del servicio."
  }
] as const;

export function findService(slug?: string | null) {
  return services.find((service) => service.slug === slug) ?? services[0];
}

export function findDistrict(slug?: string | null) {
  return districts.find((district) => district.slug === slug) ?? districts[0];
}

export function findProfessional(id?: string | null) {
  return professionals.find((professional) => professional.id === id) ?? professionals[0];
}
