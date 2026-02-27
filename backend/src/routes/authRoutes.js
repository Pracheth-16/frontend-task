const express = require('express');
const catchAsync = require('../utils/catchAsync');
const validate = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validators/authValidators');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/register', validate(registerSchema), catchAsync(authController.register));
router.post('/login', validate(loginSchema), catchAsync(authController.login));

module.exports = router;
