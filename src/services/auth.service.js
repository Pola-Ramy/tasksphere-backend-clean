const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

class AuthService {
  async register(data) {
    const { name, email, password, role } = data;

    // check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new Error('Email already registered');

    const user = await User.create({ name, email, password, role });
    return user;
  }

  async login(data) {
    const { email, password } = data;
    const user = await User.findOne({ email });
    if (!user) throw new Error('Invalid email or password');

    const isMatch = await user.matchPassword(password);
    if (!isMatch) throw new Error('Invalid email or password');

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    return { user, token };
  }
}

module.exports = new AuthService();
