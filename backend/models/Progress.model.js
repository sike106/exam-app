const { db, createId } = require('../config/db');

class ProgressModel {
  static upsert(userId, payload) {
    const idx = db.progress.findIndex((p) => p.userId === userId);
    if (idx >= 0) {
      db.progress[idx] = { ...db.progress[idx], ...payload, updatedAt: new Date().toISOString() };
      return db.progress[idx];
    }
    const record = { id: createId(), userId, createdAt: new Date().toISOString(), ...payload };
    db.progress.push(record);
    return record;
  }

  static findByUserId(userId) {
    return db.progress.find((p) => p.userId === userId);
  }
}

module.exports = ProgressModel;
