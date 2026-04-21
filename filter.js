function filterEvens(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return [];
  return arr.filter(n => n % 2 === 0);
}
module.exports = { filterEvens };
