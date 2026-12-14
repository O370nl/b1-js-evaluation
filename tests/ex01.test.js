import { formatRecipe as exercise } from "../exercices/ex01.js";
import { assertEqual } from "./outils.js";

export const checks = [
  {
    name: "Présente le nom et le temps total d’une recette cuite",
    points: 1,
    run() {
      assertEqual(exercise({ name: "Crêpes", prepTimeMinutes: 10, cookTimeMinutes: 20 }), "Crêpes - 30 min");
      assertEqual(exercise({ name: "Lasagnes", prepTimeMinutes: 30, cookTimeMinutes: 45 }), "Lasagnes - 75 min");
    }
  },
  {
    name: "Ajoute « , sans cuisson » quand le temps de cuisson vaut 0",
    points: 1,
    run() {
      assertEqual(exercise({ name: "Salade grecque", prepTimeMinutes: 15, cookTimeMinutes: 0 }), "Salade grecque - 15 min, sans cuisson");
    }
  }
];
