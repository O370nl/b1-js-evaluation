import { sortByTime as exercise } from "../exercices/ex07.js";
import { assertEqual, names } from "./outils.js";

export const checks = [
  {
    name: "Trie par temps total puis par nom, sans modifier le tableau reçu",
    points: 1,
    bonus: true,
    run() {
      const recipes = [
        { name: "Lasagnes", prepTimeMinutes: 30, cookTimeMinutes: 45 },
        { name: "Omelette", prepTimeMinutes: 5, cookTimeMinutes: 10 },
        { name: "Gaspacho", prepTimeMinutes: 15, cookTimeMinutes: 0 }
      ];
      assertEqual(names(exercise(recipes)), ["Gaspacho", "Omelette", "Lasagnes"]);
      assertEqual(names(recipes), ["Lasagnes", "Omelette", "Gaspacho"]);
    }
  }
];
