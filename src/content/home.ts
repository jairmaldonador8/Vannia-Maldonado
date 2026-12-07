// Copy that belongs to the home composition (statements + "lo que hago").
// Conservative wording: valoración / diagnóstico, no guarantees or medical claims.

export const statements = {
  first: "Rinoplastia",
  second: "Consulta de otorrinolaringología",
  third: { lead: "Te ayudo con tu", words: ["nariz", "respiración"] },
} as const;

export const whatIDo = [
  {
    id: "rinoplastia",
    title: "Rinoplastia ultrasónica",
    text: "Cirugía nasal con técnica ultrasónica, planeada contigo desde la primera consulta.",
    href: "/mas-informacion#tecnica",
  },
  {
    id: "septoplastia",
    title: "Septoplastia y respiración",
    text: "Valoración de la obstrucción nasal y de las opciones para respirar mejor.",
    href: "/mas-informacion#tecnica",
  },
  {
    id: "consulta",
    title: "Consulta de otorrinolaringología",
    text: "Atención de oído, nariz y garganta para adultos y niños.",
    href: "/mas-informacion#preguntas",
  },
] as const;
