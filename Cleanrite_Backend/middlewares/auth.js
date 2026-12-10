import jwt from 'jsonwebtoken';

 const verifyToken = (req, res, next) => {
  const token = req.cookies?.access_token; // Get token from cookies

  if (!token) {
    return res.status(401).json({ success: false, message: 'Unauthorized! No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token
    req.user = decoded; // Attach user info to request
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: 'Invalid or expired token' });
  }
};


export default verifyToken