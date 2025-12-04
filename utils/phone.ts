export const normalizePhone = (value: string) => value.replace(/\D/g, "").slice(0, 11);

export const formatPhoneNumber = (value: string) => {
  const digits = normalizePhone(value);
  const ddd = digits.slice(0, 2);
  const isMobile = digits.length === 11;
  const part1 = digits.slice(2, isMobile ? 7 : 6);
  const part2 = digits.slice(isMobile ? 7 : 6);

  if (!digits) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${ddd}) ${digits.slice(2)}`;
  return `(${ddd}) ${part1}${part2 ? "-" + part2 : ""}`;
};
