export const studio = {
  name: "Atelier Norte",
  founded: 2013,
  location: "Ciudad de México",
  tagline: "Arquitectura residencial y comercial desde 2013",
  description:
    "Atelier Norte es un estudio de arquitectura fundado en Ciudad de México con enfoque en vivienda unifamiliar, rehabilitación y espacios comerciales. Nuestro trabajo combina precisión técnica con sensibilidad material, creando espacios que envejecen bien y sirven a la vida real.",
};

export const stats = [
  { value: "47", label: "proyectos entregados", year: "2024" },
  { value: "11", label: "años de trayectoria" },
  { value: "85%", label: "clientes recurrentes" },
];

export const differentiators = [
  {
    title: "Enfoque bioclimático",
    description:
      "Diseñamos considerando orientación, ventilación natural y materiales de alta inercia térmica para reducir consumo energético.",
  },
  {
    title: "Presupuestos transparentes",
    description:
      "Entregamos presupuestos cerrados en fase de anteproyecto. Sin sorpresas durante la obra, con desglose detallado por capítulos.",
  },
  {
    title: "Seguimiento post-obra",
    description:
      " включаimos un año de asistencia técnica tras la entrega. Resolvemos ajustes menores y acompañamos la adaptación al espacio.",
  },
];

export const services = [
  {
    slug: "residencial",
    title: "Arquitectura residencial",
    subtitle: "Viviendas unifamiliares de alta personalización",
    description:
      "Diseñamos viviendas que responden al modo de vivir de cada cliente. Nuestro enfoque comienza entendiendo las rutinas diarias, la dinámica familiar y las atmósferas deseadas. Cada proyecto residencial es único porque parte de un programa de necesidades específico.",
    includes: [
      "Anteproyecto y programa de necesidades",
      "Proyecto básico y de ejecución",
      "Dirección de obra arquitectónica",
      "Coordinación con instalaciones",
      "Seguimiento post-obra (12 meses)",
    ],
    example: "Casa del Roble (280 m2) — Rehabilitación de masía del siglo XIX con extensión contemporánea en madera.",
    priceRange: "Desde 90.000€ (proyecto + dirección)",
  },
  {
    slug: "comercial",
    title: "Espacios comerciales",
    subtitle: "Locales, showrooms y oficinas",
    description:
      "Creamos espacios que refuerzan la identidad de marca. Nuestros proyectos comerciales equilibran la experiencia del visitante con la eficiencia operativa. Cada metro cuadrado debe justificar su uso.",
    includes: [
      "Diagnóstico del espacio existente",
      "Proyecto de interiorismo",
      "Proyecto de branding espacial",
      "Coordinación de mobiliario",
      "Asesoría en iluminación",
    ],
    example: "Local Mercamino (85 m2) — Showroom de marca de moda en el barrio de Chamberí.",
    priceRange: "Desde 45.000€",
  },
  {
    slug: "rehabilitacion",
    title: "Rehabilitación integral",
    subtitle: "Atualización de inmuebles existentes",
    description:
      "Rehabilitamos inmuebles manteniendo su carácter original mientras elevamos funcionalidad, eficiencia energética y valor de mercado. Nuestro trabajo de rehabilitación respeta la estructura existente mientras introduce confort contemporáneo.",
    includes: [
      "Auditoría del inmueble",
      "Propuesta de intervención",
      "Proyecto de ejecución",
      "Gestión de licencias",
      "Dirección de obra",
    ],
    example: "Loft Gran Vía (145 m2) — Conversión de oficina de los 80 en vivienda contemporánea.",
    priceRange: "Desde 60.000€",
  },
  {
    slug: "consultoria",
    title: "Consultoría técnica",
    subtitle: "Asesoría independiente",
    description:
      "Para clientes que ya tienen proyecto y buscan una segunda opinión técnica. Revisan planos, presupuestos y ejecutan supervisión de obra.",
    includes: [
      "Revisión de proyecto",
      "Informe técnico",
      "Asesoría en selección de materiales",
      "Supervisión de obra puntual",
    ],
    priceRange: "Desde 1.500€",
  },
];

export const projects = [
  {
    slug: "casa-roble",
    name: "Casa del Roble",
    type: "Residencial",
    location: "Valle de Bravo, Estado de México",
    area: "280",
    year: "2024",
    status: "Entregado",
    featured: true,
    challenge:
      "Rehabilitar una masía del siglo XIX manteniendo su carácter rural mientras se introduce confort contemporáneo sin alterar la fachada protegida.",
    approach:
      "Se conservaron los muros de piedra original y se añadió una extensión de madera termotratada hacia el jardín sur. El patio interior conecta las dos plantas y aporta luz natural a los espacios intermedios.",
    result:
      "Vivienda de 280m2 con certificación energética B, terasa de 45m2 y vistas al robledo. El cliente valora especialmente la sensación de continuidad entre interior y exterior.",
    images: ["/images/projects/casa-roble-1.jpg", "/images/projects/casa-roble-2.jpg"],
    testimonial: {
      text: "El proceso fue más fluido de lo esperado. Atelier Norte resolvió problemas antes de que aparecieran, lo que nos ahorró tiempo y dinero.",
      author: "María García",
      role: "Cliente",
      project: "Casa del Roble",
    },
  },
  {
    slug: "loft-beatriz",
    name: "Loft Beatriz",
    type: "Interiorismo",
    location: "Colonia Roma, Ciudad de México",
    area: "120",
    year: "2023",
    status: "Entregado",
    featured: true,
    challenge:
      "Convertir una nave industrial de 1950 en vivienda contemporánea sin perder el carácter de loft (ladrillo visto, estructura metálica).",
    approach:
      "Se consolidó un núcleo de servicios compacto y se abrió el espacio social mediante carpinterías de vidrio. Los dormitorio se resuelven con módulos pivotantes que permiten visual total.",
    result:
      "120m2 efectivos con sensación de espacio mucho mayor. La luz natural entra por dos fachadas y el patio posterior ampliado.",
    images: ["/images/projects/loft-beatriz-1.jpg"],
    testimonial: {
      text: "No reconocemos el espacio. Parece el doble de grande de lo que era. El diseño de la cocina es perfecto.",
      author: "Beatriz Ruiz",
      role: "Cliente",
      project: "Loft Beatriz",
    },
  },
  {
    slug: "local-mercamino",
    name: "Local Mercamino",
    type: "Comercial",
    location: "Colonia Condesa, Ciudad de México",
    area: "85",
    year: "2023",
    status: "Entregado",
    featured: true,
    challenge:
      "Crear un showroom que transmita la identidad minimalista de la marca sin competir con los productos.",
    approach:
      "Estanterías flotantes de acero negro, pavimento de microcemento continuo e iluminación indire ta por guías. El espacio se curva para generar circulación fluida.",
    result:
      "85m2 con zona de recepción, atelier y almacén. Las ventas aumentaron un 30% tras la reforma, según la clienta.",
    images: ["/images/projects/mercamino-1.jpg"],
    testimonial: {
      text: "Los clientes pasan más tiempo en la tienda y preguntan por el espacio. Es nuestra mejor inversión.",
      author: "Ana Mercamino",
      role: "Propietaria",
      project: "Local Mercamino",
    },
  },
  {
    slug: "casa-garcia",
    name: "Casa García",
    type: "Residencial",
    location: "San Ángel, Ciudad de México",
    area: "450",
    year: "2024",
    status: "En proyecto",
    featured: false,
    challenge:
      "Nueva construcción en parcela con pendiente. El reto era aprovechar las vistas al valle sin exponer la vivienda a vecinos.",
    approach:
      "Edificio semisoterrado con cubiertas vegetales. Las fachadas principales se orientan al sur con brise-soleil de madera. Sistema pasivo de climatización.",
    result:
      "Proyecto aprobado. Construcción prevista para 2025. Buscando certificación Passivhaus.",
    images: ["/images/projects/casa-garcia-1.jpg"],
  },
  {
    slug: "colegio-tam",
    name: "Colegio TAM",
    type: "Cultural",
    location: "Colonia Del Valle, Ciudad de México",
    area: "1200",
    year: "2022",
    status: "Entregado",
    featured: false,
    challenge:
      "Reforma integral de edificio educativo de los 70. Crear espacios flexibles que permitan diferentes configuraciones.",
    approach:
      "Se eliminaron divisiones innecesarias y se añadió un patio inglés como espacio de transición. Nuevo sistema de iluminación LED con control por zonas.",
    result:
      "1200m2 reformados con mínima inversión. El colegio ha reportado mejora en concentración del alumnado.",
    images: ["/images/projects/mercamino-1.jpg"],
    testimonial: {
      text: "Nos sorprendió la rapidez y pulcritud de la obra. Apenas interrumpimos clases.",
      author: "Dirección Colegio TAM",
      role: "Cliente institucional",
      project: "Colegio TAM",
    },
  },
];

export const team = [
  {
    name: "Irene Suárez",
    role: "Fundadora y dirección creativa",
    bio: "Arquitecta por la ETSAM (2013). 15 años de experiencia en vivienda unifamiliar y espacios culturales. Premio COAM 2022 por proyecto de vivienda social.",
    projects: ["Casa del Roble", "Casa García"],
    image: "/images/team/irene.jpg",
  },
  {
    name: "Daniel Mena",
    role: "Dirección técnica",
    bio: "Arquitecto técnico (2008). Especialista en rehabilitación y gestión de obra. Coordina equipos de ejecución y controla presupuestos.",
    projects: ["Loft Beatriz", "Local Mercamino"],
    image: "/images/team/daniel.jpg",
  },
  {
    name: "Nora Pardo",
    role: "Coordinación BIM",
    bio: "Arquitecta por la Universidad de Navarra (2018). Certificada en BIM management. Gestiona modelos y documentación técnica.",
    projects: ["Colegio TAM"],
    image: "/images/team/nora.jpg",
  },
  {
    name: "Javier Herguedas",
    role: "Proyecto",
    bio: "Arquitecto por la ETSAM (2020). Enfocado en detail constructivo y diseño de mobiliario.",
    projects: ["Casa García"],
    image: "/images/team/javier.jpg",
  },
];

export const awards = [
  { title: "Premio COAM 2022", project: "Vivienda colectiva Chamberí", year: "2022" },
  {
    title: "Publicación",
    project: "Casa del Roble",
    publication: "El Croquis #212",
    year: "2024",
  },
  {
    title: "Finalista",
    project: "Local Mercamino",
    competition: "Mexico Design Awards",
    year: "2023",
  },
];

export const process = [
  {
    step: "01",
    title: "Diagnóstico y programa",
    duration: "1-2 semanas",
    description:
      "Visitamos el espacio, analizamos necesidades y estilo de vida. Entregamos un programa de requerimientos detallado que firma el cliente.",
  },
  {
    step: "02",
    title: "Concepto y anteproyecto",
    duration: "3-4 semanas",
    description:
      "Presentamos 2-3 líneas de proyecto. Seleccionamos una y desarrollamos esquema básico con presupuesto estimado.",
  },
  {
    step: "03",
    title: "Proyecto de ejecución",
    duration: "6-10 semanas",
    description:
      "Desarrollamos proyecto completo con planos, detalles constructivos, mediciones y presupuesto detallado. Presentamos para licencia.",
  },
  {
    step: "04",
    title: "Obra y dirección",
    duration: "4-12 meses",
    description:
      "Supervisamos obra cada semana, resolvemos incidencias y certificamos mensuales. Coordinación con demás técnicos.",
  },
  {
    step: "05",
    title: "Cierre y seguimiento",
    duration: "2 semanas + 12 meses",
    description:
      "Certificación final, manual de mantenimiento y asistencia técnica post-obra. Resolvemos ajustes menores sin coste adicional.",
  },
];

export const faqs = [
  {
    question: "¿Cuánto cuesta un proyecto de vivienda?",
    answer:
      "Un proyecto de vivienda unifamiliar (proyecto básico + ejecución + dirección) parte de 90.000€. El presupuesto de obra varía según calidades, desde 1.200€/m2 hasta 2.000€/m2 para acabados altos.",
  },
  {
    question: "¿Cuánto tiempo dura un proyecto?",
    answer:
      "Desde el primer contacto hasta entrega de llaves: 8-14 meses para proyectos de rehabilitación, 14-20 meses para obra nueva. La fase de proyecto son 2-4 meses.",
  },
  {
    question: "¿Necesito tener terreno o propiedad?",
    answer:
      "No. Podemos acompañar desde la búsqueda de terreno o propiedad, analizando viabilidad urbanística antes de la compra.",
  },
  {
    question: "¿Trabajáis en todo México?",
    answer:
      "Nuestra base está en Ciudad de México pero hemos ejecutado proyectos en Puebla, Querétaro y Guadalajara. Para proyectos fuera de la ciudad, cobramos desplazamientos.",
  },
  {
    question: "¿Qué incluye la dirección de obra?",
    answer:
      "Visitas semanales de Arquitecto, coordinación de industriales, validación de certificaciones mensuales, resolución de incidencias y recepción de obra. No incluye construcción.",
  },
];

export const contact = {
  address: "Colonia Roma Norte, Ciudad de México",
  city: "Ciudad de México, México",
  postal: "06700",
  phone: "+52 55 1234 5678",
  email: "hola@atelierno.mx",
  schedule: "Lunes a jueves, 9:00-14:00 y 16:00-18:00",
  metro: "Estación Roma (L8)",
  mapEmbed: "https://www.google.com/maps/embed?pb=...",
};