/* Exercise 8 - Functions: parameters, defaults, rest, callbacks
 * Goal: four shapes a function can take in JS, all solving a small task.
 * Concepts: function declaration (hoisted), arrow function, default params,
 *           rest parameters (...), callback / higher-order function.
 */

// 1. Declaration - hoisted, so it can be called above its definition
function greetUser(name, greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

// 2. Rest params - collect any number of args into a real array
function sumAll(...numbers) {
  return numbers.reduce((acc, n) => acc + n, 0);
}

// 3. Higher-order: takes a function as a parameter
function applyTwice(value, fn) {
  return fn(fn(value));
}

// 4. Returns a function (closure): the returned fn remembers `rate`
function makeTaxCalculator(rate = 0.2) {
  return (amount) => Math.round(amount * rate * 100) / 100;
}

// 5. Optional callback with a guard, a very common real-world pattern
function done(onComplete) {
  const result = "finished";
  if (typeof onComplete === "function") onComplete(result);
  return result;
}

module.exports = { greetUser, sumAll, applyTwice, makeTaxCalculator, done };

if (require.main === module) {
  console.log(greetUser("Ann"));
  console.log(greetUser("Bob", "Hi"));
  console.log("sumAll:", sumAll(1, 2, 3), sumAll(), sumAll(...[4, 5]));
  console.log("applyTwice:", applyTwice(3, (x) => x * 2));
  const vat = makeTaxCalculator(0.2);
  console.log("tax on 49.99:", vat(49.99));
  done((r) => console.log("callback got:", r));
}
