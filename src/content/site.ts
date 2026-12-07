import type { SiteContent } from "./types";

// Fuente de hechos: legacy/index.html y legacy/dra-vannia-maldonado.html.
// Todo lo que no estaba en esos archivos está marcado con TODO(confirmar con la doctora).

const CASOS = "/images/casos-exito";

// Texto compartido de recuperación (referencia general tomada de las preguntas frecuentes
// del sitio anterior; NO es la evolución de un paciente en particular).
// TODO(confirmar con la doctora): esta «Referencia general» de recuperación viene del sitio anterior; confirmar o reemplazar con su propio criterio.
const referenciaRecuperacion = [
  {
    label: "Primera semana",
    detail: "Referencia general: inflamación y moretones mínimos, según la técnica ultrasónica.",
  },
  {
    label: "2 a 3 semanas",
    detail: "Referencia general: la mayoría de los moretones desaparece.",
  },
  {
    label: "3 meses",
    detail: "Referencia general: la inflamación ha bajado en su mayor parte.",
  },
  {
    label: "6 a 12 meses",
    detail: "Referencia general: el resultado final se aprecia por completo.",
  },
];


export const content: SiteContent = {
  doctor: {
    name: "Dra. Vannia Maldonado",
    fullName: "Dra. Vannia G. Maldonado Arzate",
    title: "Otorrinolaringóloga y Cirujana de Cabeza y Cuello",
    legalLine:
      "Dra. Vannia G. Maldonado Arzate · Otorrinolaringóloga y Cirujana de Cabeza y Cuello · Cédula profesional 12034973 · Cédula de especialidad 14404635",
    credentials: [
      // TODO(confirmar con la doctora): institución que expidió cada cédula (se debe mostrar en toda la publicidad).
      "Cédula profesional 12034973",
      "Cédula de especialidad 14404635",
    ],
    // Texto de la doctora, en primera persona, tal como lo entregó (docs/content/FUENTE-DE-VERDAD.md).
    bio: [
      "Soy la Dra. Vannia Maldonado. Estudié Medicina en la Facultad de Medicina de la UNAM y me especialicé en Otorrinolaringología y Cirugía de Cabeza y Cuello en la Ciudad de México, con aval de la UNAM.",
      "Mi pasión es la nariz. Por eso hice un fellowship en Rinología y Cirugía Plástica Facial en Cuenca, Ecuador, y estancias de observación en Cirugía Plástica Facial en Uberlândia, Brasil, y en Rinología y Cirugía de Base de Cráneo Anterior en Sevilla, España.",
      "Hoy me dedico a la rinoplastia ultrasónica estética y funcional: una cirugía que busca que respires mejor y que tu nariz se vea natural y en armonía con tu rostro. Como otorrinolaringóloga, reviso por dentro lo que muchas veces no se ve: el tabique, los cornetes y la vía aérea.",
      "Atiendo a niños y adultos en mi consultorio de Amerimed Hospitals en Mérida, y también en Valladolid. Me importa explicarte todo con calma, resolver cada duda y acompañarte desde la primera valoración hasta tu recuperación.",
    ],
    // TODO(confirmar con la doctora): frase personal de por qué eligió la rinoplastia y desde qué año atiende en Mérida.
    bioExcerpt:
      "Hoy me dedico a la rinoplastia ultrasónica estética y funcional: una cirugía que busca que respires mejor y que tu nariz se vea natural y en armonía con tu rostro.",
    training: [
      { kind: "Licenciatura", title: "Médica Cirujana", place: "Facultad de Medicina, UNAM" },
      { kind: "Especialidad", title: "Otorrinolaringología y Cirugía de Cabeza y Cuello", place: "Ciudad de México, con aval de la UNAM" },
      { kind: "Fellowship", title: "Rinología y Cirugía Plástica Facial", place: "Cuenca, Ecuador" },
      { kind: "Observership", title: "Cirugía Plástica Facial", place: "Uberlândia, Brasil" },
      { kind: "Observership", title: "Rinología y Cirugía de Base de Cráneo Anterior", place: "Sevilla, España" },
      { kind: "Diplomado", title: "Rinología y Cirugía Facial", place: "UNAM" },
      { kind: "Diplomado", title: "Laringología, Fonocirugía y Reconstrucción de la Vía Aérea" },
      { kind: "Diplomado", title: "Vértigo y Trastornos del Equilibrio" },
      { kind: "Certificación", title: "Otorrinolaringología y Cirugía de Cabeza y Cuello", place: "Consejo Mexicano de ORL y CCC" },
      { kind: "Sociedad", title: "Socia numeraria", place: "Sociedad Mexicana de ORL y CCC" },
      { kind: "Sociedad", title: "Socia", place: "Sociedad Mexicana de Rinología y Cirugía Plástica Facial" },
    ],
    // TODO(confirmar con la doctora): años de cada formación (hoy no se muestran) y la institución de los diplomados sin sede.
    portrait: {
      src: "/vannia.jpg",
      alt: "Retrato de la Dra. Vannia Maldonado, otorrinolaringóloga en Mérida, Yucatán",
    },
    shortBio:
      "Soy otorrinolaringóloga y cirujana de cabeza y cuello por la UNAM, con fellowship en Rinología y Cirugía Plástica Facial. Atiendo a niños y adultos en Mérida.",
    quote: "Me importa explicarte todo con calma, resolver cada duda y acompañarte desde la primera valoración hasta tu recuperación.",
    // Opcional: portraitVideo: { src: "/video/vannia.mp4", poster: "/vannia.jpg" },
    // Opcional: signature: { src: "/brand/firma.svg", alt: "Firma de la Dra. Vannia Maldonado" },
    phoneDisplay: "999 991 5653",
    phoneE164: "+529999915653",
    whatsappNumber: "529999915653",
    email: "orl.vannia.maldonado@gmail.com",
    address:
      "Amerimed Hospitals, consultorio 401. Calle 149, Tablajes 27790 y 24540, Chichí Suárez, 97306 Mérida, Yucatán. Entrada por Héroes.",
    city: "Mérida, Yucatán",
    // TODO(confirmar con la doctora): enlace de Google Maps del consultorio.
    secondaryLocation: {
      name: "Valladolid, Yucatán",
      note: "Próximamente. Consulta disponibilidad por WhatsApp.",
      // TODO(confirmar con la doctora): dirección y días de consulta en Valladolid.
    },
    schedule: "Tardes lunes, martes y jueves · mañanas miércoles y viernes · sábados a mediodía",
    // TODO(confirmar con la doctora): horas exactas (según Doctoralia).
    payment: "Efectivo y transferencia. Por ahora solo atención privada: no se aceptan aseguradoras.",
    doctoraliaUrl: "https://www.doctoralia.com.mx/perfil/vannia-maldonado",
    socials: [
      { label: "Instagram @dra.vannia.maldonado", url: "https://www.instagram.com/dra.vannia.maldonado" },
      { label: "Doctoralia", url: "https://www.doctoralia.com.mx/perfil/vannia-maldonado" },
    ],
  },

  hero: {
    eyebrow: "Otorrinolaringología · Mérida, Yucatán",
    headline: "Rinoplastia ultrasónica *estética y funcional* en Mérida",
    subhead:
      "Soy la Dra. Vannia Maldonado, otorrinolaringóloga y cirujana de cabeza y cuello por la UNAM, con fellowship en Rinología y Cirugía Plástica Facial. Te ayudo a respirar mejor y a sentirte bien con tu perfil.",
    primaryCta: "Agenda tu valoración",
    secondaryCta: "Escríbeme por WhatsApp",
    trust: {
      link: "5/5 en Doctoralia · 61 opiniones",
      text: "Amerimed Hospitals, consultorio 401 · Certificada por el Consejo Mexicano de ORL y CCC",
      href: "https://www.doctoralia.com.mx/perfil/vannia-maldonado",
    },
    stats: [
      { value: "5/5", label: "En Doctoralia" },
      { value: "61", label: "Opiniones" },
      { value: "4", label: "Países de formación" },
    ],
  },

  story: {
    intro: "Mi camino, paso a paso.",
    // Capítulos hechos solo con datos de la doctora. TODO(confirmar con la doctora): frase personal de por qué eligió la rinoplastia y años de cada etapa.
    chapters: [
      {
        id: "medicina",
        kicker: "Capítulo 01",
        title: "Medicina en la UNAM",
        body: "Estudié Medicina en la Facultad de Medicina de la UNAM.",
      },
      {
        id: "especialidad",
        kicker: "Capítulo 02",
        title: "Otorrinolaringología y Cirugía de Cabeza y Cuello",
        body: "Me especialicé en la Ciudad de México, con aval de la UNAM. Hoy estoy certificada por el Consejo Mexicano de Otorrinolaringología y Cirugía de Cabeza y Cuello.",
      },
      {
        id: "nariz",
        kicker: "Capítulo 03",
        title: "Mi pasión es la nariz",
        body: "Hice un fellowship en Rinología y Cirugía Plástica Facial en Cuenca, Ecuador, y estancias de observación en Uberlândia, Brasil, y en Sevilla, España.",
      },
      {
        id: "hoy",
        kicker: "Capítulo 04",
        title: "Hoy, en Mérida",
        body: "Me dedico a la rinoplastia ultrasónica estética y funcional, y atiendo a niños y adultos en Amerimed Hospitals, en Mérida, y también en Valladolid.",
        image: {
          src: "/vannia.jpg",
          alt: "La Dra. Vannia Maldonado, otorrinolaringóloga, en retrato",
        },
      },
    ],
  },

  cases: {
    intro:
      "Cada caso es una persona, una duda y un plan distinto. Estas fotos son de pacientes reales que autorizaron mostrarlas. Los resultados varían según la anatomía, el tipo de piel y los objetivos de cada persona.",
    items: [
      {
        slug: "caso-1",
        title: "Caso 1 · Perfil de la nariz",
        patientAlias: "Paciente A",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso (¿rinoplastia ultrasónica? ¿abierta o cerrada? ¿procedimientos combinados?).
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real, edad si se puede mostrar, y si había queja funcional (respiración).
        concern:
          "Llegó a consulta con una inquietud sobre el perfil de su nariz y con la duda de siempre: ¿se va a ver natural?",
        // TODO(confirmar con la doctora): qué se corrigió y cómo se planeó este caso.
        approach:
          "Valoramos su rostro completo, hablamos de lo que quería y de lo que era posible, y planeamos la cirugía con simulación digital. En quirófano se trabajó el hueso con ultrasonido para conservar los tejidos blandos.",
        // TODO(confirmar con la doctora): fecha de la foto «después» (cuánto tiempo después de la cirugía) y descripción real de la recuperación de este paciente.
        outcome:
          "Compara las dos fotos de perfil: el cambio buscó armonía con el rostro, no una nariz «operada». Cada recuperación es distinta; esta es la referencia general que doy en consulta.",
        recoveryTimeline: referenciaRecuperacion,
        composite: {
          src: `${CASOS}/Caso 1/WhatsApp Image 2026-05-02 at 19.52.50 (1).jpeg`,
          alt: "Fotografías de perfil de la paciente A, antes (izquierda) y después (derecha) de la rinoplastia",
        },
        // El sitio anterior usaba este video para el Caso 1 (está en la carpeta «Antes y después»).
        video: {
          src: `${CASOS}/Antes y después/WhatsApp Video 2026-05-02 at 19.49.29.mp4`,
          poster: `${CASOS}/Caso 1/WhatsApp Image 2026-05-02 at 19.52.50 (1).jpeg`,
        },
        tags: ["Rinoplastia", "Perfil", "Ultrasónica"],
      },
      {
        slug: "caso-2",
        title: "Caso 2 · Armonía con el rostro",
        patientAlias: "Paciente B",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso.
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real de este paciente.
        concern:
          "Quería que su nariz se viera en equilibrio con el resto de su cara, y llegó con muchas preguntas sobre la recuperación.",
        // TODO(confirmar con la doctora): detalle técnico real del abordaje.
        approach:
          "Empezamos por escuchar qué le incomodaba y qué no quería cambiar. Con esa base planeamos juntas el resultado antes de entrar a quirófano.",
        // TODO(confirmar con la doctora): evolución real y tiempo transcurrido entre fotos.
        outcome:
          "Las fotos muestran el perfil antes y después. Lo que buscamos es que el cambio se note en ti y no en el rostro de alguien más.",
        recoveryTimeline: referenciaRecuperacion,
        composite: {
          src: `${CASOS}/Caso 2/WhatsApp Image 2026-05-02 at 19.53.17.jpeg`,
          alt: "Fotografías de perfil de la paciente B, antes (izquierda) y después (derecha) de la rinoplastia",
        },
        video: {
          src: `${CASOS}/Caso 2/WhatsApp Video 2026-05-02 at 19.53.21.mp4`,
          poster: `${CASOS}/Caso 2/WhatsApp Image 2026-05-02 at 19.53.17.jpeg`,
        },
        tags: ["Rinoplastia", "Armonía facial"],
      },
      {
        slug: "caso-3",
        title: "Caso 3 · Un perfil más definido",
        patientAlias: "Paciente C",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso.
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real.
        concern:
          "Llegó con una idea clara de lo que no le gustaba de su perfil y con el temor de que la cirugía la dejara con un resultado artificial.",
        // TODO(confirmar con la doctora): qué estructura se trabajó y cómo.
        approach:
          "Revisamos su caso con calma, definimos objetivos realistas y elegimos el abordaje que mejor se ajustaba a su anatomía.",
        // TODO(confirmar con la doctora): evolución real y tiempo entre fotos.
        outcome:
          "Antes y después, en la misma vista de perfil y con el mismo fondo. Cada paciente cicatriza a su ritmo, y por eso damos seguimiento.",
        recoveryTimeline: referenciaRecuperacion,
        composite: {
          src: `${CASOS}/Caso 3/WhatsApp Image 2026-05-02 at 19.54.25.jpeg`,
          alt: "Fotografías de perfil de la paciente C, antes (izquierda) y después (derecha) de la rinoplastia",
        },
        video: {
          src: `${CASOS}/Caso 3/WhatsApp Video 2026-05-02 at 19.54.43.mp4`,
          poster: `${CASOS}/Caso 3/WhatsApp Image 2026-05-02 at 19.54.25.jpeg`,
        },
        tags: ["Rinoplastia", "Perfil"],
      },
      {
        slug: "caso-4",
        title: "Caso 4 · Del consultorio a la recuperación",
        patientAlias: "Paciente D",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso.
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real.
        concern:
          "Quería ver con sus propios ojos cómo podía verse su perfil antes de decidir si operarse.",
        // TODO(confirmar con la doctora): detalles de la planeación y del procedimiento.
        approach:
          "Usamos simulación digital en la consulta para ponernos de acuerdo sobre el objetivo. Después, la cirugía se hizo con técnica ultrasónica.",
        // TODO(confirmar con la doctora): evolución real; indicar qué muestran las dos imágenes (¿antes y después en distintas etapas?).
        outcome:
          "La imagen reúne dos momentos de su proceso. Es una forma de mostrar que el cambio es gradual y que el resultado se asienta con los meses.",
        recoveryTimeline: referenciaRecuperacion,
        composite: {
          src: `${CASOS}/Caso 4/WhatsApp Image 2026-05-02 at 19.56.14.jpeg`,
          alt: "Fotografía de perfil de la paciente D con un recuadro circular que muestra otro momento de su proceso",
        },
        video: {
          src: `${CASOS}/Caso 4/WhatsApp Video 2026-05-02 at 19.55.43.mp4`,
          poster: `${CASOS}/Caso 4/WhatsApp Image 2026-05-02 at 19.56.14.jpeg`,
        },
        tags: ["Rinoplastia", "Recuperación"],
      },
      {
        slug: "caso-5",
        title: "Caso 5 · Las primeras horas",
        patientAlias: "Paciente E",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso.
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real.
        concern:
          "Se acercó a consulta queriendo mejorar el perfil de su nariz y entender qué implicaba la cirugía.",
        // TODO(confirmar con la doctora): abordaje real (abierta o cerrada) y qué se trabajó.
        approach:
          "Le expliqué las opciones, los tiempos y los cuidados. Planeamos el resultado juntas y el procedimiento se realizó con técnica ultrasónica.",
        // TODO(confirmar con la doctora): las fotos de este caso muestran el posoperatorio inmediato (se ven puntos de sutura). Confirmar que se pueden publicar, qué tiempo pasó y si existe una foto de resultado a meses de la cirugía.
        outcome:
          "Estas fotos muestran el antes y las primeras horas después de la cirugía, no el resultado final. La nariz sigue cambiando durante los meses siguientes, y por eso damos seguimiento.",
        recoveryTimeline: referenciaRecuperacion,
        // Las dos imágenes del Caso 5 son collages (el sitio anterior las etiquetaba como «antes» y «después», pero ninguna es una sola toma).
        composite: {
          src: `${CASOS}/Caso 5/WhatsApp Image 2026-05-02 at 19.59.09.jpeg`,
          alt: "Dos fotografías de perfil de la paciente E: a la izquierda antes de la cirugía y a la derecha en el posoperatorio inmediato",
        },
        tags: ["Rinoplastia", "Posoperatorio"],
      },
      {
        slug: "antes-y-despues",
        title: "Antes y después · Resultado sutil y natural",
        patientAlias: "Paciente F",
        // TODO(confirmar con la doctora): procedimiento exacto de este caso.
        procedure: "Rinoplastia ultrasónica",
        // TODO(confirmar con la doctora): motivo de consulta real.
        concern:
          "No buscaba un cambio drástico. Quería un ajuste discreto que se viera natural en su rostro.",
        // TODO(confirmar con la doctora): qué se corrigió exactamente.
        approach:
          "Para un cambio sutil, la precisión importa. Planeamos con simulación digital y trabajamos el hueso con ultrasonido, cuidando los tejidos blandos.",
        // TODO(confirmar con la doctora): tiempo entre fotos y evolución real.
        outcome:
          "Las fotos comparan el perfil antes y después. Un resultado sutil es el que otros notan sin saber exactamente qué cambió.",
        recoveryTimeline: referenciaRecuperacion,
        composite: {
          src: `${CASOS}/Antes y después/comparison.jpeg`,
          alt: "Comparación de perfil de la paciente F, antes (izquierda) y después (derecha) de la rinoplastia",
          width: 1080,
          height: 1080,
        },
        tags: ["Rinoplastia", "Resultado natural"],
      },
    ],
  },

  // Servicio principal y otros servicios: texto de la doctora.
  mainService: {
    name: "Rinoplastia ultrasónica estética y funcional",
    intro:
      "La rinoplastia estética y funcional mejora la forma de tu nariz y, al mismo tiempo, cómo respiras. En una sola cirugía puedo corregir una giba, una punta caída o una nariz desviada, y también el tabique y los cornetes que te impiden respirar bien. Trabajo con técnica ultrasónica: un instrumento que moldea el hueso con precisión y cuida los tejidos de alrededor. Mi objetivo es un resultado natural, que se vea como tú y que funcione.",
    forYouTitle: "¿Es para ti?",
    forYou: [
      "Te gustaría cambiar algo de tu perfil: giba, punta, ancho o asimetría.",
      "Respiras mal por la nariz o vives con la nariz tapada.",
      "Tuviste un golpe o fractura nasal.",
      "Ya te operaste y no quedaste conforme con la forma o con la respiración.",
    ],
  },

  services: [
    {
      id: "consulta-orl",
      name: "Consulta de otorrinolaringología (niños y adultos)",
      summary:
        "Oído tapado, sinusitis, dolor de garganta, alergias, vértigo: valoración completa con el equipo necesario en consultorio.",
      details: [],
      price: "$1,200 primera vez · $1,200 subsecuente",
    },
    {
      id: "septoplastia",
      name: "Septoplastia",
      summary: "Corrige la desviación del tabique para que respires mejor. Cirugía ambulatoria.",
      details: [],
      price: "Cotización tras valoración",
    },
    {
      id: "turbinoplastia",
      name: "Turbinoplastia",
      summary: "Reduce los cornetes inflamados que tapan la nariz. Se puede combinar con septoplastia o rinoplastia.",
      details: [],
      price: "Cotización tras valoración",
    },
    {
      id: "lavado-oidos",
      name: "Lavado y limpieza de oídos",
      summary: "Retiro de cerumen impactado con visión directa.",
      details: [],
      // TODO(confirmar con la doctora): precio del lavado de oídos (no se muestra hasta confirmarlo).
    },
  ],

  // Reseñas de Doctoralia, textuales, solo con iniciales. Fuente: perfil de Doctoralia.
  reviews: {
    rating: "5 de 5",
    count: 61,
    url: "https://www.doctoralia.com.mx/perfil/vannia-maldonado",
    mostMentioned: "Explicaciones detalladas, dedicación durante la visita y puntualidad.",
  },
  testimonials: [
    { name: "J. H.", date: "Octubre 2024", procedure: "Rinoplastia", text: "Llevo dos meses desde que me operé la nariz y todo muy bien", rating: 5 },
    { name: "J. S.", date: "Diciembre 2026", procedure: "Explicaciones", text: "Extremadamente clara al explicar, no deja ninguna duda sin contestar", rating: 5 },
    { name: "C. G.", date: "Agosto 2026", procedure: "Seguimiento", text: "Me explicó todo muy claro y hay claro seguimiento", rating: 5 },
    { name: "A. R.", date: "Mayo 2026", procedure: "Confianza", text: "La doctora súper profesional y brinda mucha confianza", rating: 5 },
    { name: "L. A.", date: "Septiembre 2026", procedure: "Trato", text: "Atendió todas mis dudas y fue muy amable y paciente", rating: 5 },
    { name: "R. L.", date: "Enero 2026", procedure: "Pacientes pediátricos", text: "La Doctora fue muy empática y profesional con su trato", rating: 5 },
    { name: "P. R.", date: "Septiembre 2026", procedure: "Consulta de otorrino", text: "Será mi otorrino de cabecera", rating: 5 },
  ],

  faqs: [
    {
      q: "¿Qué diferencia hay entre rinoplastia estética y funcional?",
      a: "La estética cambia la forma; la funcional mejora la respiración. Muchas personas necesitan ambas, y se hacen en la misma cirugía.",
    },
    {
      q: "¿Qué ventaja tiene la técnica ultrasónica?",
      a: "Permite moldear el hueso con más precisión y cuidar mejor los tejidos blandos. La recuperación de cada paciente es distinta.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "La valoración cuesta $1,200. La cirugía se cotiza después de la valoración, porque depende de cada caso.",
    },
    {
      q: "¿Aceptas seguros médicos? ¿Cómo se paga?",
      a: "Por ahora atiendo solo de forma privada. Formas de pago: efectivo y transferencia.",
    },
    {
      q: "¿Cuánto dura la recuperación de la rinoplastia ultrasónica?",
      a: "Con la técnica ultrasónica el trauma quirúrgico es menor, y eso suele traducirse en una recuperación más amable que con la técnica tradicional. Como referencia: en la primera semana la inflamación y los moretones suelen ser mínimos y muchas personas retoman sus actividades normales; entre 2 y 3 semanas desaparece la mayoría de los moretones; a los 3 meses el resultado se ha estabilizado en buena parte. Cada persona evoluciona a su ritmo.",
      // TODO(confirmar con la doctora): texto general conservador tomado del sitio anterior; la doctora debe dar su respuesta propia (días de férula, regreso al trabajo, resultado final, dolor).
    },
    {
      q: "¿Duele la cirugía? ¿Qué anestesia se usa?",
      a: "Se usa anestesia general: duermes durante todo el procedimiento y no sientes la cirugía. Despiertas en recuperación con el procedimiento terminado. Después puede haber molestias leves, que se manejan con los medicamentos que te indique.",
      // TODO(confirmar con la doctora): texto general conservador tomado del sitio anterior; la doctora debe dar su respuesta propia (días de férula, regreso al trabajo, resultado final, dolor).
    },
    {
      q: "¿Cuándo veré mis resultados finales?",
      a: "Los resultados evolucionan con el tiempo. Al mes ya se aprecian cambios; a los 3 meses ha bajado la mayor parte de la inflamación; entre los 6 y los 12 meses se ve el resultado final completo. La técnica ultrasónica permite cambios más precisos, y la planeación digital te ayuda a anticipar el objetivo.",
      // TODO(confirmar con la doctora): texto general conservador tomado del sitio anterior; la doctora debe dar su respuesta propia (días de férula, regreso al trabajo, resultado final, dolor).
    },
    {
      q: "¿Necesito tiempo libre del trabajo?",
      a: "Como referencia: trabajo de oficina, de 1 a 2 semanas (por los moretones visibles); trabajo físico o con exposición al público, de 2 a 3 semanas; deporte o actividad física intensa, una pausa de 3 a 4 semanas. Muchos pacientes regresan antes porque se sienten bien, pero lo definimos contigo en la consulta.",
      // TODO(confirmar con la doctora): texto general conservador tomado del sitio anterior; la doctora debe dar su respuesta propia (días de férula, regreso al trabajo, resultado final, dolor).
    },
  ],

  // Proceso real de la doctora (docs/content/FUENTE-DE-VERDAD.md), con sus palabras.
  journey: {
    eyebrow: "Tu recorrido",
    title: "De la valoración *a tu recuperación.*",
    intro: "Así te acompaño en cada paso.",
    steps: [
      {
        label: "Valoración ($1,200)",
        text: "Analizo tu rostro y tus proporciones, reviso tu respiración por dentro y platicamos qué te gustaría lograr.",
      },
      {
        label: "Plan personalizado y cotización",
        text: "Te explico qué se puede hacer en tu caso y te entrego tu cotización.",
      },
      {
        label: "Estudios prequirúrgicos",
        text: "Tomografía, exámenes de sangre y electrocardiograma, que se envían al menos 8 días antes de la cirugía.",
      },
      {
        label: "Día de la cirugía",
        text: "Cirugía ambulatoria en hospital: llegas con acompañante y te vas a casa el mismo día con tus indicaciones y recetas.",
      },
      {
        label: "Seguimiento",
        text: "Citas de revisión para retirar la férula y acompañarte en tu recuperación.",
      },
    ],
  },

  booking: {
    title: "Agenda tu valoración",
    intro:
      "Cuéntame qué te preocupa y cuándo te gustaría venir. Te escucho, evalúo tu caso y te explico tus opciones para que decidas con toda la información.",
    reasons: [
      { id: "rinoplastia", label: "Rinoplastia (estética o funcional)" },
      { id: "septoplastia", label: "Septoplastia / dificultad para respirar" },
      { id: "valoracion", label: "Valoración de otorrinolaringología" },
      { id: "otro", label: "Otro motivo" },
    ],
    reassurance: [
      "Cada consulta es privada y personalizada.",
      "Valoración: $1,200. Pago en efectivo o transferencia.",
      "Atiendo a niños y adultos.",
      "Amerimed Hospitals, consultorio 401, Mérida. Entrada por Héroes.",
    ],
    whatsappText: "Hola Dra. Vannia, me gustaría agendar una valoración de rinoplastia.",
    // TODO(confirmar con la doctora): texto de WhatsApp prellenado (el archivo de contenido no lo incluye; se mantiene el actual).
    doctoraliaLabel: "Agenda en Doctoralia",
  },

  seo: {
    title: "Rinoplastia ultrasónica en Mérida | Dra. Vannia Maldonado",
    description:
      "Otorrinolaringóloga UNAM con fellowship en Rinología y Cirugía Plástica Facial. Rinoplastia estética y funcional en Mérida y Valladolid.",
    keywords: [
      "rinoplastia Mérida",
      "rinoplastía Mérida",
      "rinoplastia ultrasónica",
      "rinoplastia funcional",
      "septoplastia Mérida",
      "otorrino Mérida",
      "otorrinolaringólogo Valladolid",
      "desviación de tabique",
      "nariz tapada",
    ],
  },
};
