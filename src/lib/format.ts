const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengali(value: number | string): string {
  return value
    .toString()
    .replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

export function formatUnit(unit?: string): string {
  return unit === "kg" ? "কেজি" : unit || "কেজি";
}
