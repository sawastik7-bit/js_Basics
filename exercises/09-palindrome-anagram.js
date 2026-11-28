/* Exercise 9 - Strings + arrays: palindrome and anagram check
 * Goal: compare a string with its reverse, normalising case and punctuation first.
 * Concepts: regex replace, split/reverse/join, sort() on characters, early exit.
 */

// Normalise: lowercase, keep letters and digits only
const normalise = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function isPalindrome(text) {
  const clean = normalise(text);
  return clean === [...clean].reverse().join("");
}

// Two strings are anagrams when their sorted letters are identical
function isAnagram(a, b) {
  const key = (s) => [...normalise(s)].sort().join("");
  return key(a) === key(b);
}

module.exports = { normalise, isPalindrome, isAnagram };

if (require.main === module) {
  ["racecar", "A man, a plan, a canal: Panama", "hello"].forEach((s) =>
    console.log(JSON.stringify(s), "->", isPalindrome(s))
  );
  console.log("listen / silent ->", isAnagram("listen", "silent"));
  console.log("evil / vile     ->", isAnagram("evil", "vile"));
  console.log("cat / dog       ->", isAnagram("cat", "dog"));
}
