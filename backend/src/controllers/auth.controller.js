const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');

// @desc  Register new user
// @route POST /api/v1/auth/register
exports.register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (await User.findOne({ email })) {
    throw new ApiError(409, 'Email is already registered');
  }

  // role is NEVER taken from the request body
  const user = await User.create({ name, email, password });

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: {
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    },
  });
});

// @desc  Login user
// @route POST /api/v1/auth/login
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.isActive) {
    throw new ApiError(401, 'Your account has been deactivated');
  }

  res.json({
    success: true,
    message: 'Logged in successfully',
    data: {
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    },
  });
});

// @desc  Get current logged-in user
// @route GET /api/v1/auth/me
exports.getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});

// @desc  Change password
// @route PUT /api/v1/auth/change-password
exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');

  if (!(await user.matchPassword(currentPassword))) {
    throw new ApiError(401, 'Current password is incorrect');
  }

  user.password = newPassword;
  await user.save();

  res.json({ success: true, message: 'Password updated successfully' });
});

// @desc  Update profile
// @route PUT /api/v1/auth/profile
exports.updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'avatar'];
  const updates = {};
  allowedFields.forEach((k) => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  res.json({ success: true, message: 'Profile updated', data: user });
});
