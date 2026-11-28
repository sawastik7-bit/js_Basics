/* Exercise 6 - Objects: build, read, update, destructure
 * Goal: model a single item (a product) and compute something from its fields.
 * Concepts: object literal, dot vs bracket access, computed keys, destructuring,
 *           Object.entries(), spread to copy without mutation.
 */

function makeProduct({ name, price, quantity = 1, tags = [] }) {
  return {
    name,
    price,
    quantity,
    tags,
    // A method that reads other properties with `this`
    total() {
      return price * quantity;
    },
  };
}

// Reading values safely: bracket access works with dynamic keys
function getField(obj, key, fallback = null) {
  return key in obj ? obj[key] : fallback;
}

// Return a NEW object with one field changed (immutable update)
function withPrice(product, newPrice) {
  return { ...product, price: newPrice };
}

// Destructuring with rename and a default in one line
function describe(product) {
  const { name, price, quantity: qty = 0 } = product;
  return `${name} x${qty} @ ${price}`;
}

// Turn an object into a query string: "name=Coffee&price=9"
function toQueryString(params) {
  return Object.entries(params)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join("&");
}

module.exports = { makeProduct, getField, withPrice, describe, toQueryString };

if (require.main === module) {
  const p = makeProduct({ name: "Coffee beans", price: 9, quantity: 3, tags: ["food"] });
  console.log(p);
  console.log("total    :", p.total());
  console.log("getField :", getField(p, "price"), getField(p, "missing", "n/a"));
  console.log("describe :", describe(p));
  const cheaper = withPrice(p, 7.5);
  console.log("copy     :", cheaper.price, "original:", p.price);
  console.log("query    :", toQueryString({ name: "Coffee beans", price: 9 }));
}
