import User from '../models/User.js';

// GET /api/users/me
export async function getMe(req, res) {
  res.json(req.user);
}

// PUT /api/users/me
export async function updateMe(req, res, next) {
  try {
    const { name, phone } = req.body;

    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;

    await user.save();

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  } catch (err) {
    next(err);
  }
}