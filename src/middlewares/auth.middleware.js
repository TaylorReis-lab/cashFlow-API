// ============================================================
//  FINEXA API — Middleware de Autenticação
// ============================================================

const authService = require('../services/auth.service');

exports.requireAuth = (req, res, next) => {
  const header = req.headers.authorization;
  
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({
      ok: false,
      error: { message: 'Token não fornecido. Faça login em POST /api/auth/login' }
    });
  }

  const token = header.split(' ')[1];
  const decoded = authService.verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      ok: false,
      error: { message: 'Token inválido ou expirado. Faça login novamente.' }
    });
  }

  req.user = decoded;
  next();
};
