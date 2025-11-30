// middleware/logger.js
// Middleware to log method, URL, status code of each request

function logger(req, res, next) {
  const startTime = Date.now();

  // 'finish' event is fired when the response has been sent
  res.on("finish", () => {
    const duration = Date.now() - startTime;
    console.log(
      `${req.method} ${req.originalUrl} -> Status: ${res.statusCode} (${duration}ms)`
    );
  });

  next(); // move to next middleware/route handler
}

module.exports = logger;
