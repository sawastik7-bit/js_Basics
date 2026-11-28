/* Exercise 4 - Strings: reverse, count vowels, capitalise words
 * Goal: practise turning a string into an array, editing items and joining back.
 * Concepts: split(), reverse(), join(), toLowerCase(), Set for lookup.
 */

function reverseString(text) {
  return text.split("").reverse().join("");
  // modern alternative: [...text].reverse().join("")
}

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

function countVowels(text) {
  let count = 0;
  for (const ch of text.toLowerCase()) {
    if (VOWELS.has(ch)) count++;
  }
  return count;
}

// "hello world" -> "Hello World"
function titleCase(text) {
  return text
    .split(" ")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word))
    .join(" ");
}

module.exports = { reverseString, countVowels, titleCase };

if (require.main === module) {
  const text = "javascript is fun";
  console.log("original      :", text);
  console.log("reversed      :", reverseString(text));
  console.log("vowel count   :", countVowels(text));
  console.log("title case    :", titleCase(text));
  console.log("empty word ok :", JSON.stringify(titleCase("  hi   there ")));
}
