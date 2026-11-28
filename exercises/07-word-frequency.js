/* Exercise 7 - Objects as a counter: word frequency
 * Goal: count how often each word appears in a sentence.
 * Concepts: object as a dictionary, `obj[key] = (obj[key] || 0) + 1`,
 *           Object.entries() + sort() to rank results.
 */

function wordFrequency(sentence) {
  const counts = {};
  // Split on anything that is not a letter/number, drop empties, lowercase
  const words = sentence
    .toLowerCase()
    .split(/[^a-z0-9']+/)
    .filter(Boolean);

  for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
  }
  return counts;
}

// [["the", 3], ["cat", 2]] - biggest count first, ties alphabetical
function topWords(sentence, limit = 5) {
  return Object.entries(wordFrequency(sentence))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit);
}

module.exports = { wordFrequency, topWords };

if (require.main === module) {
  const text = "The cat sat on the mat. The CAT was happy, the mat was flat!";
  console.log(wordFrequency(text));
  console.log("top 3:", topWords(text, 3));
}
