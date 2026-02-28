const { db, createId } = require('../config/db');

class MockTestModel {
  static create(test) {
    const record = { id: createId(), createdAt: new Date().toISOString(), ...test };
    db.mockTests.push(record);
    return record;
  }

  static listByUser(userId) {
    return db.mockTests.filter((m) => m.userId === userId);
  }
}

module.exports = MockTestModel;
