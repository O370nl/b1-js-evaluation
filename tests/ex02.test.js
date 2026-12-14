import { filterByTime as exercise } from "../exercices/ex02.js";
import { assertEqual, names, recipes } from "./outils.js";

export const checks = [
  {
    name: "Garde les recettes dont le temps total est inférieur ou égal, dans l’ordre",
    points: 1,
    run() {
      assertEqual(names(exercise(recipes, "30")), ["Crêpes", "Salade grecque"]);
      assertEqual(names(exercise(recipes, "75")), ["Crêpes", "Salade grecque", "Lasagnes"]);
    }
  },
  {
    name: "Renvoie un tableau vide quand aucune recette ne convient",
    points: 1,
    run() {
      assertEqual(names(exercise(recipes, "10")), []);
    }
  },
  {
    name: "Renvoie toutes les recettes quand la saisie est vide",
    points: 1,
    run() {
      assertEqual(names(exercise(recipes, "")), ["Crêpes", "Salade grecque", "Lasagnes"]);
    }
  }
];
