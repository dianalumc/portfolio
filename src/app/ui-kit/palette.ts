const families = [
  { id: 'ink', name: 'Tinta y grises' },
  { id: 'lavender', name: 'Lavanda' },
  { id: 'green', name: 'Verde' },
  { id: 'red', name: 'Rojo, solo para errores' },
];

const brands = { '--ink': 'Tinta, de la marca', '--lavender': 'Lavanda, de la marca', '--lime': 'Lima, de la marca' };

/** Nombres de todas las variables que declara el sitio, también dentro de un @import. */
function variableNames(rules: CSSRuleList): string[] {
  return [...rules].flatMap((rule) => {
    if (rule instanceof CSSImportRule) return rule.styleSheet ? namesOf(rule.styleSheet) : [];
    if (rule instanceof CSSStyleRule && rule.selectorText.includes(':root')) return [...rule.style].filter((name) => name.startsWith('--'));
    return [];
  });
}

function namesOf(sheet: CSSStyleSheet) {
  try {
    return variableNames(sheet.cssRules);
  } catch {
    return []; // El navegador no deja leer hojas de otro sitio, como la de las letras
  }
}

/** La paleta de variables.css, por familia y de oscuro a claro. Un color nuevo aparece sin tocar nada aquí. */
export function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  const found = [...new Set([...document.styleSheets].flatMap(namesOf))].flatMap((name) => {
    const match = /^--([a-z]+)-(\d+)$/.exec(name);
    return match ? [{ token: name.slice(2), family: match[1], light: Number(match[2]), hex: read(name) }] : [];
  });
  // Una familia nueva también se muestra, aunque todavía no tenga nombre
  const extra = [...new Set(found.map(({ family }) => family))].filter((id) => !families.some((family) => family.id === id));
  return [...families, ...extra.map((id) => ({ id, name: id }))].map(({ id, name }) => ({
    name,
    colors: found
      .filter(({ family }) => family === id)
      .sort((a, b) => a.light - b.light)
      .map((color) => ({ ...color, brand: Object.entries(brands).find(([token]) => read(token) === color.hex)?.[1] })),
  }));
}
