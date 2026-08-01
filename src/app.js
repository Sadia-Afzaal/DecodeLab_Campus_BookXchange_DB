const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const userRoutes = require('./routes/user.routes');
const bookRoutes = require('./routes/book.routes');
const borrowRequestRoutes = require('./routes/borrowRequest.routes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/borrow-requests', borrowRequestRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
