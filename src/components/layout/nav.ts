export const NAV_LEFT = [
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/casos", label: "Casos" },
  { href: "/mas-informacion", label: "Más información" },
] as const;

export const NAV_RIGHT = [{ href: "/contacto", label: "Contacto" }] as const;

export const BOOK_HREF = "/contacto#agendar";

export const NAV_ALL = [...NAV_LEFT, ...NAV_RIGHT] as const;
