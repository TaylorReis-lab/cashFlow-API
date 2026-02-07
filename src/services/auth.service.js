// ============================================================
//  FINEXA API — Service de Autenticação
// ============================================================

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const JWT_SECRET = process.env.JWT_SECRET || 'finexa-api-secret-key-2024';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

exports.login = async (username, password) => {
  // Encontrar usuário no MongoDB
  // Precisamos pegar o password que é oculto por padrão no toJSON,
  // mas aqui estamos operando direto no doc do mongoose
  const user = await User.findOne({ username });

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return { success: false, error: 'Usuário ou senha incorretos.' };
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES }
  );

  return {
    success: true,
    token,
    user: user.toJSON()
  };
};

exports.register = async (username, password, name) => {
  const existingUser = await User.findOne({ username });

  if (existingUser) {
    return { success: false, error: 'Usuário já existe.' };
  }

  const hash = bcrypt.hashSync(password, 10);

  const newUser = new User({
    username,
    password: hash,
    name: name || username,
  });

  await newUser.save();

  const token = jwt.sign(
    { id: newUser._id, username: newUser.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES }
  );

  return {
    success: true,
    token,
    user: newUser.toJSON()
  };
};

exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
};
