/** Delivery: pickup in the Slavuta shop or Nova Poshta («Швидка доставка» in the bio). */
export const DELIVERY: { id: string; label: string; hint: string; place: string; shop?: boolean }[] = [
  { id: "np-branch", label: "Нова пошта · відділення", hint: "Номер відділення або поштомату", place: "Відділення № 3" },
  { id: "np-courier", label: "Нова пошта · курʼєр", hint: "Адреса: вулиця, будинок, квартира", place: "вул. Соборності, 10, кв. 4" },
  { id: "shop", label: "Самовивіз · Славута", hint: "", place: "", shop: true },
];

export const CONTACT: { id: string; label: string }[] = [
  { id: "phone", label: "Дзвінок" },
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
];

/** size option when the customer wants the manager to pick it */
export const HELP_SIZE = "Підберіть мені";
