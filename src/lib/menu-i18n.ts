import type { Lang } from "./i18n";
import type { MenuItem } from "./menu";

/** Category labels per language (key = Arabic category name used in data). */
export const CATEGORY_LABELS: Record<string, { en: string; fr: string }> = {
  بيتزا: { en: "Pizza", fr: "Pizza" },
  طاكوس: { en: "Tacos", fr: "Tacos" },
  صوفلي: { en: "Soufflé", fr: "Soufflé" },
  مقلوب: { en: "Makloub", fr: "Makloub" },
  برغر: { en: "Burgers", fr: "Burgers" },
  شاورما: { en: "Shawarma", fr: "Chawarma" },
  بوتين: { en: "Poutine", fr: "Poutine" },
  بانيني: { en: "Panini", fr: "Panini" },
  ساندويتش: { en: "Sandwiches", fr: "Sandwichs" },
  أطباق: { en: "Plates", fr: "Plats" },
  مكسيكي: { en: "Mexican", fr: "Mexicain" },
  سلطات: { en: "Salads", fr: "Salades" },
  بوكس: { en: "Boxes", fr: "Box" },
  "كريسبي كورن تشيز": {
    en: "Crispy Corn Cheese",
    fr: "Crispy Corn Cheese",
  },
};

export function localizeCategory(category: string, lang: Lang) {
  if (lang === "ar") return category;
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}

type Tr = { name: string; description: string };

/** id -> { en, fr } translations for dishes that have one. */
export const ITEM_LABELS: Record<string, { en: Tr; fr: Tr }> = {};

/** Returns the item with name/description/category localized when a translation exists. */
export function localizeItem<T extends MenuItem>(item: T, lang: Lang): T {
  if (lang === "ar") return item;
  const tr = ITEM_LABELS[item.id]?.[lang];
  return {
    ...item,
    name: tr?.name ?? item.name,
    description: tr?.description ?? item.description,
    category: localizeCategory(item.category, lang),
  };
}
