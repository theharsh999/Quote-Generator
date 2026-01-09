const jwt = require('jsonwebtoken');
const secret = 'secret';

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, secret);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

const writerOnly = (req, res, next) => {
  // This would need user role check from DB
  next();
};

module.exports = { authMiddleware, writerOnly };
