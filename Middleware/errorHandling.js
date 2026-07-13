module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const status = err.status || "error";
  const message = err.message || "Internal Server Error";
    console.log('env',process.env.NODE_ENV);
    
    if (process.env.NODE_ENV === "development") {
      console.log("THis is error");
      
    return res.status(statusCode).json({
      status,
      message,
      statusCode,
      isOperational: err.isOperational || false,
      stack: err.stack,
    });
  }

  if (err.isOperational) {
    return res.status(statusCode).json({ status, message });
  }

  console.error("CRITICAL SYSTEM BUG :", err);

  return res.status(500).json({
    result: "false",
    message: "Internal server error",
  });
};
