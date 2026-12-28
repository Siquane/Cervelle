import fs from "node:fs";
import path from "node:path";

// « href: null » cache un onglet mais, depuis expo-router 58, renvoie aussi à
// l'accueil quand on ouvre sa page : Minuteur, Agenda, Progrès et Amis étaient
// devenus impossibles à ouvrir.
it("les pages sans onglet restent ouvrables", () => {
  const layout = fs.readFileSync(path.join(__dirname, "../../../app/child/(tabs)/_layout.tsx"), "utf8");
  const code = layout.split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
  expect(code).not.toMatch(/href:\s*null/);
});
