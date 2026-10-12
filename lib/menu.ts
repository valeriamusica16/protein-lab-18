export type Allergen = "gluten" | "leche" | "huevo" | "frutos-secos" | "mani" | "soya";

export const ALLERGEN_ORDER: readonly Allergen[] = [
  "gluten",
  "leche",
  "huevo",
  "frutos-secos",
  "mani",
  "soya",
];

export const ALLERGEN_LABEL: Record<Allergen, string> = {
  gluten: "Gluten",
  leche: "Leche",
  huevo: "Huevo",
  "frutos-secos": "Frutos secos",
  mani: "Maní",
  soya: "Soya",
};

export const SHARED_BAR_TRACES: readonly Allergen[] = ["leche", "gluten", "mani", "frutos-secos"];

export type Nutrients = {
  protein: number;
  carbs: number;
  fat: number;
};

export type Option = {
  id: string;
  label: string;
  short: string;
  detail: string;
  nutrients: Nutrients;
  price: number;
  allergens: Allergen[];
  vegan: boolean;
  addsSugar?: boolean;
};

export type OptionGroupId = "protein" | "base" | "sweetener";

export const PROTEINS: readonly Option[] = [
  {
    id: "gold-standard",
    label: "Gold Standard 100% Whey",
    short: "Gold Standard",
    detail: "1 scoop · 31 g",
    nutrients: { protein: 24, carbs: 3, fat: 1.5 },
    price: 0,
    allergens: ["leche", "soya"],
    vegan: false,
  },
  {
    id: "iso100",
    label: "ISO100 Hydrolyzed",
    short: "ISO100",
    detail: "1 scoop · 30 g",
    nutrients: { protein: 25, carbs: 0.5, fat: 0.7 },
    price: 2000,
    allergens: ["leche"],
    vegan: false,
  },
  {
    id: "vegetal",
    label: "Proteína vegetal",
    short: "Vegetal",
    detail: "Arveja y arroz · 33 g",
    nutrients: { protein: 22, carbs: 3, fat: 2 },
    price: 0,
    allergens: [],
    vegan: true,
  },
];

export const BASES: readonly Option[] = [
  {
    id: "bebida-almendras",
    label: "Bebida de almendras",
    short: "Almendras",
    detail: "250 ml",
    nutrients: { protein: 1, carbs: 1, fat: 2.5 },
    price: 0,
    allergens: ["frutos-secos"],
    vegan: true,
  },
  {
    id: "leche-deslactosada",
    label: "Leche deslactosada",
    short: "Deslactosada",
    detail: "250 ml · descremada",
    nutrients: { protein: 8, carbs: 12, fat: 0.5 },
    price: 0,
    allergens: ["leche"],
    vegan: false,
  },
  {
    id: "bebida-avena",
    label: "Bebida de avena",
    short: "Avena",
    detail: "250 ml",
    nutrients: { protein: 1, carbs: 16, fat: 3 },
    price: 0,
    allergens: ["gluten"],
    vegan: true,
  },
  {
    id: "agua",
    label: "Agua",
    short: "Agua",
    detail: "Más ligero",
    nutrients: { protein: 0, carbs: 0, fat: 0 },
    price: 0,
    allergens: [],
    vegan: true,
  },
];

export const SWEETENERS: readonly Option[] = [
  {
    id: "sin-endulzar",
    label: "Sin endulzar",
    short: "Sin endulzar",
    detail: "Solo la fruta",
    nutrients: { protein: 0, carbs: 0, fat: 0 },
    price: 0,
    allergens: [],
    vegan: true,
  },
  {
    id: "stevia",
    label: "Stevia",
    short: "Stevia",
    detail: "0 kcal",
    nutrients: { protein: 0, carbs: 0, fat: 0 },
    price: 0,
    allergens: [],
    vegan: true,
  },
  {
    id: "miel",
    label: "Miel de abejas",
    short: "Miel",
    detail: "1 cucharadita",
    nutrients: { protein: 0, carbs: 6, fat: 0 },
    price: 1000,
    allergens: [],
    vegan: false,
    addsSugar: true,
  },
];

export const BOOSTERS: readonly Option[] = [
  {
    id: "colageno",
    label: "Colágeno",
    short: "Colágeno",
    detail: "10 g",
    nutrients: { protein: 9, carbs: 0, fat: 0 },
    price: 2500,
    allergens: [],
    vegan: false,
  },
  {
    id: "creatina",
    label: "Creatina",
    short: "Creatina",
    detail: "5 g · monohidratada",
    nutrients: { protein: 0, carbs: 0, fat: 0 },
    price: 2000,
    allergens: [],
    vegan: true,
  },
  {
    id: "mantequilla-mani",
    label: "Mantequilla de maní",
    short: "Maní",
    detail: "15 g",
    nutrients: { protein: 3.8, carbs: 3, fat: 7.5 },
    price: 2000,
    allergens: ["mani"],
    vegan: true,
  },
  {
    id: "chia",
    label: "Chía",
    short: "Chía",
    detail: "10 g",
    nutrients: { protein: 1.7, carbs: 4.2, fat: 3.1 },
    price: 1000,
    allergens: [],
    vegan: true,
  },
  {
    id: "avena",
    label: "Avena en hojuelas",
    short: "Avena",
    detail: "30 g",
    nutrients: { protein: 3.9, carbs: 18, fat: 2.1 },
    price: 1000,
    allergens: ["gluten"],
    vegan: true,
  },
  {
    id: "shot-espresso",
    label: "Shot extra de espresso",
    short: "Shot espresso",
    detail: "30 ml",
    nutrients: { protein: 0.1, carbs: 0, fat: 0 },
    price: 2500,
    allergens: [],
    vegan: true,
  },
  {
    id: "yogur-griego",
    label: "Extra yogur griego",
    short: "Yogur griego",
    detail: "80 g",
    nutrients: { protein: 5.6, carbs: 3.2, fat: 0.4 },
    price: 2500,
    allergens: ["leche"],
    vegan: false,
  },
  {
    id: "frutos-rojos",
    label: "Extra frutos rojos",
    short: "Frutos rojos",
    detail: "60 g",
    nutrients: { protein: 0.5, carbs: 7, fat: 0.2 },
    price: 2000,
    allergens: [],
    vegan: true,
  },
];

export type CategoryId = "smoothies" | "cafe" | "waffles";

export type Category = {
  id: CategoryId;
  label: string;
  kind: string;
  description: string;
  options: Partial<Record<OptionGroupId, readonly string[]>>;
  boosters: readonly string[];
  boostersTitle: string;
};

export const CATEGORIES: readonly Category[] = [
  {
    id: "smoothies",
    label: "Smoothies",
    kind: "Smoothie",
    description: "Uno para cada día de la semana. Fruta real y sin azúcar añadido.",
    options: {
      protein: ["gold-standard", "iso100", "vegetal"],
      base: ["bebida-almendras", "leche-deslactosada", "bebida-avena", "agua"],
      sweetener: ["sin-endulzar", "stevia", "miel"],
    },
    boosters: ["colageno", "creatina", "mantequilla-mani", "chia", "avena"],
    boostersTitle: "Boosters",
  },
  {
    id: "cafe",
    label: "Café proteico",
    kind: "Café proteico",
    description: "Tu café de siempre, con proteína.",
    options: {
      protein: ["gold-standard", "iso100"],
      base: ["leche-deslactosada", "bebida-almendras", "bebida-avena"],
      sweetener: ["sin-endulzar", "stevia", "miel"],
    },
    boosters: ["colageno", "creatina", "shot-espresso"],
    boostersTitle: "Boosters",
  },
  {
    id: "waffles",
    label: "Waffles",
    kind: "Waffle de proteína",
    description: "Recién hechos, con avena y claras de huevo.",
    options: {},
    boosters: ["yogur-griego", "frutos-rojos", "mantequilla-mani"],
    boostersTitle: "Toppings extra",
  },
];

export const OPTION_GROUPS: Record<OptionGroupId, { title: string; options: readonly Option[] }> = {
  protein: { title: "Proteína", options: PROTEINS },
  base: { title: "Base", options: BASES },
  sweetener: { title: "Dulzor", options: SWEETENERS },
};

export type RecipeItem = {
  name: string;
  amount: string;
  protein: number;
};

export type ProductArt =
  | { kind: "smoothie"; liquid: readonly [string, string, string]; speckle: string }
  | { kind: "latte"; foam: string; coffee: string; base: string }
  | { kind: "waffle"; variant: "date" | "choco" };

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: CategoryId;
  day?: number;
  badge?: "Favorito" | "Nuevo";
  summary: string;
  description: string;
  price: number;
  nutrients: Nutrients;
  serving: string;
  recipe: readonly RecipeItem[];
  extras: readonly string[];
  recipeAllergens: readonly Allergen[];
  recipeVegan: boolean;
  noAddedSugar: boolean;
  defaults: Partial<Record<OptionGroupId, string>>;
  art: ProductArt;
};

export const DAY_NAMES = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export const PRODUCTS: readonly Product[] = [
  {
    slug: "vanilla-lab",
    code: "PL-01",
    name: "Vanilla Lab",
    category: "smoothies",
    day: 1,
    summary: "Vainilla, banano y avena. El clásico para arrancar la semana.",
    description:
      "Cremoso, suave y con sabor a vainilla de verdad. Banano maduro y avena para una energía que dura toda la mañana: el smoothie con el que arrancamos cada semana en el lab.",
    price: 19900,
    nutrients: { protein: 37, carbs: 53, fat: 4 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Avena en hojuelas", amount: "30 g", protein: 3.9 },
      { name: "Banano", amount: "100 g", protein: 1.1 },
    ],
    extras: ["Extracto de vainilla", "Hielo"],
    recipeAllergens: ["gluten"],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "gold-standard", base: "leche-deslactosada", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#f4e4cc", "#F1DDBF", "#e3ceaf"], speckle: "#7D6038" },
  },
  {
    slug: "pink-lab",
    code: "PL-02",
    name: "Pink Lab",
    category: "smoothies",
    day: 2,
    summary: "Fresa, yogur griego y vainilla. Rosado, fresco y cremoso.",
    description:
      "Fresas, yogur griego y un toque de vainilla. Fresco, ligero y con la textura cremosa del yogur: ideal después de entrenar o como algo dulce a media tarde.",
    price: 20900,
    nutrients: { protein: 36, carbs: 28, fat: 5.5 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Yogur griego", amount: "130 g", protein: 9 },
      { name: "Fresas", amount: "150 g", protein: 1 },
    ],
    extras: ["Extracto de vainilla", "Hielo"],
    recipeAllergens: ["leche"],
    recipeVegan: false,
    noAddedSugar: true,
    defaults: { protein: "iso100", base: "bebida-almendras", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#f2c6c4", "#EFB8B5", "#e4aca8"], speckle: "#93504C" },
  },
  {
    slug: "cacao-eclipse",
    code: "PL-03",
    name: "Cacao Eclipse",
    category: "smoothies",
    day: 3,
    summary: "Chocolate intenso y 100 % vegetal.",
    description:
      "Cacao puro, mantequilla de almendras y banano con proteína vegetal de arveja y arroz. Intenso como un postre de chocolate y 100 % vegetal.",
    price: 22900,
    nutrients: { protein: 35, carbs: 53, fat: 15 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Mantequilla de almendras", amount: "20 g", protein: 4.2 },
      { name: "Cacao puro en polvo", amount: "15 g", protein: 3.3 },
      { name: "Semillas de cáñamo", amount: "10 g", protein: 3.2 },
      { name: "Banano", amount: "120 g", protein: 1.3 },
    ],
    extras: ["Hielo"],
    recipeAllergens: ["frutos-secos"],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "vegetal", base: "bebida-almendras", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#c3997e", "#B47F5E", "#a97757"], speckle: "#5A3A26" },
  },
  {
    slug: "berry-moon",
    code: "PL-04",
    name: "Berry Moon",
    category: "smoothies",
    day: 4,
    badge: "Favorito",
    summary: "Frutos rojos, vainilla y 35 g de proteína.",
    description:
      "Frutos rojos, banano, yogur griego y chía, batidos con bebida de almendras. Nuestro favorito: color lila, sabor a fruta real y 35 g de proteína en cada vaso.",
    price: 22900,
    nutrients: { protein: 35, carbs: 37, fat: 8.8 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Yogur griego", amount: "100 g", protein: 7 },
      { name: "Frutos rojos y banano", amount: "140 g", protein: 1.65 },
      { name: "Chía", amount: "8 g", protein: 1.35 },
    ],
    extras: ["Extracto de vainilla", "Hielo"],
    recipeAllergens: ["leche"],
    recipeVegan: false,
    noAddedSugar: true,
    defaults: { protein: "gold-standard", base: "bebida-almendras", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#d8b5cc", "#CEA2BF", "#c296b4"], speckle: "#6B4160" },
  },
  {
    slug: "banana-bread",
    code: "PL-05",
    name: "Banana Bread",
    category: "smoothies",
    day: 5,
    summary: "Banano, avena y canela. Sabe a pan de banano recién horneado.",
    description:
      "Banano maduro, avena, linaza y canela con proteína vegetal y bebida de avena. Sabe a pan de banano recién horneado, sin azúcar añadido.",
    price: 20900,
    nutrients: { protein: 31, carbs: 59, fat: 8.1 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Avena en hojuelas", amount: "40 g", protein: 5.2 },
      { name: "Linaza molida", amount: "8 g", protein: 1.5 },
      { name: "Banano", amount: "120 g", protein: 1.3 },
    ],
    extras: ["Canela", "Hielo"],
    recipeAllergens: ["gluten"],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "vegetal", base: "bebida-avena", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#fae8c2", "#F9E2B3", "#ecd3a2"], speckle: "#8A6626" },
  },
  {
    slug: "matcha-cloud",
    code: "PL-06",
    name: "Matcha Cloud",
    category: "smoothies",
    day: 6,
    summary: "Matcha ceremonial, vainilla y energía estable.",
    description:
      "Matcha ceremonial, yogur griego y vainilla con bebida de avena. La cafeína del té verde llega de a poco: energía estable, sin picos ni bajones.",
    price: 23900,
    nutrients: { protein: 33, carbs: 40, fat: 9.7 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Yogur griego", amount: "100 g", protein: 7 },
      { name: "Matcha ceremonial", amount: "3 g", protein: 1 },
    ],
    extras: ["Extracto de vainilla", "Hielo"],
    recipeAllergens: ["leche"],
    recipeVegan: false,
    noAddedSugar: true,
    defaults: { protein: "gold-standard", base: "bebida-avena", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#d0cc99", "#C4BF80", "#b7b376"], speckle: "#5B582B" },
  },
  {
    slug: "peanut-orbit",
    code: "PL-07",
    name: "Peanut Orbit",
    category: "smoothies",
    day: 7,
    summary: "Maní, banano y vainilla. Sabe a postre, rinde como comida.",
    description:
      "Mantequilla de maní, banano y vainilla con leche deslactosada. Sabe a postre, tiene 39 g de proteína y rinde como una comida completa.",
    price: 22900,
    nutrients: { protein: 39, carbs: 42, fat: 12 },
    serving: "Vaso de 16 oz",
    recipe: [
      { name: "Mantequilla de maní", amount: "24 g", protein: 6 },
      { name: "Banano", amount: "90 g", protein: 1 },
    ],
    extras: ["Extracto de vainilla", "Hielo"],
    recipeAllergens: ["mani"],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "gold-standard", base: "leche-deslactosada", sweetener: "sin-endulzar" },
    art: { kind: "smoothie", liquid: ["#e9cfb4", "#E3C3A1", "#d6b593"], speckle: "#74512F" },
  },
  {
    slug: "lab-latte",
    code: "PL-08",
    name: "Lab Latte",
    category: "cafe",
    summary: "Espresso doble con proteína que se disuelve sin grumos.",
    description:
      "Espresso doble, leche deslactosada y proteína de suero que se disuelve sin grumos. Tu café de todos los días, ahora con 32 g de proteína.",
    price: 15900,
    nutrients: { protein: 32, carbs: 11, fat: 1 },
    serving: "Vaso de 12 oz",
    recipe: [],
    extras: ["Espresso doble (60 ml)", "Hielo"],
    recipeAllergens: [],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "gold-standard", base: "leche-deslactosada", sweetener: "sin-endulzar" },
    art: { kind: "latte", foam: "#EADCCB", coffee: "#B48F6E", base: "#6B4A35" },
  },
  {
    slug: "caramel-cloud",
    code: "PL-09",
    name: "Caramel Cloud",
    category: "cafe",
    summary: "Latte frío con caramelo sin azúcar.",
    description:
      "Espresso, bebida de almendras y caramelo sin azúcar, servido frío. Dulce, ligero y con 26 g de proteína hidrolizada.",
    price: 16900,
    nutrients: { protein: 26, carbs: 5.6, fat: 3.3 },
    serving: "Vaso de 12 oz",
    recipe: [],
    extras: ["Espresso doble (60 ml)", "Sirope de caramelo sin azúcar", "Hielo"],
    recipeAllergens: [],
    recipeVegan: true,
    noAddedSugar: true,
    defaults: { protein: "iso100", base: "bebida-almendras", sweetener: "sin-endulzar" },
    art: { kind: "latte", foam: "#F3E8DB", coffee: "#DDB993", base: "#C98A45" },
  },
  {
    slug: "waffle-date",
    code: "PL-10",
    name: "Waffle Date",
    category: "waffles",
    badge: "Nuevo",
    summary: "Waffle de proteína con frutos rojos, banano y granola.",
    description:
      "Waffle recién hecho con avena, claras de huevo y proteína de suero. Lo servimos con frutos rojos, banano, granola y una cucharada de yogur griego.",
    price: 24900,
    nutrients: { protein: 31, carbs: 51, fat: 9.9 },
    serving: "1 waffle con toppings",
    recipe: [
      { name: "Mezcla proteica (avena, claras y whey)", amount: "70 g", protein: 24 },
      { name: "Yogur griego", amount: "45 g", protein: 3.3 },
      { name: "Granola", amount: "25 g", protein: 2.5 },
      { name: "Banano", amount: "60 g", protein: 0.7 },
      { name: "Frutos rojos", amount: "60 g", protein: 0.5 },
    ],
    extras: ["Flor comestible"],
    recipeAllergens: ["gluten", "leche", "huevo", "frutos-secos", "soya"],
    recipeVegan: false,
    noAddedSugar: false,
    defaults: {},
    art: { kind: "waffle", variant: "date" },
  },
  {
    slug: "choco-waffle",
    code: "PL-11",
    name: "Choco Waffle",
    category: "waffles",
    summary: "Waffle de cacao con banano y nibs. Para los días de chocolate.",
    description:
      "Waffle de cacao con avena, claras de huevo y proteína de suero, servido con banano, nibs de cacao y yogur griego. Para los días de chocolate.",
    price: 25900,
    nutrients: { protein: 31, carbs: 47, fat: 11 },
    serving: "1 waffle con toppings",
    recipe: [
      { name: "Mezcla proteica de cacao (avena, claras y whey)", amount: "75 g", protein: 26 },
      { name: "Yogur griego", amount: "40 g", protein: 2.7 },
      { name: "Nibs de cacao", amount: "10 g", protein: 1.4 },
      { name: "Banano", amount: "80 g", protein: 0.9 },
    ],
    extras: ["Hilo de chocolate oscuro"],
    recipeAllergens: ["gluten", "leche", "huevo", "soya"],
    recipeVegan: false,
    noAddedSugar: false,
    defaults: {},
    art: { kind: "waffle", variant: "choco" },
  },
];

export const FEATURED_SLUG = "berry-moon";

export const QR_SHOWCASE_SLUGS = ["berry-moon", "pink-lab", "matcha-cloud", "lab-latte", "waffle-date"];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0];
}

export function productsByCategory(id: CategoryId) {
  return PRODUCTS.filter((product) => product.category === id);
}

export function dayName(product: Product) {
  return product.day ? DAY_NAMES[product.day - 1] : undefined;
}
