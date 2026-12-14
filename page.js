// Ce fichier relie vos exercices à la page. Vous n’avez pas besoin de le modifier.
const localRecipes = [
  { name: "Crêpes", prepTimeMinutes: 10, cookTimeMinutes: 20 },
  { name: "Salade grecque", prepTimeMinutes: 15, cookTimeMinutes: 0 },
  { name: "Lasagnes", prepTimeMinutes: 30, cookTimeMinutes: 45 }
];

const notice = document.querySelector("#notice");
function addNotice(message) {
  notice.textContent = (notice.textContent + " " + message).trim();
}

// Chaque exercice est chargé à part : une erreur dans un fichier n’empêche pas les autres de fonctionner.
async function importExercise(number) {
  try {
    return await import("./exercices/ex" + number + ".js");
  } catch (error) {
    addNotice("Le fichier exercices/ex" + number + ".js contient une erreur : " + error.message + ".");
    return {};
  }
}

const { renderRecipes } = await importExercise("03");
const { loadRecipes } = await importExercise("04");
const { startPage } = await importExercise("05");
const { filterByName } = await importExercise("06");
const { sortByTime } = await importExercise("07");

let rendered = false;
// Affiche les recettes reçues, après les bonus s’ils sont faits.
function render(recipes) {
  rendered = true;
  const term = document.querySelector("#search").value;
  if (term.trim() && filterByName) {
    recipes = filterByName(recipes, term) ?? recipes;
  }
  if (document.querySelector("#sort-by-time").checked && sortByTime) {
    recipes = sortByTime(recipes) ?? recipes;
  }
  renderRecipes(recipes);
}

// Le mode échec remplace la réponse de DummyJSON par un statut 503, sans toucher à votre code.
async function loadWithFailure() {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ message: "Service Unavailable" }, { status: 503 });
  try {
    return await loadRecipes();
  } finally {
    globalThis.fetch = original;
  }
}

const source = new URLSearchParams(location.search).get("source") ?? "dummyjson";
const modes = {
  dummyjson: ["Recettes chargées depuis DummyJSON par votre exercice 04.", loadRecipes],
  local: ["Données locales : Crêpes, Salade grecque et Lasagnes.", async () => localRecipes],
  echec: ["Le serveur simulé répond 503. Avec les deux bonus de gestion d’erreurs, la page affiche « Chargement impossible ».", loadWithFailure]
};
const [description, load] = modes[source] ?? modes.dummyjson;
document.querySelector("#mode").textContent = description;
for (const button of document.querySelectorAll("[data-source]")) {
  button.disabled = button.dataset.source === source;
  button.onclick = () => location.assign("?source=" + button.dataset.source);
}

if (startPage && renderRecipes) {
  try {
    await startPage(load, render);
  } catch (error) {
    addNotice("startPage a levé une erreur : " + error.message + ".");
  }
  await new Promise(resolve => setTimeout(resolve, 300));
  if (!rendered && source === "local") {
    addNotice("L’exercice 05 n’affiche encore rien : la page appelle directement votre renderRecipes pour que vous puissiez essayer l’exercice 03.");
    render(localRecipes);
  } else if (!rendered && source !== "echec") {
    addNotice("L’exercice 05 n’affiche encore rien. Pour essayer l’exercice 03, choisissez « Données locales ».");
  }
}
