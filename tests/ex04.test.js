import { loadRecipes as exercise } from "../exercices/ex04.js";
import { assertEqual, recordFetch } from "./outils.js";

const answer = { recipes: [{ name: "Crêpes", prepTimeMinutes: 10, cookTimeMinutes: 20 }], total: 1, skip: 0, limit: 1 };

export const checks = [
  {
    name: "Demande https://dummyjson.com/recipes?limit=10",
    points: 1,
    async run() {
      const urls = await recordFetch(() => Response.json(answer), async () => {
        try { await exercise(); } catch { /* seule l’adresse est vérifiée ici */ }
      });
      assertEqual(urls.length, 1);
      const url = new URL(urls[0]);
      assertEqual(url.origin + url.pathname, "https://dummyjson.com/recipes");
      assertEqual(url.searchParams.get("limit"), "10");
    }
  },
  {
    name: "Renvoie le tableau recipes de la réponse JSON",
    points: 2,
    async run() {
      let result;
      await recordFetch(() => Response.json(answer), async () => { result = await exercise(); });
      assertEqual(result, answer.recipes);
    }
  },
  {
    name: "Lève l’erreur « HTTP 503 » quand le serveur répond 503",
    points: 1,
    bonus: true,
    async run() {
      let message = "aucune erreur levée";
      await recordFetch(() => Response.json({ message: "Service Unavailable" }, { status: 503 }), async () => {
        try { await exercise(); } catch (error) { message = error.message; }
      });
      assertEqual(message, "HTTP 503");
    }
  }
];
