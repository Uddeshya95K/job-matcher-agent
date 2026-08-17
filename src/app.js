const express = require('express');
const apiRoutes = require('./routes/api.routes');
const { errorHandler, AppError } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base API Route
app.use('/api/v1', apiRoutes);

// 404 Route Handler
app.all('/*splat', (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;