// Lance les tests de chaque exercice et affiche le détail des points.
// Chaque fichier exNN.test.js exporte checks : une liste de vérifications { name, points, bonus, run }.
// Numéro, fonction, points et points bonus de chaque exercice.
const exercises = [
  ["01", "formatRecipe", 2, 0], ["02", "filterByTime", 3, 0], ["03", "renderRecipes", 3, 0],
  ["04", "loadRecipes", 3, 1], ["05", "startPage", 3, 1], ["06", "filterByName (bonus)", 0, 1],
  ["07", "sortByTime (bonus)", 0, 1]
];

const workbench = document.querySelector("#workbench");
const template = document.querySelector("template");
const totals = { points: 0, max: 0, bonus: 0, bonusMax: 0 };
for (const [, , points, bonus] of exercises) {
  totals.max += points;
  totals.bonusMax += bonus;
}

function withTimeout(promise) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("la fonction ne s’est pas terminée en 3 secondes")), 3000))
  ]);
}

function line(parent, text, className) {
  const item = document.createElement("li");
  item.textContent = text;
  if (className) item.className = className;
  parent.appendChild(item);
  return item;
}

for (const [number, title] of exercises) {
  const block = line(document.querySelector("#results"), "Exercice " + number + " · " + title);
  const details = document.createElement("ul");
  block.appendChild(details);
  let checks;
  try {
    ({ checks } = await import("./ex" + number + ".test.js"));
  } catch (error) {
    line(details, "✗ Le fichier ne se charge pas, vérifiez exercices/ex" + number + ".js : " + error.message, "echec");
    continue;
  }
  for (const check of checks) {
    const kind = check.bonus ? "bonus" : "points";
    const label = check.name + " (" + check.points + " " + (check.bonus ? "point bonus" : check.points > 1 ? "points" : "point") + ")";
    workbench.replaceChildren(template.content.cloneNode(true));
    try {
      await withTimeout(Promise.resolve().then(check.run));
      if (check.bonus) totals.bonus += check.points; else totals.points += check.points;
      line(details, "✓ " + label, "reussite");
    } catch (error) {
      line(details, "✗ " + label + " : " + error.message, "echec");
    }
  }
}

document.querySelector("#summary").textContent =
  "Exercices : " + totals.points + " / " + totals.max + " points. Bonus : " + totals.bonus + " / " + totals.bonusMax + " points.";
