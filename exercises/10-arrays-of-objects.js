/* Exercise 10 - Arrays of objects: filter, sort, group, summarise
 * Goal: the everyday "list of records" work behind any table or dashboard.
 * Concepts: find(), filter(), sort() with a comparator (never sort raw numbers
 *           as strings), reduce() into an object, map() to reshape.
 */

const users = [
  { id: 1, name: "Ann", role: "admin", age: 34, active: true },
  { id: 2, name: "Bob", role: "user", age: 27, active: false },
  { id: 3, name: "Cara", role: "admin", age: 41, active: true },
  { id: 4, name: "Dan", role: "user", age: 19, active: true },
  { id: 5, name: "Eve", role: "editor", age: 27, active: true },
];

const findById = (list, id) => list.find((u) => u.id === id) ?? null;

const activeUsers = (list) => list.filter((u) => u.active);

// Sort a COPY. Numeric comparator: a - b ascending, b - a descending.
const sortBy = (list, key, dir = "asc") =>
  [...list].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (dir === "asc" ? 1 : -1));

// Group into { admin: [...], user: [...] }
const groupBy = (list, keyFn) =>
  list.reduce((groups, item) => {
    const key = keyFn(item);
    (groups[key] ||= []).push(item);
    return groups;
  }, {});

// Just the fields we want, reshaped for display
const toRows = (list) => list.map(({ name, role }) => ({ name, role }));

const averageAge = (list) =>
  list.length === 0 ? 0 : list.reduce((sum, u) => sum + u.age, 0) / list.length;

module.exports = { users, findById, activeUsers, sortBy, groupBy, toRows, averageAge };

if (require.main === module) {
  console.log("find 3     :", findById(users, 3).name, "| find 99:", findById(users, 99));
  console.log("active     :", activeUsers(users).map((u) => u.name));
  console.log("by age desc:", sortBy(users, "age", "desc").map((u) => `${u.name}:${u.age}`));
  console.log("by name    :", sortBy(users, "name").map((u) => u.name));
  console.log("grouped    :", Object.fromEntries(
    Object.entries(groupBy(users, (u) => u.role)).map(([k, v]) => [k, v.map((u) => u.name)])
  ));
  console.log("rows       :", toRows(users));
  console.log("avg age    :", averageAge(users).toFixed(1));
}
