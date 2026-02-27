const userModel = require('../models/userModel');

async function listUsers(req, res) {
  const users = await userModel.listUsers();
  res.status(200).json({
    success: true,
    data: users
  });
}

module.exports = {
  listUsers
};
