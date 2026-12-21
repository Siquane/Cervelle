/** Ce que l'écran d'attente dit pendant que le serveur se réveille (`Loading` dans ui.tsx). */
export const WAKE_MESSAGES = [
  { afterMs: 4_000, text: "Le serveur se réveille. Encore un petit moment…" },
  { afterMs: 30_000, text: "C'est un peu long, mais c'est normal. Le serveur met parfois une minute à se réveiller. Reste ici, l'appli réessaie toute seule." },
];
