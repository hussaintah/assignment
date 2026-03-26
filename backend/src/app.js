const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/v1/authRoutes');
const taskRoutes = require('./routes/v1/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');
const { swaggerUi, specs } = require('./swagger');

const app = express();

app.use(cors());
app.use(express.json());

// API docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;