// ============================================================
//  FINEXA API — Service de Lançamentos Financeiros (MongoDB)
// ============================================================

const Entry = require('../models/entry.model');

exports.list = async (userId, filters) => {
  const query = { userId };

  if (filters.type && filters.type !== 'all') {
    query.type = filters.type;
  }
  if (filters.cardBrand && filters.cardBrand !== 'all') {
    query.cardBrand = filters.cardBrand;
  }
  if (filters.q) {
    query.description = { $regex: filters.q, $options: 'i' };
  }
  if (filters.from || filters.to) {
    query.createdAt = {};
    if (filters.from) query.createdAt.$gte = new Date(filters.from);
    if (filters.to) query.createdAt.$lte = new Date(filters.to);
  }

  // Estatísticas via Mongoose aggregation para ser performático
  const allEntries = await Entry.find({ userId });
  const income = allEntries.filter(e => e.type === 'entrada').reduce((s, e) => s + e.amount, 0);
  const expenses = allEntries.filter(e => e.type === 'gasto').reduce((s, e) => s + e.amount, 0);

  // Contagem e paginação
  const total = await Entry.countDocuments(query);
  const limit = Math.min(filters.limit || 100, 500);
  const offset = filters.offset || 0;

  const paginated = await Entry.find(query)
    .sort({ createdAt: -1 })
    .skip(offset)
    .limit(limit);

  return {
    total,
    income: Math.round(income * 100) / 100,
    expenses: Math.round(expenses * 100) / 100,
    balance: Math.round((income - expenses) * 100) / 100,
    data: paginated.map(e => e.toJSON()),
  };
};

exports.getById = async (id, userId) => {
  const entry = await Entry.findOne({ _id: id, userId });
  return entry ? entry.toJSON() : null;
};

exports.create = async (userId, data) => {
  const newEntry = new Entry({
    userId,
    type: data.type,
    amount: Math.round(data.amount * 100) / 100,
    description: data.description,
    ...(data.cardBrand ? { cardBrand: data.cardBrand } : {}),
    ...(data.category ? { category: data.category } : {}),
  });

  await newEntry.save();
  return newEntry.toJSON();
};

exports.update = async (id, userId, updates) => {
  const entry = await Entry.findOne({ _id: id, userId });
  if (!entry) return null;

  if (updates.type) entry.type = updates.type;
  if (updates.amount !== undefined) entry.amount = Math.round(Number(updates.amount) * 100) / 100;
  if (updates.description) entry.description = updates.description.trim();
  if (updates.cardBrand !== undefined) entry.cardBrand = updates.cardBrand || undefined;
  if (updates.category !== undefined) entry.category = updates.category || undefined;
  entry.updatedAt = new Date();

  await entry.save();
  return entry.toJSON();
};

exports.deleteById = async (id, userId) => {
  const result = await Entry.findOneAndDelete({ _id: id, userId });
  return !!result;
};

exports.deleteAll = async (userId) => {
  const result = await Entry.deleteMany({ userId });
  return result.deletedCount;
};

exports.seed = async (userId) => {
  const now = Date.now();
  const demo = [
    {
      userId, createdAt: new Date(now - 86400000 * 5),
      type: 'entrada', amount: 5200.00, description: 'Salário Mensal',
    },
    {
      userId, createdAt: new Date(now - 86400000 * 4),
      type: 'gasto', amount: 350.00, description: 'Supermercado', cardBrand: 'Mastercard',
    },
    {
      userId, createdAt: new Date(now - 86400000 * 3),
      type: 'gasto', amount: 89.90, description: 'Gasolina', cardBrand: 'Visa',
    },
    {
      userId, createdAt: new Date(now - 86400000 * 2),
      type: 'entrada', amount: 800.00, description: 'Freelance Design',
    },
    {
      userId, createdAt: new Date(now - 86400000),
      type: 'gasto', amount: 55.00, description: 'Uber / 99', cardBrand: 'Elo',
    },
    {
      userId, createdAt: new Date(now - 3600000 * 6),
      type: 'gasto', amount: 29.90, description: 'Netflix', cardBrand: 'Visa',
    },
    {
      userId, createdAt: new Date(now - 3600000 * 2),
      type: 'gasto', amount: 42.50, description: 'Almoço Restaurante', cardBrand: 'Mastercard',
    },
    {
      userId, createdAt: new Date(now - 1800000),
      type: 'entrada', amount: 150.00, description: 'Pix Recebido',
    },
  ];

  await Entry.insertMany(demo);
  return demo.length;
};
