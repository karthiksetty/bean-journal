// The variety families and coffee countries on the Learn page.
// Lineages follow the World Coffee Research catalogue where it covers a variety.
export const FAMILIES = [
  {
    key: "ethiopian", name: "Ethiopian & Gesha", tile: "#D9A99B", cof: ["#D08B4E", "#5A2A22"],
    text: "Arabica comes from the forests of Ethiopia, where thousands of local types, called landraces, still grow. Gesha is one of them, made famous by Panama.",
    tastes: "Jasmine, bergamot, peach, a tea-like body",
    names: "Gesha (also spelled Geisha), landrace, heirloom, 74110",
  },
  {
    key: "typica", name: "Typica", tile: "#9DB0A8", cof: ["#B98552", "#4A2E1C"],
    text: "One of the two old lines that spread from Yemen around the world. The trees are tall and give little fruit, so it is getting rarer.",
    tastes: "Clean and gentle, with a soft sweetness",
    names: "Typica, Pache, Maragogipe, Blue Mountain",
  },
  {
    key: "bourbon", name: "Bourbon", tile: "#D2483A", cof: ["#C27A3E", "#6B2C1F"],
    text: "The other old line, named after the island now called Réunion. Caturra and Pacas are natural, shorter mutations of it.",
    tastes: "Caramel, red fruit, a round balance",
    names: "Red and Yellow Bourbon, Caturra, Pacas",
  },
  {
    key: "crosses", name: "Classic crosses", tile: "#D9A441", cof: ["#E0A65A", "#8A4E22"],
    text: "Typica and Bourbon types bred with each other, by nature or by people. Mundo Novo and Catuai are everyday varieties in Brazil; Pacamara has famously large beans.",
    tastes: "Nuts, chocolate, a mellow sweetness; Pacamara is bolder",
    names: "Mundo Novo, Catuai, Acaiá, Pacamara",
  },
  {
    key: "kenyan", name: "Kenyan classics", tile: "#5A2A22", cof: ["#D08B4E", "#3A160E"],
    text: "Trees picked out in Kenya in the 1930s by Scott Laboratories, hence SL. They share a home more than a family: SL28 sits with the Bourbons, SL34 with the Typicas.",
    tastes: "Blackcurrant, grapefruit, a vivid acidity",
    names: "SL28, SL34",
  },
  {
    key: "hybrids", name: "Modern hybrids", tile: "#A47B60", cof: ["#9C5A33", "#2E160E"],
    text: "Bred to survive leaf rust and other diseases, often using a natural arabica and robusta cross from Timor. Once looked down on, the best now win prizes.",
    tastes: "It varies: herbal and plain, or fruity and complex",
    names: "Castillo, Catimor, Ruiru 11, Batian, Parainema, Centroamericano (H1)",
  },
];

// Names that mislead or whose family is still argued over. Checked first, so Pink Bourbon never counts as a Bourbon.
const RULES = [
  ["puzzles", /pink bourbon|bourb[oó]n aj[ií]|aj[ií] bourb[oó]n|sidra|ombligon|ombligón|improved typica|typica mejorad[oa]/],
  ["hybrids", /castillo|catimor|sarchimor|ruiru|batian|parainema|cent\w*\s?americano|\bh1\b|\bsln?\s?-?9\b|\bs\.?\s?795\b|sj-?133|catuca[ií]|^(variedad )?colombia$/],
  ["kenyan", /\bsl\s?-?(28|34)\b/],
  ["ethiopian", /ge(i)?sha|landrace|heirloom|\b741\d\d\b/],
  ["crosses", /mundo novo|catua[ií]|acai[aá]|pacamara/],
  ["typica", /typica|pache|maragogi[py]e|blue mountain/],
  ["bourbon", /bourb[oó]n|caturra|pacas|tekisic/],
];

// The family of one variety name, or null when the guide does not cover it.
export function varietyFamily(variety) {
  const name = (variety || "").trim().toLowerCase();
  return RULES.find(([, rule]) => rule.test(name))?.[0] || null;
}

// Flavours are tendencies, not rules. Small countries get a map marker `at` [longitude, latitude].
export const COUNTRIES = [
  { name: "Mexico", area: "Americas", families: ["typica", "bourbon", "crosses"], tastes: "Nuts, milk chocolate, light citrus", varieties: "Typica, Bourbon, Mundo Novo", regions: "Chiapas, Oaxaca, Veracruz" },
  { name: "Guatemala", area: "Americas", families: ["bourbon", "crosses", "typica"], tastes: "Cocoa, spice, bright apple", varieties: "Bourbon, Caturra, Catuai, Pache", regions: "Antigua, Huehuetenango, Atitlán" },
  { name: "El Salvador", area: "Americas", at: [-88.9, 13.7], families: ["bourbon", "crosses"], tastes: "Caramel, red fruit, soft acidity", varieties: "Bourbon, Pacas, Pacamara", regions: "Apaneca-Ilamatepec, Chalatenango" },
  { name: "Honduras", area: "Americas", families: ["hybrids", "bourbon", "crosses"], tastes: "Apricot, chocolate, juicy sweetness", varieties: "Parainema, Catuai, Caturra", regions: "Santa Bárbara, Marcala, El Paraíso" },
  { name: "Nicaragua", area: "Americas", families: ["bourbon", "crosses"], tastes: "Chocolate, stone fruit, gentle citrus", varieties: "Caturra, Catuai, Pacamara", regions: "Jinotega, Matagalpa, Nueva Segovia" },
  { name: "Costa Rica", area: "Americas", at: [-84.1, 9.9], families: ["bourbon", "crosses", "ethiopian", "hybrids"], tastes: "Honey, orange, clean brightness", varieties: "Caturra, Catuai, Gesha", regions: "Tarrazú, West Valley, Turrialba" },
  { name: "Panama", area: "Americas", at: [-82.2, 8.7], families: ["ethiopian", "crosses", "bourbon"], tastes: "Jasmine, bergamot, tropical fruit", varieties: "Gesha, Caturra, Catuai", regions: "Boquete, Volcán" },
  { name: "Jamaica", area: "Americas", at: [-77.3, 18.1], families: ["typica"], tastes: "Mild, smooth, lightly nutty", varieties: "Typica (Blue Mountain)", regions: "Blue Mountains" },
  { name: "Colombia", area: "Americas", families: ["bourbon", "hybrids", "ethiopian", "puzzles"], tastes: "Caramel and red fruit; florals from the newer varieties", varieties: "Caturra, Castillo, Colombia, Pink Bourbon, Gesha", regions: "Huila, Nariño, Quindío, Risaralda" },
  { name: "Ecuador", area: "Americas", families: ["puzzles", "typica", "bourbon"], tastes: "Florals, red fruit, crisp sweetness", varieties: "Typica Mejorado, Sidra, Typica", regions: "Loja, Pichincha" },
  { name: "Peru", area: "Americas", families: ["typica", "bourbon"], tastes: "Soft fruit, nuts, mild chocolate", varieties: "Typica, Caturra, Bourbon, Pache", regions: "Cajamarca, Cusco, Junín" },
  { name: "Bolivia", area: "Americas", families: ["typica", "bourbon", "crosses"], tastes: "Sweet, clean, gentle fruit", varieties: "Typica, Caturra, Catuai", regions: "Caranavi" },
  { name: "Brazil", area: "Americas", families: ["crosses", "bourbon", "hybrids"], tastes: "Nuts, chocolate, low acidity", varieties: "Mundo Novo, Catuai, Yellow Bourbon", regions: "Minas Gerais, São Paulo, Bahia" },
  { name: "Ethiopia", area: "Africa & Arabia", families: ["ethiopian"], tastes: "Jasmine and citrus washed; blueberry natural", varieties: "Thousands of local landraces", regions: "Yirgacheffe, Guji, Sidama, Jimma" },
  { name: "Yemen", area: "Africa & Arabia", families: ["typica", "bourbon"], tastes: "Dried fruit, spice, wine", varieties: "Old local types, ancestors of Typica and Bourbon", regions: "Haraz, Bani Matar" },
  { name: "Kenya", area: "Africa & Arabia", families: ["kenyan", "hybrids"], tastes: "Blackcurrant, grapefruit, vivid acidity", varieties: "SL28, SL34, Ruiru 11, Batian", regions: "Nyeri, Kirinyaga, Kiambu" },
  { name: "Uganda", area: "Africa & Arabia", families: ["typica", "kenyan"], tastes: "Dark fruit, cocoa, full body", varieties: "SL14, SL28, and a lot of robusta", regions: "Mount Elgon, Rwenzori" },
  { name: "Rwanda", area: "Africa & Arabia", at: [29.7, -1.9], families: ["bourbon"], tastes: "Red fruit, orange, black tea", varieties: "Red Bourbon and close relatives", regions: "Nyamasheke, Huye, Gakenke" },
  { name: "Burundi", area: "Africa & Arabia", at: [29.9, -3.4], families: ["bourbon"], tastes: "Berries, citrus, honey", varieties: "Red Bourbon and close relatives", regions: "Kayanza, Ngozi" },
  { name: "Tanzania", area: "Africa & Arabia", families: ["bourbon", "typica"], tastes: "Blackberry, citrus, bright and clean", varieties: "Bourbon and Typica types", regions: "Kilimanjaro, Mbeya, Arusha" },
  { name: "India", area: "Asia & Pacific", families: ["hybrids"], tastes: "Spice, dark chocolate, dried fruit", varieties: "S795, Selection 9, Catimor types", regions: "Chikmagalur, Coorg, Araku Valley" },
  { name: "China", area: "Asia & Pacific", families: ["hybrids"], tastes: "Nuts and herbs; fruitier with newer processing", varieties: "Catimor", regions: "Yunnan" },
  { name: "Myanmar", area: "Asia & Pacific", families: ["crosses", "hybrids"], tastes: "Red fruit, sweet spice, chocolate", varieties: "Catuai, Catimor types", regions: "Ywangan, Pyin Oo Lwin" },
  { name: "Thailand", area: "Asia & Pacific", families: ["hybrids", "typica", "crosses"], tastes: "Plum, black tea, brown sugar", varieties: "Catimor types, Typica, Catuai", regions: "Chiang Rai, Chiang Mai" },
  { name: "Vietnam", area: "Asia & Pacific", families: ["hybrids"], tastes: "Strong, nutty, bittersweet", varieties: "Mostly robusta; Catimor in the highlands", regions: "Central Highlands, Son La" },
  { name: "Indonesia", area: "Asia & Pacific", families: ["hybrids", "typica"], tastes: "Earth, cedar, spice, heavy body", varieties: "Catimor types, Typica", regions: "Sumatra, Java, Sulawesi" },
  { name: "Papua New Guinea", area: "Asia & Pacific", families: ["typica", "bourbon"], tastes: "Tropical fruit, sugarcane, soft acidity", varieties: "Typica, Bourbon", regions: "Eastern and Western Highlands" },
];

export const AREAS = ["Americas", "Africa & Arabia", "Asia & Pacific"];

const patterns = COUNTRIES.map(({ name }) => [name, new RegExp(`\\b${name}\\b`, "i")]);

// The countries a bean's free-text regions mention.
export const beanCountries = bean =>
  patterns.filter(([, pattern]) => bean.region.some(region => pattern.test(region))).map(([name]) => name);

export const beanFamilies = bean => [...new Set(bean.variety.map(varietyFamily).filter(Boolean))];
