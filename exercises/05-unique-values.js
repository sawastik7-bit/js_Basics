/* Exercise 5 - Arrays: remove duplicates and merge without mutating
 * Goal: unique values from a list, plus flattening a nested array.
 * Concepts: Set + spread, flat(), spread to copy, includes().
 */

function uniqueValues(items) {
  return [...new Set(items)];
}

// Keep the order of first appearance but only for objects, using a key function.
function uniqueBy(items, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = keyFn(item);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

const flattenOnce = (nested) => nested.flat();
const flattenDeep = (nested) => nested.flat(Infinity);

module.exports = { uniqueValues, uniqueBy, flattenOnce, flattenDeep };

if (require.main === module) {
  console.log(uniqueValues([1, 2, 2, 3, 1, 4]));
  console.log(uniqueValues(["a", "b", "a", "c"]));
  console.log(
    uniqueBy(
      [
        { id: 1, name: "Ann" },
        { id: 1, name: "Ann again" },
        { id: 2, name: "Bob" },
      ],
      (u) => u.id
    )
  );
  console.log(flattenOnce([1, [2, 3], [4]]));
  console.log(flattenDeep([1, [2, [3, [4, [5]]]]]));
}
