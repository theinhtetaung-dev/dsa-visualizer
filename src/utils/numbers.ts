export function parseInteger(value: string): number | null {
  const normalized = value.trim();

  if (!/^-?\d+$/.test(normalized)) return null;

  const parsed = Number(normalized);
  return Number.isSafeInteger(parsed) ? parsed : null;
}
