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
    title: "Rinoplastia ultrasónica estética y funcional",
    text: "Mejora la forma de tu nariz y, al mismo tiempo, cómo respiras, con un resultado natural.",
    href: "/mas-informacion#tecnica",
  },
  {
    id: "septoplastia",
    title: "Septoplastia y turbinoplastia",
    text: "Corrigen la desviación del tabique y reducen los cornetes inflamados para que respires mejor.",
    href: "/mas-informacion#areas",
  },
  {
    id: "consulta",
    title: "Consulta de otorrinolaringología",
    text: "Oído tapado, sinusitis, dolor de garganta, alergias o vértigo, para niños y adultos.",
    href: "/mas-informacion#areas",
  },
] as const;
