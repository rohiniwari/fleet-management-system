
const rateLimit = {};
module.exports = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();
  rateLimit[ip] = rateLimit[ip] || [];
  rateLimit[ip] = rateLimit[ip].filter(t => now - t < 60000);

  if (rateLimit[ip].length >= 3) {
    return res.status(429).json({ message: "Too many requests" });
  }
  rateLimit[ip].push(now);
  next();
};
