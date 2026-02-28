const { randomUUID } = require('crypto');

const db = {
  users: [],
  progress: [],
  questions: [],
  mockTests: [],
  aiHistory: [],
};

const connectDB = async () => db;

const createId = () => randomUUID();

module.exports = { db, connectDB, createId };
