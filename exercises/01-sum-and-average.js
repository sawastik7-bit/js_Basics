/* Exercise 1 - Arrays: sum and average
 * Goal: take a list of numbers and return the total and the mean.
 * Concepts: for...of loop, reduce(), array length, division by zero guard.
 */

// Loop version - easiest to read for a beginner
function sumWithLoop(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}

// reduce() version - the "functional" way
const sumWithReduce = (numbers) => numbers.reduce((acc, n) => acc + n, 0);

// Average: sum / count. Empty array has no average -> return 0.
function average(numbers) {
  if (numbers.length === 0) return 0;
  return sumWithReduce(numbers) / numbers.length;
}

module.exports = { sumWithLoop, sumWithReduce, average };

// --- demo ---
if (require.main === module) {
  const nums = [4, 8, 15, 16, 23, 42];
  console.log("numbers :", nums);
  console.log("sum     :", sumWithLoop(nums));
  console.log("sum(r)  :", sumWithReduce(nums));
  console.log("average :", average(nums).toFixed(2));
  console.log("average of []:", average([]));
}
