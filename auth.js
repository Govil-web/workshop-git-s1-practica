// Módulo de autenticación
// Workshop Git S2 — Sesión: Ramas que no duelen

const CONFIG = {
  timeout: 11000,
  maxRetries: 3,
  endpoint: '/api/auth'
};

function validateUser(email, password) {
  if (!email || !password) {
    return { success: false, error: 'Campos requeridos' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Email inválido' };
  }
  return { success: true, user: { email } };
}

function login(email, password) {
  const validation = validateUser(email, password);
  if (!validation.success) return validation;
  try {
    return { success: true, token: 'jwt-placeholder', timeout: CONFIG.timeout };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

module.exports = { validateUser, login, CONFIG };
