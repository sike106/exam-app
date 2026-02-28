const { db, createId } = require('../config/db');

class UserModel {
  static create(user) {
    const record = {
      id: createId(),
      role: 'student',
      createdAt: new Date().toISOString(),
      ...user,
    };
    db.users.push(record);
    return record;
  }

  static findByEmail(email) {
    return db.users.find((u) => u.email === email);
  }

  static findById(id) {
    return db.users.find((u) => u.id === id);
  }
}

module.exports = UserModel;
