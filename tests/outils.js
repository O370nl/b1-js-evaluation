function valuesMatch(actual, expected) {
  if (Object.is(actual, expected)) return true;
  if (actual === null || expected === null || typeof actual !== "object" || typeof expected !== "object") {
    return false;
  }

  if (Array.isArray(actual) !== Array.isArray(expected)) return false;
  if (Array.isArray(expected) && actual.length !== expected.length) return false;

  const keys = Object.keys(expected);
  return Object.keys(actual).length === keys.length
    && keys.every(key => Object.hasOwn(actual, key) && valuesMatch(actual[key], expected[key]));
}

// what nomme la valeur vérifiée dans le message d’erreur, par exemple « nombre de lignes ».
export function assertEqual(actual, expected, what = "") {
  if (!valuesMatch(actual, expected)) {
    throw new Error((what ? what + " : " : "") + "attendu " + JSON.stringify(expected) + ", obtenu " + JSON.stringify(actual));
  }
}

// Noms des recettes d’un tableau, pour des messages d’erreur lisibles.
export function names(recipes) {
  if (!Array.isArray(recipes)) return recipes;
  return recipes.map(recipe => recipe?.name);
}

// Texte qu’affiche une ligne quand on lui donne value avec textContent.
export function asText(value) {
  const row = document.createElement("li");
  row.textContent = value;
  return row.textContent;
}

export const text = selector => document.querySelector(selector).textContent;
export const listTexts = () => Array.from(document.querySelectorAll("#recipes li"), row => row.textContent.trim());
export const setTime = value => { document.querySelector("#time").value = value; };
export const clickCheck = () => document.querySelector("#check").click();
// Laisse le temps aux promesses écrites avec then de se terminer.
export const settle = () => new Promise(resolve => setTimeout(resolve, 50));

// Remplace fetch le temps de run, note les adresses demandées et répond avec reply.
export async function recordFetch(reply, run) {
  const urls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async url => {
    urls.push(String(url));
    return reply();
  };
  try {
    await run();
  } finally {
    globalThis.fetch = original;
  }
  return urls;
}

// Les recettes du sujet.
export const recipes = [
  { name: "Crêpes", prepTimeMinutes: 10, cookTimeMinutes: 20 },
  { name: "Salade grecque", prepTimeMinutes: 15, cookTimeMinutes: 0 },
  { name: "Lasagnes", prepTimeMinutes: 30, cookTimeMinutes: 45 }
];
