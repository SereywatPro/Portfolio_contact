const rateLimit = require("express-rate-limit");
const requestIp = require("request-ip");

const limiterCache = new Map();

/**
 * @param {string}  featureName   - Unique key for this feature e.g. 'auth:login'
 * @param {number}  maxRequests   - Max requests allowed in the window (default 60)
 * @param {number}  windowMinutes - Window size in minutes (default 1)
 * @param {boolean} checkEmail    - Key by email instead of IP (default false)
 * @param {boolean} skipSuccess   - Don't count successful requests (default false)
 */
const createLimiter = (
  featureName,
  maxRequests = 60,
  windowMinutes = 1,
  checkEmail = false,
  skipSuccess = false,
) => {
  if (limiterCache.has(featureName)) {
    return limiterCache.get(featureName);
  }

  const limiter = rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    max: maxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: skipSuccess,

    keyGenerator: (req) => {
      const email = checkEmail && req.body?.email;
      if (email && typeof email === "string") {
        return `${featureName}:${email.toLowerCase().trim()}`;
      }
      return `${featureName}:${requestIp.getClientIp(req) ?? "unknown"}`;
    },

    handler: (_req, res) => {
      res.status(429).json({
        result: false,
        msg: `Too many requests. Please try again in ${windowMinutes} minute(s).`,
      });
    },
  });

  limiterCache.set(featureName, limiter);
  return limiter;
};

module.exports = createLimiter;
