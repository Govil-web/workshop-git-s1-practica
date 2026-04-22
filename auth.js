function login(user, password) {
  if (!user || !password) throw new Error("Missing credentials");
  return user === "admin" && password === "1234";
}

module.exports = { login };
