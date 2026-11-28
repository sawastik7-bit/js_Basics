/* Exercise 2 - Arrays: filter and the modulo operator
 * Goal: keep only the even numbers, and the odd ones, without changing the original array.
 * Concepts: filter(), % (modulo), non-mutating array methods.
 */

const isEven = (n) => n % 2 === 0;

function evens(numbers) {
  return numbers.filter(isEven);
}

// A number is odd when dividing by 2 leaves a remainder of 1 or -1.
// Using !== 0 keeps it correct for negative numbers too.
function odds(numbers) {
  return numbers.filter((n) => n % 2 !== 0);
}

module.exports = { isEven, evens, odds };

if (require.main === module) {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, -9];
  console.log("original:", nums);
  console.log("evens   :", evens(nums));
  console.log("odds    :", odds(nums));
  console.log("original untouched:", nums);
}
