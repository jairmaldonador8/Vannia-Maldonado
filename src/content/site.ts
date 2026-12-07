import type { SiteContent } from "./types";

// Fuente de hechos: legacy/index.html y legacy/dra-vannia-maldonado.html.
// Todo lo que no estaba en esos archivos está marcado con TODO(confirmar con la doctora).

const CASOS = "/images/casos-exito";

// Texto compartido de recuperación (referencia general tomada de las preguntas frecuentes
// del sitio anterior; NO es la evolución de un paciente en particular).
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

const miLinea = "Mi trabajo empieza escuchándote.";

export const content: SiteContent = {
  doctor: {
    name: "Dra. Vannia Maldonado",
    title: "Otorrinolaringóloga · Rinoplastia ultrasónica",
    credentials: [
      "Médica Cirujana, Facultad de Medicina, UNAM",
      "Especialista en Otorrinolaringología y Cirugía de Cabeza y Cuello (Ciudad de México, aval UNAM)",
      "Certificada por el Consejo Mexicano de Otorrinolaringología y Cirugía de Cabeza y Cuello",
      "Socio numerario de la Sociedad Mexicana de Otorrinolaringología",
      "Socio numerario de la Sociedad Mexicana de Rinología y Cirugía Plástica Facial",
      "Fellowship en Rinología y Cirugía Plástica Facial — Cuenca, Ecuador",
      "Rotación en Rinología y Cirugía de Base de Cráneo Anterior — Sevilla, España",
      "Rotación en Rinología y Cirugía Plástica Facial — Uberlandia, Brasil",
      "Diplomados: Rinología y Cirugía Facial (UNAM), Laringología y Fonocirugía, Vértigo y Trastornos del Equilibrio",
      // TODO(confirmar con la doctora): indicar a qué título corresponde cada cédula (licenciatura / especialidad).
      "Cédulas profesionales 12034973 / 14404635",
    ],
    portrait: {
      src: "/vannia.jpg",
      alt: "Retrato de la Dra. Vannia Maldonado, otorrinolaringóloga en Mérida, Yucatán",
    },
    shortBio:
      "Soy otorrinolaringóloga y me formé en México, Brasil, España y Ecuador. Opero con rinoplastia ultrasónica y atiendo a adultos y niños en Mérida. " + miLinea,
    quote: "Me importa explicarte todo con calma, resolver cada duda y acompañarte desde la primera valoración hasta tu recuperación.",
    // Opcional: portraitVideo: { src: "/video/vannia.mp4", poster: "/vannia.jpg" },
    // Opcional: signature: { src: "/brand/firma.svg", alt: "Firma de la Dra. Vannia Maldonado" },
    phoneDisplay: "999 991 5653",
    phoneE164: "+529999915653",
    whatsappNumber: "529999915653",
    address:
      "Hospitalia Zona Médica, Amerimed Hospitals, Consultorio 401. Calle 149, Tablajes 27790 y 24540, Chichí Suárez, Mérida, Yucatán 97306",
    city: "Mérida, Yucatán",
    // TODO(confirmar con la doctora): enlace de Google Maps del consultorio (no existe en el sitio anterior).
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/dra.vannia.maldonado" },
      {
        label: "Doctoralia",
        url: "https://www.doctoralia.com.mx/vannia-maldonado/otorrinolaringologo/yucatan",
      },
    ],
  },

  hero: {
    eyebrow: "Otorrinolaringología · Mérida, Yucatán",
    headline: "Tu nariz, *tu mejor perfil.*",
    subhead:
      "Rinoplastia ultrasónica con formación internacional y sensibilidad mexicana. Conoce mi historia, mi técnica y los casos de quienes ya confiaron en ella.",
    primaryCta: "Agendar valoración",
    secondaryCta: "Ver casos reales",
    // Cifras del sitio anterior (corte: abril de 2026).
    // TODO(confirmar con la doctora): actualizar el número y la calificación de reseñas de Doctoralia antes de publicar.
    stats: [
      { value: "44", label: "Reseñas verificadas en Doctoralia" },
      { value: "4.9/5", label: "Calificación promedio" },
      { value: "4", label: "Países de formación" },
    ],
  },

  story: {
    intro:
      "Detrás de cada cirugía hay una vida. Por eso quiero que me conozcas antes de conocer el quirófano. Esta es mi historia, en capítulos.",
    chapters: [
      {
        id: "origen",
        kicker: "Capítulo 01",
        title: "Por qué la otorrinolaringología",
        // TODO(confirmar con la doctora): contar con sus palabras qué la llevó a elegir la medicina y luego la otorrinolaringología (anécdota, persona, momento).
        body: "Elegí la medicina para cuidar personas. Elegí la otorrinolaringología porque en una sola especialidad caben respirar, oír, hablar y también el rostro con el que te presentas al mundo. Ahí entendí que podía tratar la función y cuidar la forma al mismo tiempo.",
      },
      {
        id: "unam",
        kicker: "Capítulo 02",
        title: "Médica cirujana por la UNAM",
        body: "Me formé como Médica Cirujana en la Facultad de Medicina de la Universidad Nacional Autónoma de México. Ahí aprendí el rigor que todavía aplico en cada diagnóstico: primero entender, después operar.",
        // TODO(confirmar con la doctora): años de estudio y un recuerdo de la carrera que valga la pena contar.
      },
      {
        id: "especialidad",
        kicker: "Capítulo 03",
        title: "La especialidad, en la Ciudad de México",
        body: "Hice la especialidad en Otorrinolaringología y Cirugía de Cabeza y Cuello en la Ciudad de México, con aval de la UNAM. Hoy estoy certificada por el Consejo Mexicano de la especialidad y soy socio numerario de la Sociedad Mexicana de Otorrinolaringología.",
        // TODO(confirmar con la doctora): sede/hospital y años de la residencia.
      },
      {
        id: "tres-paises",
        kicker: "Capítulo 04",
        title: "Tres países para aprender a ver la nariz",
        body: "Quise aprender de quienes hacen la cirugía nasal de otra manera. Estuve en Uberlandia, Brasil, en Rinología y Cirugía Plástica Facial, y en Sevilla, España, en Rinología y Cirugía de Base de Cráneo Anterior. Después completé un Fellowship en Rinología y Cirugía Plástica Facial en Cuenca, Ecuador.",
        // TODO(confirmar con la doctora): años y duración de cada estancia; qué aprendió en cada lugar que cambió su manera de operar.
      },
      {
        id: "tecnica",
        kicker: "Capítulo 05",
        title: "La técnica que decidí dominar",
        body: "La rinoplastia ultrasónica trabaja el hueso nasal con ondas ultrasónicas, con precisión submilimétrica y sin dañar la mucosa, los cartílagos ni los vasos sanguíneos. Para ti significa una cirugía más controlada y, en general, menos inflamación y menos moretones que con la técnica tradicional. Sigo estudiándola cada día.",
        // TODO(confirmar con la doctora): cuándo y dónde aprendió la técnica ultrasónica, y qué equipo usa.
      },
      {
        id: "filosofia",
        kicker: "Capítulo 06",
        title: "Cada nariz es un proyecto único",
        body: "No busco una nariz «de catálogo». Busco que tu perfil se vea como tú, y que respires mejor si lo necesitas. Antes de operar, planeamos juntas con simulación digital cómo podría verse el resultado.",
      },
      {
        id: "hoy",
        kicker: "Capítulo 07",
        title: "Hoy, en Mérida",
        body: "Atiendo en Hospitalia Zona Médica, en Mérida, a adultos y a niños de cualquier edad, también a niños con autismo y a adultos mayores, con paciencia y sin prisa. Tu consulta es privada y está pensada para que decidas con toda la información.",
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
          alt: "Fotografías de perfil de la paciente A, antes (izquierda) y después (derecha) de la rinoplastía",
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
          alt: "Fotografías de perfil de la paciente B, antes (izquierda) y después (derecha) de la rinoplastía",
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
          alt: "Fotografías de perfil de la paciente C, antes (izquierda) y después (derecha) de la rinoplastía",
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
          alt: "Comparación de perfil de la paciente F, antes (izquierda) y después (derecha) de la rinoplastía",
          width: 1080,
          height: 1080,
        },
        tags: ["Rinoplastia", "Resultado natural"],
      },
    ],
  },

  services: [
    {
      id: "cirugia-nasal",
      name: "Cirugía nasal estética y funcional",
      summary:
        "El centro de mi práctica: rinoplastias que cuidan la armonía de tu rostro y también tu respiración.",
      details: [
        "Rinoplastia ultrasónica",
        "Rinoplastia abierta",
        "Rinoplastia estética",
        "Rinoplastia correctora o funcional",
        "Septoplastia nasal",
        "Reparación de fractura nasal",
        "Cirugía de cornetes",
      ],
    },
    {
      id: "cirugia-facial",
      name: "Cirugía facial complementaria",
      summary:
        "Procedimientos faciales que se planean junto con la cirugía nasal para que el conjunto se vea equilibrado.",
      details: [
        "Rinoplastia + bichectomía",
        "Bichectomía (bolsas de Bichat)",
        "Blefaroplastia (párpados)",
        "Otoplastia (orejas)",
        "Toxina botulínica estética",
        "Retiro de lunares",
      ],
    },
    {
      id: "orl-general",
      name: "Otorrinolaringología general",
      summary: "Atención de oído, nariz y garganta para adultos y niños, con diagnóstico y tratamiento a tu medida.",
      details: [
        "Sinusitis crónica y aguda",
        "Cirugía de pólipos nasales",
        "Cirugía endoscópica nasosinusal",
        "Amigdalectomía y adenoidectomía",
        "Vértigo y trastornos del equilibrio",
        "Trastornos de la voz",
        "Lavado de oídos",
      ],
    },
    {
      id: "necesidades-especiales",
      name: "Pacientes con necesidades especiales",
      summary:
        "Atención paciente y empática para niños con autismo, adultos mayores y quienes necesitan un trato especialmente cuidadoso.",
      details: [
        "Niños con autismo",
        "Adultos mayores",
        "Otitis recurrente pediátrica",
        "Adenoides y amigdalitis",
        "Problemas respiratorios",
        "Audiometría infantil",
        "Hipoacusia infantil",
      ],
    },
  ],

  // Reseñas verificadas de Doctoralia, tal como aparecen en el sitio anterior.
  // TODO(confirmar con la doctora): confirmar que puede publicar los nombres tal como aparecen en Doctoralia (algunos son iniciales o nombre de pila).
  testimonials: [
    {
      name: "Ruben Loria",
      text: "Mi hija fue la paciente, tiene autismo. La Doctora fue muy empática y profesional con su trato. Me gustó cómo le revisó los oídos, la nariz y los ojos, con mucho cuidado y siempre interactuando con ella para tranquilizarla. Mi hija se sintió muy cómoda y cooperó. Mi esposa y yo la recomendamos ampliamente.",
      procedure: "Primera visita de otorrinolaringología (paciente pediátrica)",
      rating: 5,
    },
    {
      name: "Marel",
      text: "Amable y muy profesional en su trabajo. Cuenta con los aparatos necesarios para la consulta.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
    {
      name: "Iker",
      text: "Excelente Dra., muy cuidadosa, profesional, la recomiendo 100%.",
      procedure: "Lavado de oídos",
      rating: 5,
    },
    {
      name: "Diego Caro",
      text: "Todo excelente, atención de 10, la súper recomiendo.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
    {
      name: "Alicia Soto",
      text: "Muy buena atención de la Dra., llevé a mi abuelito y fue muy cuidadosa y atenta con los procedimientos que le realizó. Es muy buena, la recomiendo mucho.",
      procedure: "Adulto mayor · Primera visita",
      rating: 5,
    },
    {
      name: "ATG",
      text: "Una doctora muy profesional y muy buen trato. La recomiendo.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
    {
      name: "Christian",
      text: "Muy buena atención y revisión de la Dra., es muy atenta y nos dio mucha confianza, la recomendamos ampliamente.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
    {
      name: "Román Campos",
      text: "Muy amable y clara la doctora, con las dudas que tenía acerca de la consulta.",
      procedure: "Consulta de valoración para rinoplastia",
      rating: 5,
    },
    {
      name: "Carlos Victoria",
      text: "Excelente atención. Muy atenta y profesional. Muy buenas instalaciones.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
    {
      name: "Sergio Narvaez",
      text: "Todo bien. Pero faltó que respondiera aunque sea un mensaje para seguimiento a mi padecimiento. Pero se me hace una buena doctora.",
      procedure: "Primera visita de otorrinolaringología",
      rating: 5,
    },
  ],

  faqs: [
    {
      q: "¿Cuánto dura la recuperación de la rinoplastia ultrasónica?",
      a: "Con la técnica ultrasónica el trauma quirúrgico es menor, y eso suele traducirse en una recuperación más amable que con la técnica tradicional. Como referencia: en la primera semana la inflamación y los moretones suelen ser mínimos y muchas personas retoman sus actividades normales; entre 2 y 3 semanas desaparece la mayoría de los moretones; a los 3 meses el resultado se ha estabilizado en buena parte. Cada persona evoluciona a su ritmo.",
    },
    {
      q: "¿Duele la cirugía? ¿Qué anestesia se usa?",
      a: "Se usa anestesia general: duermes durante todo el procedimiento y no sientes la cirugía. Despiertas en recuperación con el procedimiento terminado. Después puede haber molestias leves, que se manejan con los medicamentos que te indique.",
    },
    {
      q: "¿Cuándo veré mis resultados finales?",
      a: "Los resultados evolucionan con el tiempo. Al mes ya se aprecian cambios; a los 3 meses ha bajado la mayor parte de la inflamación; entre los 6 y los 12 meses se ve el resultado final completo. La técnica ultrasónica permite cambios más precisos, y la planeación digital te ayuda a anticipar el objetivo.",
    },
    {
      q: "¿Puedo combinar la rinoplastia con otros procedimientos?",
      a: "Sí, en muchos casos se combina. Las combinaciones más frecuentes son rinoplastia con mentoplastia (barbilla), bichectomía, blefaroplastia (párpados) o toxina botulínica. En la consulta evaluamos tu rostro completo para buscar armonía global.",
    },
    {
      q: "¿La rinoplastia ultrasónica es reversible?",
      a: "La rinoplastia es un procedimiento definitivo: no se puede «volver al antes». Por eso planeamos con simulación digital y visualizamos juntas el objetivo antes de operar. En algunos casos puede ser necesaria una revisión menor; la precisión ultrasónica busca reducir esa posibilidad. Tu decisión informada es la prioridad.",
      // TODO(confirmar con la doctora): el sitio anterior decía que las revisiones menores ocurren en «aproximadamente 5 a 10 %» de los casos. Por criterio de publicidad médica la cifra se omitió; confirmar si se quiere publicar y con qué respaldo.
    },
    {
      q: "¿Hay cicatrices? ¿Qué incisiones se hacen?",
      a: "Depende del caso. En la rinoplastia cerrada, las incisiones quedan dentro de la nariz y no hay cicatriz visible. En la rinoplastia abierta, hay una pequeña incisión en la columela (entre los orificios nasales), con una cicatriz mínima y bien camuflada. La técnica ultrasónica requiere incisiones más pequeñas que la cirugía tradicional.",
    },
    {
      q: "¿Necesito tiempo libre del trabajo?",
      a: "Como referencia: trabajo de oficina, de 1 a 2 semanas (por los moretones visibles); trabajo físico o con exposición al público, de 2 a 3 semanas; deporte o actividad física intensa, una pausa de 3 a 4 semanas. Muchos pacientes regresan antes porque se sienten bien, pero lo definimos contigo en la consulta.",
    },
    {
      q: "¿Cuánto cuesta la consulta y la rinoplastia?",
      a: "La consulta inicial cuesta $1,000 MXN e incluye valoración completa, simulación digital 3D y plan de tratamiento personalizado. El costo del procedimiento depende de la complejidad de tu caso: en la consulta recibes un presupuesto detallado. También hay planes de financiamiento.",
      // TODO(confirmar con la doctora): precio vigente de la consulta ($1,000 MXN) y condiciones de los planes de financiamiento.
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
      "Consulta inicial de $1,000 MXN: valoración completa, simulación digital 3D y plan de tratamiento.",
      "Atención en español y en English, para adultos y niños de cualquier edad.",
      "Consultorio 401, Amerimed Hospitals, Hospitalia Zona Médica, Mérida.",
    ],
  },

  seo: {
    title: "Rinoplastia ultrasónica en Mérida | Dra. Vannia Maldonado",
    description:
      "Otorrinolaringóloga en Mérida, Yucatán, especialista en rinoplastia ultrasónica. Formación en México, Brasil, España y Ecuador. Agenda tu valoración.",
    keywords: [
      "rinoplastia ultrasónica Mérida",
      "rinoplastia Mérida Yucatán",
      "otorrinolaringóloga Mérida",
      "septoplastia Mérida",
      "Dra. Vannia Maldonado",
      "cirugía nasal Yucatán",
      "rinoplastia funcional",
      "otorrinolaringología pediátrica Mérida",
    ],
  },
};
