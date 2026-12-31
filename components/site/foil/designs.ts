import { machines } from "./machines";
import { relics } from "./relics";

// Two of foilpack's own designs, copied from its `designs` folder with their pictures and fonts (MIT and OFL).
const file = (name: string) => `/images/foilpack/${name}.webp`;
const card = (name: string, title: string, number: string, rarity: string, fact?: [string, string]) => ({
  content: { title, number, rarity, ...(fact && { facts: [{ label: fact[0], value: fact[1] }] }) }, art: file(name), artMask: file(`${name}-foil`),
});

export const designs = {
  relics: {
    name: "Relics", theme: relics, font: "400 40px 'Libre Caslon Condensed'",
    pack: { title: "Relics", art: file("eye"), artMask: file("eye-foil") },
    cards: [card("moon", "Tidekeeper", "I", "rare"), card("eye", "The Witness", "II", "legendary"), card("gate", "Threshold", "III", "epic"), card("knot", "The Coil", "IV", "legendary")],
  },
  machines: {
    name: "Machines", theme: machines, font: "800 40px 'Martian Mono'",
    pack: { title: "Machines", art: file("core"), artMask: file("core-foil") },
    cards: [card("core", "Engine Zero", "01", "legendary", ["Output", "9.4 PW"]), card("flux", "Quicksilver", "02", "epic", ["State", "Liquid"]), card("bloom", "Glass Garden", "03", "rare", ["Petals", "62"]), card("field", "Still Point", "04", "epic", ["Range", "0.0 m"])],
  },
};
export type DesignId = keyof typeof designs;
