/**
 * Serializes data for a <script type="application/ld+json"> tag.
 * Escapes characters that could close the script tag or break out of it
 * (e.g. a DB value containing "</script>").
 */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
