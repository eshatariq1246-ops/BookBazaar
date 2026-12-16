import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Yeh check karta hai ke banda login hai ya nahi
export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not logged in' });
    }

    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    req.user = user; // ab har controller mein req.user mil jayega
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
}