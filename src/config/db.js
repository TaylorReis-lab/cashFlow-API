// ============================================================
//  FINEXA API — MongoDB Connection Config
// ============================================================

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/finexa';
    await mongoose.connect(uri);
    console.log('📦 MongoDB conectado com sucesso');
    
    // Auto-criar usuário admin padrão
    const User = require('../models/user.model');
    const adminExists = await User.findOne({ username: 'admin' });
    if (!adminExists) {
      const hash = bcrypt.hashSync('admin123', 10);
      await User.create({
        username: 'admin',
        password: hash,
        name: 'Administrador'
      });
      console.log('👤 Usuário padrão criado: admin / admin123');
    }

  } catch (error) {
    console.error('❌ Erro na conexão com o MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
