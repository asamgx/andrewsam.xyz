// Small settings kept as data attributes on <html>, so CSS can use them too.
export function set(key: "palette" | "mode", value: string) {
  document.documentElement.dataset[key] = value;
  // Light or dark is remembered. Another palette lasts for this tab.
  (key === "mode" ? localStorage : sessionStorage).setItem(key, value);
}

export const flip = () => set("mode", document.documentElement.dataset.mode === "dark" ? "light" : "dark");
