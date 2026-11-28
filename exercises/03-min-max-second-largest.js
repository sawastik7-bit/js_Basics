/* Exercise 3 - Arrays: largest, smallest and second largest value
 * Goal: find max/min without Math.max on a huge array, and the runner-up value.
 * Concepts: manual loop with a "best so far" variable, sorting a copy with slice().
 */

function largest(numbers) {
  if (numbers.length === 0) return undefined;
  let best = numbers[0];
  for (const n of numbers) {
    if (n > best) best = n;
  }
  return best;
}

function smallest(numbers) {
  if (numbers.length === 0) return undefined;
  return numbers.reduce((min, n) => (n < min ? n : min));
}

// Second largest, assuming duplicates are not interesting (unique values only).
function secondLargest(numbers) {
  const sorted = [...numbers].sort((a, b) => b - a); // copy first: sort() mutates
  for (const n of sorted) {
    if (n < sorted[0]) return n; // first value that is smaller than the max
  }
  return undefined; // array had fewer than 2 distinct values
}

module.exports = { largest, smallest, secondLargest };

if (require.main === module) {
  const nums = [12, 45, 7, 45, 31, 99, 3];
  console.log("numbers       :", nums);
  console.log("largest       :", largest(nums));
  console.log("smallest      :", smallest(nums));
  console.log("second largest:", secondLargest(nums));
  console.log("empty         :", largest([]), secondLargest([5, 5]));
}
