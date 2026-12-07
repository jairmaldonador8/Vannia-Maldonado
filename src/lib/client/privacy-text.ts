/**
 * Legal drafts may carry "[CONFIRMAR: ...]" placeholders for facts still pending.
 * They must never reach visitors, so every render of privacy copy goes through here.
 */
export function stripPlaceholders(text: string): string {
  return text
    .replace(/\s*\[CONFIRMAR:[^\]]*\]/g, "")
    .replace(/:\s*([.,;])/g, "$1")
    .replace(/\s+([.,;])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function cleanParagraphs(paragraphs: string[]): string[] {
  return paragraphs.map(stripPlaceholders).filter((p) => p.length > 0);
}
