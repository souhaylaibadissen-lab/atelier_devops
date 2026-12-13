const test = require("node:test");
const assert = require("node:assert");
const { moyenne, mention, statistiques } = require("../src/notes.js");
test("moyenne de 10, 12 et 14 = 12", () => {
assert.strictEqual(moyenne([10, 12, 14]), 12);
});
test("moyenne d'une liste vide = 0", () => {
assert.strictEqual(moyenne([]), 0);
});
test("mentions", () => {
assert.strictEqual(mention(16.5), "Très bien");
assert.strictEqual(mention(12), "Assez bien");
assert.strictEqual(mention(9.99), "Non validé");
});
test("statistiques min et max", () => {
  assert.deepStrictEqual(statistiques([10, 15, 8]), { min: 8, max: 15 });
  assert.deepStrictEqual(statistiques([]), { min: 0, max: 0 });
});