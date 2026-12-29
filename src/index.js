// Icon Pack — metadata entry point. Icon artwork lives in icons/<category>/<name>.svg;
// React components are generated into react/ by `npm run build:react`.
import data from "../icons.json" with { type: "json" };

export const icons = data.icons.map((i) => ({ ...i, svg: `icons/${i.category}/${i.name}.svg` }));
export const iconCount = data.count;
export const categories = [...new Set(data.icons.map((i) => i.category))].sort();
export const getIcon = (name) => icons.find((i) => i.name === name);
export const searchIcons = (query) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return icons.filter((i) =>
    terms.every((t) => `${i.name} ${i.category} ${i.tags.join(" ")}`.includes(t)));
};
export default data;
