const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userSchema');

const signup = async (req, res) => {
	try {
		const { name, location, email, password } = req.body;

		if (!name || !email || !password) {
			return res.status(400).json({ message: 'Name, email and password are required' });
		}

		const existing = await User.findOne({ email });
		if (existing) return res.status(409).json({ message: 'User with this email already exists' });

		const salt = await bcrypt.genSalt(10);
		const hashed = await bcrypt.hash(password, salt);

		const user = new User({ name, location, email, password: hashed });
		await user.save();

		// create token
		const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, { httpOnly: true, 
      secure: false,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000 
    });

		const safeUser = { id: user._id, name: user.name, email: user.email, location: user.location };

		return res.status(201).json({ message: 'User created', user: safeUser });
	} catch (err) {
		console.error('Signup error', err);
		return res.status(500).json({ message: 'Internal server error' });
	}
}

const login = async (req, res) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

		const user = await User.findOne({ email });
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });

		const match = await bcrypt.compare(password, user.password);
		if (!match) return res.status(401).json({ message: 'Invalid credentials' });

		const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

		const safeUser = { id: user._id, name: user.name, email: user.email, location: user.location };

    res.cookie('token', token, { httpOnly: true, 
      secure: false,
      sameSite: "none",
      maxAge: 24 * 60 * 60 * 1000 
    });

		return res.json({ message: 'Login successful', user: safeUser });
	} catch (err) {
		console.error('Login error', err);
		return res.status(500).json({ message: 'Internal server error' });
	}
}

const fetchUsers = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json({ user });
  } catch (err) {
    console.error('Fetch user error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false,
    sameSite: "none",
  });
  return res.json({ message: 'Logout successful' });
};
module.exports = { signup, login, fetchUsers, logout };

