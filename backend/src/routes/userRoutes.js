const express = require('express');
const catchAsync = require('../utils/catchAsync');
const validate = require('../middlewares/validate');
const { requireAuth, requireRole } = require('../middlewares/auth');
const userController = require('../controllers/userController');
const { listUsersSchema } = require('../validators/userValidators');

const router = express.Router();

router.get('/', requireAuth, requireRole('admin'), validate(listUsersSchema), catchAsync(userController.listUsers));

module.exports = router;
