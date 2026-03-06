const errorHandler = (err, req, res, next) => {
  const isDev = process.env.NODE_ENV === 'development';

  console.error(`[${new Date().toISOString()}] ${err.message}`, isDev ? err.stack : '');

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    message: statusCode === 500 ? 'Something went wrong' : err.message,
    ...(isDev && { stack: err.stack }),
  });
};

export default errorHandler;