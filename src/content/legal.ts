// BORRADOR — para revisión por un abogado mexicano antes de su publicación.
// Redactado con base en la LFPDPPP (y su reforma/nueva ley de 2025, cuyo texto
// debe verificarse). Todo lo marcado como [CONFIRMAR: ...] es un dato de
// negocio o una decisión legal que NO está confirmada y debe resolverse antes de usar.

export type PrivacySection = { id: string; title: string; body: string[] };

export type PrivacyNotice = {
  updatedAt: string;
  simplified: string;
  consentLabel: string;
  sections: PrivacySection[];
};

export const privacy: PrivacyNotice = {
  updatedAt: "2026-12-06",

  simplified:
    "Responsable: Dra. Vannia G. Maldonado Arzate, con domicilio en Amerimed Hospitals, consultorio 401, Calle 149, Tablajes 27790 y 24540, Chichí Suárez, 97306 Mérida, Yucatán. Usamos tu nombre, teléfono, correo (opcional), motivo de consulta y notas para agendar y confirmar tu cita, contactarte y brindarte atención médica. Las notas pueden incluir datos de salud (datos sensibles), que tratamos solo con tu consentimiento expreso. También usamos tus datos para recordatorios y encuestas de satisfacción; si no quieres, escríbenos y lo dejamos de hacer. Usamos proveedores tecnológicos (Supabase, Vercel, Google y WhatsApp/Meta), algunos en Estados Unidos. Derechos ARCO: escribe a orl.vannia.maldonado@gmail.com. Lee el Aviso de Privacidad Integral.",

  consentLabel:
    "He leído el Aviso de Privacidad y consiento expresamente el tratamiento de mis datos personales, incluidos los datos sensibles de salud que pueda escribir en mis notas.",

  sections: [
    {
      id: "responsable",
      title: "1. Quién es el responsable de tus datos personales",
      body: [
        "La Dra. Vannia Maldonado, médica otorrinolaringóloga, con consultorio en Mérida, Yucatán (en adelante, la \"Responsable\"), es quien decide sobre el tratamiento de tus datos personales y quien los protege, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (en adelante, la \"Ley\").",
        "Nombre de la responsable: Vannia G. Maldonado Arzate. [CONFIRMAR: razón social y RFC para efectos fiscales].",
        "Domicilio: Amerimed Hospitals, consultorio 401, Calle 149, Tablajes 27790 y 24540, Chichí Suárez, 97306 Mérida, Yucatán (entrada por Héroes).",
        "Teléfono: 999 991 5653.",
        "Correo electrónico para asuntos de privacidad y derechos ARCO: orl.vannia.maldonado@gmail.com.",
        "Persona o área encargada de atender solicitudes de privacidad: [CONFIRMAR: nombre o cargo].",
      ],
    },
    {
      id: "datos",
      title: "2. Qué datos personales recabamos",
      body: [
        "Cuando llenas el formulario de citas en línea, recabamos: nombre, teléfono, correo electrónico (opcional), motivo de consulta (rinoplastia, septoplastia, valoración u otro) y las notas que decidas escribir.",
        "Durante tu atención médica en consultorio también se integra tu expediente clínico, con los datos que la Responsable necesite para atenderte. [CONFIRMAR: lista de datos que se recaban en consulta presencial, fuera del formulario en línea.]",
        "[CONFIRMAR: política sobre datos de pacientes menores de edad o en estado de interdicción, y quién puede dar el consentimiento por ellos.]",
      ],
    },
    {
      id: "sensibles",
      title: "3. Datos personales sensibles",
      body: [
        "El campo de notas es libre. Si escribes en él información sobre tu estado de salud, síntomas, antecedentes o tratamientos, esa información es un dato personal sensible, porque se refiere a tu salud y su uso indebido podría causarte un daño o discriminación.",
        "Solo tratamos datos sensibles con tu consentimiento expreso, que nos das al marcar la casilla de consentimiento del formulario. Puedes no escribir datos de salud en las notas y, aun así, agendar tu cita.",
        "Los datos de salud que se integren a tu expediente clínico se tratan, además, conforme a la normativa sanitaria aplicable y con deber de confidencialidad.",
      ],
    },
    {
      id: "finalidades",
      title: "4. Para qué usamos tus datos",
      body: [
        "Finalidades necesarias (sin ellas no podemos darte el servicio):",
        "a) Agendar y confirmar tu cita.",
        "b) Contactarte sobre tu cita y tu solicitud de información.",
        "c) Integrar tu expediente y brindarte atención médica.",
        "Finalidades adicionales (no son indispensables):",
        "d) Enviarte recordatorios de tu cita.",
        "e) Invitarte a contestar encuestas de satisfacción.",
        "Si no quieres que usemos tus datos para las finalidades adicionales, escríbenos a orl.vannia.maldonado@gmail.com indicando tu nombre y teléfono. Tu negativa no afectará tu atención ni tu cita. Puedes hacerlo al momento de agendar o en cualquier momento posterior.",
        "[CONFIRMAR: si los recordatorios de cita deben considerarse finalidad necesaria o adicional; esto es una decisión legal.]",
      ],
    },
    {
      id: "transferencias",
      title: "5. Con quién compartimos tus datos",
      body: [
        "No vendemos tus datos personales. Para operar el sitio y la agenda usamos proveedores de servicios tecnológicos que tratan datos por cuenta de la Responsable (encargados). Algunos están en Estados Unidos, por lo que tus datos pueden almacenarse o procesarse fuera de México:",
        "Supabase: base de datos donde se guardan las solicitudes de cita (Estados Unidos).",
        "Vercel: alojamiento del sitio web (Estados Unidos).",
        "Google Calendar / Google Workspace: agenda de citas. [CONFIRMAR: qué datos del paciente se registran en el calendario y ubicación del tratamiento.]",
        "Meta (WhatsApp Business Cloud API): mensajes de confirmación y recordatorios de cita por WhatsApp. [CONFIRMAR: revisar cómo Meta trata los datos como responsable propio, según sus términos.]",
        "Estos proveedores solo pueden usar tus datos para prestarnos el servicio y deben mantener su confidencialidad. [CONFIRMAR: contratos o cláusulas de encargo vigentes con cada proveedor.]",
        "Fuera de lo anterior, no transferimos tus datos a terceros sin tu consentimiento, salvo en los casos que la Ley permita o exija, por ejemplo, requerimientos de autoridad competente. [CONFIRMAR: otras transferencias, como laboratorios, aseguradoras u otros médicos.]",
      ],
    },
    {
      id: "fotografias",
      title: "6. Fotografías de antes y después",
      body: [
        "Las fotografías de pacientes (antes y después) que se muestran en este sitio se publican únicamente con el consentimiento del paciente.",
        "Si apareces en alguna fotografía y quieres retirar tu consentimiento, escríbenos a orl.vannia.maldonado@gmail.com y la retiraremos del sitio. [CONFIRMAR: plazo para retirarla y alcance respecto a copias ya difundidas.]",
      ],
    },
    {
      id: "arco",
      title: "7. Tus derechos ARCO y cómo ejercerlos",
      body: [
        "Tienes derecho a Acceder a tus datos y conocer cómo los usamos; Rectificarlos si son inexactos o están incompletos; Cancelarlos cuando consideres que no se requieren para las finalidades señaladas o que se usan de forma indebida; y Oponerte a su uso para fines específicos (derechos ARCO).",
        "Para ejercerlos, envía una solicitud a orl.vannia.maldonado@gmail.com que incluya: tu nombre completo y un medio para responderte; documentos que acrediten tu identidad (o la de tu representante); descripción clara de los datos y del derecho que quieres ejercer; y cualquier elemento que facilite localizar tus datos.",
        "Te responderemos en los plazos que marca la Ley. [CONFIRMAR: plazos de respuesta y ejecución vigentes según la Ley de 2025.]",
        "Algunos datos del expediente clínico deben conservarse por obligación legal, por lo que su cancelación puede estar limitada. [CONFIRMAR: alcance de esta limitación y plazos de conservación aplicables.]",
      ],
    },
    {
      id: "revocacion",
      title: "8. Cómo revocar tu consentimiento",
      body: [
        "Puedes revocar en cualquier momento el consentimiento que nos diste para tratar tus datos, incluidos los sensibles, enviando tu solicitud al correo orl.vannia.maldonado@gmail.com, con los mismos datos descritos en la sección anterior.",
        "Ten en cuenta que, si revocas tu consentimiento para finalidades necesarias, es posible que no podamos seguir atendiéndote o agendando tus citas, y que la revocación no tiene efectos hacia atrás.",
      ],
    },
    {
      id: "limitar-uso",
      title: "9. Cómo limitar el uso o divulgación de tus datos",
      body: [
        "Además de lo anterior, puedes pedirnos que dejemos de enviarte recordatorios y encuestas de satisfacción, escribiendo a orl.vannia.maldonado@gmail.com. [CONFIRMAR: si se llevará un listado de exclusión interno o se contará con algún mecanismo adicional.]",
      ],
    },
    {
      id: "cookies",
      title: "10. Cookies y tecnologías similares",
      body: [
        "Este sitio solo usa almacenamiento técnico en tu dispositivo (por ejemplo, el necesario para que el sitio funcione como aplicación web instalable). No usamos cookies ni rastreadores publicitarios.",
        "[CONFIRMAR: si en el futuro se agrega analítica web u otras herramientas de medición, indicar cuáles, qué datos recaban y actualizar este aviso antes de activarlas.]",
      ],
    },
    {
      id: "conservacion",
      title: "11. Cuánto tiempo conservamos tus datos",
      body: [
        "Conservamos tus datos solo el tiempo necesario para cumplir las finalidades de este aviso y las obligaciones legales aplicables, incluidas las relativas al expediente clínico.",
        "[CONFIRMAR: plazo de conservación de las solicitudes de cita que no llegan a consulta y del expediente clínico.]",
      ],
    },
    {
      id: "seguridad",
      title: "12. Cómo protegemos tus datos",
      body: [
        "Adoptamos medidas de seguridad administrativas, técnicas y físicas para proteger tus datos contra daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado.",
        "[CONFIRMAR: medidas concretas vigentes, por ejemplo control de acceso y cifrado, y procedimiento ante vulneraciones de seguridad.]",
      ],
    },
    {
      id: "cambios",
      title: "13. Cambios a este aviso",
      body: [
        "Podemos modificar este aviso por cambios legales, en nuestras prácticas o en los servicios. Publicaremos la versión vigente en este sitio, con su fecha de última actualización. Si el cambio afecta las finalidades o requiere tu consentimiento, te lo haremos saber antes de aplicarlo.",
      ],
    },
    {
      id: "autoridad",
      title: "14. Autoridad en materia de protección de datos",
      body: [
        "Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes acudir ante la autoridad competente en la materia. [CONFIRMAR: nombre actual de la autoridad y sus datos de contacto conforme a la Ley de 2025; el INAI, autoridad en la ley anterior, fue extinguido y sus funciones pasaron a otra dependencia.]",
      ],
    },
    {
      id: "consentimiento",
      title: "15. Consentimiento",
      body: [
        "Al marcar la casilla de consentimiento del formulario de citas y enviar tus datos, declaras que leíste este aviso y consientes expresamente el tratamiento de tus datos personales y sensibles en los términos aquí descritos.",
      ],
    },
  ],
};
