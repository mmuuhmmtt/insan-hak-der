/**
 * Strip all whitespace and convert IBAN to uppercase for clipboard copy and validation.
 */
export function normalizeIban(iban: string): string {
  return iban.replace(/\s+/g, "").toUpperCase();
}

/**
 * Format an IBAN into readable 4-character blocks while keeping copy output space-free.
 */
export function formatIbanDisplay(iban: string): string {
  const clean = normalizeIban(iban);
  return clean.replace(/(.{4})/g, "$1 ").trim();
}

/**
 * Validate a Turkish IBAN (TR + 24 digits) using ISO 7064 Mod-97 checksum.
 */
export function isValidTurkishIban(iban: string): boolean {
  const clean = normalizeIban(iban);
  if (!/^TR\d{24}$/.test(clean)) {
    return false;
  }

  const rearranged = clean.slice(4) + clean.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (char) =>
    String(char.charCodeAt(0) - 55)
  );

  let remainder = 0;
  for (let i = 0; i < numeric.length; i += 1) {
    remainder = (remainder * 10 + Number(numeric[i])) % 97;
  }

  return remainder === 1;
}
