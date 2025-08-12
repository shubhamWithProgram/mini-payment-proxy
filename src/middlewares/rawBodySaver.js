/**
 * Middleware to save raw request body for webhook signature verification
 * @param {Buffer} buf - Raw request body buffer
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
module.exports = (buf, req, res, next) => {
  try {
    // Validate buffer
    if (!Buffer.isBuffer(buf)) {
      return next(new Error('Invalid request body format'));
    }
    
    // Check body size limit (10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (buf.length > maxSize) {
      return next(new Error('Request body too large'));
    }
    
    // Save raw body as string for webhook verification
    req.rawBody = buf.toString('utf8');
    
    // Also save as buffer for potential binary processing
    req.rawBodyBuffer = buf;
    
    next();
  } catch (error) {
    next(error);
  }
};
