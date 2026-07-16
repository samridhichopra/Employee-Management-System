const bcrypt = require('bcrypt');
const UserModel = require('../models/userModel');

// @route PUT /api/profile
const updateProfile = async (req, res, next) => {
  try {
    const { name, avatar_url } = req.body;
    await UserModel.updateProfile(req.user.id, { name, avatar_url });
    const updated = await UserModel.findById(req.user.id);
    res.json({ success: true, message: 'Profile updated', data: updated });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/profile/password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await UserModel.findByEmail(req.user.email);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await UserModel.updatePassword(req.user.id, hashed);

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { updateProfile, changePassword };
