const buckets = new Map();

function rateLimitMiddleware(limit = 60, windowMs = 60000) {
  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const bucket = buckets.get(key) || { count: 0, resetAt: now + windowMs };

    if (now > bucket.resetAt) {
      bucket.count = 0;
      bucket.resetAt = now + windowMs;
    }

    bucket.count += 1;
    buckets.set(key, bucket);

    if (bucket.count > limit) {
      return res.status(429).json({ message: 'Rate limit exceeded' });
    }
    return next();
  };
}

module.exports = rateLimitMiddleware;
