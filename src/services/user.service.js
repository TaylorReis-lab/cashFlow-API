// ============================================================
//  FINEXA API — Service de Usuário (MongoDB)
// ============================================================

const User = require('../models/user.model');

exports.getProfile = async (userId) => {
  const user = await User.findById(userId);
  
  if (!user) return null;

  return user.toJSON();
};
