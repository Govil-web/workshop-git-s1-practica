const levels = ["info", "warn", "error"];
function log(level, message) {
  if (!levels.includes(level)) throw new Error("Invalid level");
  console.log(`[${level.toUpperCase()}] ${new Date().toISOString()} - ${message}`);
}
module.exports = { log };
