import { startPage as exercise } from "../exercices/ex05.js";
import { assertEqual, clickCheck, names, recipes, setTime, settle, text } from "./outils.js";

// Lance startPage avec un chargement et un affichage contrôlés, et note chaque affichage.
async function start() {
  const renders = [];
  await exercise(async () => recipes, shown => renders.push(names(shown)));
  await settle();
  return renders;
}

const all = ["Crêpes", "Salade grecque", "Lasagnes"];

export const checks = [
  {
    name: "Charge les recettes puis les affiche toutes",
    points: 1,
    async run() {
      assertEqual(await start(), [all]);
    }
  },
  {
    name: "À chaque clic sur Filtrer, affiche les recettes filtrées par le temps saisi",
    points: 1,
    async run() {
      const renders = await start();
      setTime("30"); clickCheck(); clickCheck();
      assertEqual(renders.slice(1), [["Crêpes", "Salade grecque"], ["Crêpes", "Salade grecque"]]);
    }
  },
  {
    name: "Champ vidé, un clic réaffiche toutes les recettes",
    points: 1,
    async run() {
      const renders = await start();
      setTime("30"); clickCheck();
      setTime(""); clickCheck();
      assertEqual(renders.at(-1), all);
    }
  },
  {
    name: "Affiche « Chargement impossible » dans #status quand load lève une erreur",
    points: 1,
    bonus: true,
    async run() {
      try {
        await exercise(async () => { throw new Error("HTTP 503"); }, () => {});
      } catch {
        throw new Error("l’erreur de load n’est pas interceptée");
      }
      await settle();
      assertEqual(text("#status"), "Chargement impossible");
    }
  }
];
