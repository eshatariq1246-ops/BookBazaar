export function errorHandler(err, req, res, next) {
  console.error(err.message);

  // Mongoose validation error (required, minlength, enum waghera)
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message: msg });
  }

  // ghalat id
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id' });
  }

  res.status(err.statusCode || 500).json({ message: err.message || 'Server error' });
}