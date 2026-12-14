import { renderRecipes as exercise } from "../exercices/ex03.js";
import { formatRecipe } from "../exercices/ex01.js";
import { asText, assertEqual, listTexts, recipes } from "./outils.js";

// Le texte attendu vient de votre formatRecipe : ce test ne dépend pas de la réussite de l’exercice 01.
export const checks = [
  {
    name: "Affiche un li par recette avec le texte de formatRecipe, dans l’ordre",
    points: 1,
    run() {
      exercise(recipes);
      assertEqual(listTexts().length, recipes.length, "nombre de lignes");
      assertEqual(listTexts(), recipes.map(recipe => asText(formatRecipe(recipe)).trim()));
    }
  },
  {
    name: "Vide la liste avant d’afficher",
    points: 1,
    run() {
      exercise(recipes);
      exercise([recipes[2]]);
      assertEqual(listTexts(), [asText(formatRecipe(recipes[2])).trim()]);
    }
  },
  {
    name: "Affiche seulement « Aucune recette » pour un tableau vide",
    points: 1,
    run() {
      exercise(recipes);
      exercise([]);
      assertEqual(listTexts(), ["Aucune recette"], "lignes affichées");
    }
  }
];
