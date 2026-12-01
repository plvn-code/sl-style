/** 12 950 ₴ */
export const money = (n: number) => `${n.toLocaleString("uk-UA").replace(/ |,/g, " ")} ₴`;
export const discount = (price: number, old: number) => Math.round((1 - price / old) * 100);
export const PRICE_ASK = "Ціну уточнюйте";

/** 1 річ / 2 речі / 5 речей */
export function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
export const things = (n: number) => `${n} ${plural(n, "річ", "речі", "речей")}`;
