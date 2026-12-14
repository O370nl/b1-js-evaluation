import { filterByName as exercise } from "../exercices/ex06.js";
import { assertEqual, names, recipes } from "./outils.js";

export const checks = [
  {
    name: "Garde les recettes dont le nom contient le terme, sans tenir compte des majuscules ni des espaces autour",
    points: 1,
    bonus: true,
    run() {
      assertEqual(names(exercise(recipes, " SA ")), ["Salade grecque", "Lasagnes"]);
      assertEqual(names(exercise(recipes, "crê")), ["Crêpes"]);
      assertEqual(names(exercise(recipes, "")), ["Crêpes", "Salade grecque", "Lasagnes"]);
    }
  }
];
