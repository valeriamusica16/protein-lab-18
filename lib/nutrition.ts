import {
  ALLERGEN_ORDER,
  BOOSTERS,
  OPTION_GROUPS,
  SHARED_BAR_TRACES,
  getCategory,
  type Allergen,
  type Nutrients,
  type Option,
  type OptionGroupId,
  type Product,
} from "@/lib/menu";

export type ProductConfig = {
  protein?: string;
  base?: string;
  sweetener?: string;
  boosters: string[];
};

export const GROUP_IDS: readonly OptionGroupId[] = ["protein", "base", "sweetener"];

const MACRO_KEYS = ["protein", "carbs", "fat"] as const;

export function energyOf(nutrients: Nutrients) {
  return 4 * nutrients.protein + 4 * nutrients.carbs + 9 * nutrients.fat;
}

export function kcalOf(nutrients: Nutrients) {
  return Math.round(energyOf(nutrients));
}

export function energyShares(nutrients: Nutrients) {
  const total = energyOf(nutrients) || 1;
  return {
    protein: ((4 * nutrients.protein) / total) * 100,
    carbs: ((4 * nutrients.carbs) / total) * 100,
    fat: ((9 * nutrients.fat) / total) * 100,
  };
}

function findOption(group: OptionGroupId, id?: string) {
  return id ? OPTION_GROUPS[group].options.find((option) => option.id === id) : undefined;
}

function findBooster(id: string) {
  return BOOSTERS.find((booster) => booster.id === id);
}

function isOption(option: Option | undefined): option is Option {
  return option !== undefined;
}

export function availableOptions(product: Product, group: OptionGroupId): Option[] {
  const ids = getCategory(product.category).options[group] ?? [];
  return ids.map((id) => findOption(group, id)).filter(isOption);
}

export function availableBoosters(product: Product): Option[] {
  return getCategory(product.category).boosters.map(findBooster).filter(isOption);
}

export function customizableGroups(product: Product) {
  return GROUP_IDS.filter((group) => availableOptions(product, group).length > 0);
}

export function defaultConfig(product: Product): ProductConfig {
  return { ...product.defaults, boosters: [] };
}

export function normalizeConfig(product: Product, config: Partial<ProductConfig>): ProductConfig {
  const normalized: ProductConfig = { boosters: [] };
  for (const group of GROUP_IDS) {
    const allowed = availableOptions(product, group).map((option) => option.id);
    if (allowed.length === 0) continue;
    const requested = config[group];
    normalized[group] = requested && allowed.includes(requested) ? requested : product.defaults[group];
  }
  const allowedBoosters = availableBoosters(product).map((booster) => booster.id);
  normalized.boosters = allowedBoosters.filter((id) => config.boosters?.includes(id));
  return normalized;
}

function selection(product: Product, config: ProductConfig) {
  const choices = GROUP_IDS.flatMap((group) => {
    const option = findOption(group, config[group]);
    return option ? [{ group, option }] : [];
  });
  const boosters = config.boosters.map(findBooster).filter(isOption);
  const changed = choices.filter(({ group, option }) => option.id !== product.defaults[group]);
  return { choices, boosters, changed };
}

function roundHundredth(value: number) {
  return Math.round(value * 100) / 100;
}

export function nutrientsFor(product: Product, config: ProductConfig): Nutrients {
  const { boosters, changed } = selection(product, config);
  const result = { ...product.nutrients };
  for (const { group, option } of changed) {
    const original = findOption(group, product.defaults[group]);
    for (const key of MACRO_KEYS) {
      result[key] += option.nutrients[key] - (original?.nutrients[key] ?? 0);
    }
  }
  for (const booster of boosters) {
    for (const key of MACRO_KEYS) result[key] += booster.nutrients[key];
  }
  return {
    protein: roundHundredth(result.protein),
    carbs: roundHundredth(result.carbs),
    fat: roundHundredth(result.fat),
  };
}

export function priceFor(product: Product, config: ProductConfig) {
  const { boosters, changed } = selection(product, config);
  const swaps = changed.reduce((total, { group, option }) => {
    const original = findOption(group, product.defaults[group]);
    return total + option.price - (original?.price ?? 0);
  }, 0);
  return product.price + swaps + boosters.reduce((total, booster) => total + booster.price, 0);
}

export function allergensFor(product: Product, config: ProductConfig): Allergen[] {
  const { choices, boosters } = selection(product, config);
  const found = new Set<Allergen>(product.recipeAllergens);
  for (const { option } of choices) option.allergens.forEach((allergen) => found.add(allergen));
  for (const booster of boosters) booster.allergens.forEach((allergen) => found.add(allergen));
  return ALLERGEN_ORDER.filter((allergen) => found.has(allergen));
}

export function tracesFor(allergens: readonly Allergen[]) {
  return SHARED_BAR_TRACES.filter((allergen) => !allergens.includes(allergen));
}

export function isVeganFor(product: Product, config: ProductConfig) {
  const { choices, boosters } = selection(product, config);
  return (
    product.recipeVegan &&
    choices.every(({ option }) => option.vegan) &&
    boosters.every((booster) => booster.vegan)
  );
}

export function hasNoAddedSugar(product: Product, config: ProductConfig) {
  const { choices, boosters } = selection(product, config);
  return (
    product.noAddedSugar &&
    !choices.some(({ option }) => option.addsSugar) &&
    !boosters.some((booster) => booster.addsSugar)
  );
}

export type Ingredient = {
  name: string;
  detail: string;
  protein: number;
};

export function proteinSourcesFor(product: Product, config: ProductConfig): Ingredient[] {
  const { choices, boosters } = selection(product, config);
  return [
    ...product.recipe.map((item) => ({ name: item.name, detail: item.amount, protein: item.protein })),
    ...choices.map(({ option }) => ({
      name: option.label,
      detail: option.detail,
      protein: option.nutrients.protein,
    })),
    ...boosters.map((booster) => ({
      name: booster.label,
      detail: booster.detail,
      protein: booster.nutrients.protein,
    })),
  ]
    .filter((item) => item.protein > 0.05)
    .sort((a, b) => b.protein - a.protein);
}

export function ingredientsFor(product: Product, config: ProductConfig): Ingredient[] {
  const { choices, boosters } = selection(product, config);
  return [
    ...product.recipe.map((item) => ({ name: item.name, detail: item.amount, protein: item.protein })),
    ...choices
      .filter(({ option }) => option.id !== "sin-endulzar")
      .map(({ option }) => ({ name: option.label, detail: option.detail, protein: option.nutrients.protein })),
    ...boosters.map((booster) => ({
      name: booster.label,
      detail: booster.detail,
      protein: booster.nutrients.protein,
    })),
    ...product.extras.map((name) => ({ name, detail: "", protein: 0 })),
  ];
}

export function changesFor(product: Product, config: ProductConfig) {
  const { boosters, changed } = selection(product, config);
  return [...changed.map(({ option }) => option.label), ...boosters.map((booster) => booster.label)];
}

export function configKey(slug: string, config: ProductConfig) {
  return [
    slug,
    config.protein ?? "",
    config.base ?? "",
    config.sweetener ?? "",
    [...config.boosters].sort().join("+"),
  ].join("|");
}

export type Claim = {
  id: string;
  label: string;
  detail: string;
};

export function claimsFor(product: Product, config: ProductConfig): Claim[] {
  const nutrients = nutrientsFor(product, config);
  const protein = findOption("protein", config.protein);
  const sweetener = findOption("sweetener", config.sweetener);
  const claims: Claim[] = [];

  if (nutrients.protein >= 30) {
    claims.push({
      id: "alto-proteina",
      label: "Alto en proteína",
      detail: `${Math.round(nutrients.protein)} g por porción`,
    });
  }

  if (hasNoAddedSugar(product, config)) {
    claims.push({
      id: "sin-azucar",
      label: "Sin azúcar añadido",
      detail: sweetener?.id === "stevia" ? "Endulzado con stevia" : "El dulzor viene de la fruta",
    });
  } else if (sweetener?.addsSugar) {
    claims.push({ id: "endulzado", label: "Endulzado con miel", detail: "1 cucharadita, a tu elección" });
  }

  if (protein) {
    claims.push({
      id: "proteina",
      label: protein.vegan ? "Proteína vegetal" : "Proteína de suero",
      detail: protein.label,
    });
  } else if (product.category === "waffles") {
    claims.push({ id: "proteina", label: "Masa proteica", detail: "Avena, claras de huevo y whey" });
  }

  if (product.category === "smoothies") {
    claims.push({ id: "fruta", label: "Fruta real", detail: "Sin pulpas ni jarabes" });
  }

  if (product.category === "cafe") {
    claims.push({ id: "espresso", label: "Espresso doble", detail: "Café colombiano recién molido" });
  }

  if (product.category === "waffles") {
    claims.push({ id: "recien-hecho", label: "Recién hecho", detail: "Lo preparamos al momento" });
  }

  if (isVeganFor(product, config)) {
    claims.push({ id: "vegano", label: "Vegano", detail: "Sin ingredientes de origen animal" });
  }

  claims.push({ id: "sin-colorantes", label: "Sin colorantes", detail: "El color es el de los ingredientes" });

  return claims;
}
