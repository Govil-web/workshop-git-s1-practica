// Módulo de autenticación
// Workshop Git S2 — Sesión: Ramas que no duelen

const CONFIG = {
  timeout: 3000,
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

module.exports = { validateUser, CONFIG };
