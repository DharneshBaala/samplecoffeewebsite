export function errorHandler(err, _req, res, _next) {
  console.error("[error]", err.message);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation failed",
      details: Object.values(err.errors).map((e) => e.message),
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    error: statusCode >= 500 ? "Internal server error" : err.message,
  });
}
