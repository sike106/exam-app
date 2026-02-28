const { db, createId } = require('../config/db');

class QuestionModel {
  static create(question) {
    const record = { id: createId(), ...question };
    db.questions.push(record);
    return record;
  }

  static list(filters = {}) {
    return db.questions.filter((q) => Object.entries(filters).every(([key, value]) => !value || q[key] === value));
  }
}

module.exports = QuestionModel;
