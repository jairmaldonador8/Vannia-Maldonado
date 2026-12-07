/**
 * Normaliza a E.164. Acepta 10 digitos MX, 52 + 10, 521 + 10 y E.164 extranjero.
 * Devuelve null si no es valido.
 */
export function normalizePhone(input: string): string | null {
  const raw = input.trim();
  const hasPlus = raw.startsWith("+");
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  if (!/^[\d\s()+.-]+$/.test(raw)) return null;

  if (!hasPlus) {
    if (digits.length === 10) return `+52${digits}`;
    if (digits.length === 12 && digits.startsWith("52")) return `+${digits}`;
    if (digits.length === 13 && digits.startsWith("521")) return `+52${digits.slice(3)}`;
    return null;
  }

  if (digits.startsWith("52")) {
    let national = digits.slice(2);
    if (national.length === 11 && national.startsWith("1")) national = national.slice(1);
    return national.length === 10 ? `+52${national}` : null;
  }
  // Otro pais: E.164 (max 15 digitos, no inicia en 0).
  return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
}

/** Digitos sin "+", formato que espera WhatsApp Cloud API. */
export function toWhatsappId(e164: string): string {
  return e164.replace(/\D/g, "");
}
