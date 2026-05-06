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
  if (!email.includes('@')) {
    return { success: false, error: 'Email inválido' };
  }
  return { success: true, user: { email } };
}

function getDashboardData(userId) {
  return { userId, data: [], loading: false };
}

module.exports = { validateUser, getDashboardData, CONFIG };
