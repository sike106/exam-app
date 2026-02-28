const { db, createId } = require('../config/db');

class AIHistoryModel {
  static add(entry) {
    const record = { id: createId(), createdAt: new Date().toISOString(), ...entry };
    db.aiHistory.push(record);
    return record;
  }

  static listByUser(userId) {
    return db.aiHistory.filter((h) => h.userId === userId);
  }
}

module.exports = AIHistoryModel;
