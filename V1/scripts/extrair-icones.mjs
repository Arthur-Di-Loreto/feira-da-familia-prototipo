// B04: copia, dos pacotes do Font Awesome 6.5.2 (licença CC BY 4.0), só os
// desenhos dos ícones usados no site para components/icones-svg.ts.
// Assim os ícones viram SVG inline e o CSS + fontes do CDN (cdnjs) saem.
// Uso: npm run extrair-icones
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const ICONES = {
  "arrow-right": "solid/faArrowRight",
  "arrow-left": "solid/faArrowLeft",
  whatsapp: "brands/faWhatsapp",
  instagram: "brands/faInstagram",
  "location-dot": "solid/faLocationDot",
  "calendar-days": "solid/faCalendarDays",
  calendar: "regular/faCalendar",
  utensils: "solid/faUtensils",
  store: "solid/faStore",
  "magnifying-glass": "solid/faMagnifyingGlass",
  plus: "solid/faPlus",
  minus: "solid/faMinus",
  route: "solid/faRoute",
  "people-group": "solid/faPeopleGroup",
  leaf: "solid/faLeaf",
  "glass-water": "solid/faGlassWater",
  "child-reaching": "solid/faChildReaching",
  carrot: "solid/faCarrot",
  "cake-candles": "solid/faCakeCandles",
  "book-open": "solid/faBookOpen",
  person: "solid/faPerson",
  "door-open": "solid/faDoorOpen",
  "hand-pointer": "regular/faHandPointer",
  phone: "solid/faPhone",
  user: "solid/faUser",
  xmark: "solid/faXmark",
  "cart-shopping": "solid/faCartShopping",
  trash: "solid/faTrash",
  map: "solid/faMap",
};

const linhas = Object.entries(ICONES).map(([nome, caminho]) => {
  const [estilo, arquivo] = caminho.split("/");
  const { width, height, svgPathData } = require(`@fortawesome/free-${estilo}-svg-icons/${arquivo}`);
  return `  "${nome}": [${width}, ${height}, "${svgPathData}"],`;
});

writeFileSync(
  "components/icones-svg.ts",
  `// Gerado por scripts/extrair-icones.mjs — não editar à mão.
// Ícones: Font Awesome Free 6.5.2, https://fontawesome.com — licença CC BY 4.0.
export const ICONES = {
${linhas.join("\n")}
} as const satisfies Record<string, readonly [number, number, string]>;
`,
);
console.log(`${linhas.length} ícones gravados em components/icones-svg.ts`);
