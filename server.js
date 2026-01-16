require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');

const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

const port = process.env.PORT || 8080;


app.use(express.json());
connectDB();

app.get('/', (req, res) => {
    res.json({ message: 'Task Management API', version: '1.0' });
});

app.use('/tasks', taskRoutes);
app.use('/users', userRoutes);


app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;