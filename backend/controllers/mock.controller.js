const MockTestModel = require('../models/MockTest.model');

function submitMock(req, res) {
  const mock = MockTestModel.create({ userId: req.user.id, ...req.body });
  return res.json(mock);
}

function listMocks(req, res) {
  return res.json(MockTestModel.listByUser(req.user.id));
}

module.exports = { submitMock, listMocks };
