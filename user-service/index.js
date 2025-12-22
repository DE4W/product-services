const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Sample data
let user = [
    { id: 1, name: 'Joe', email: 'joe@gmail.com'},
    { id: 2, name: 'Jae', email: 'jae@gmail.com'},
];

// Routes
//pp.get("health", (req, res) => {
//    res.status(200).send("OK");
//});

// Check status route
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// Get all users
app.get('/users', (req, res) => res.json(user));

// Get user by ID
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const foundUser = user.find(u => u.id === userId);
    if (foundUser) {
        res.json(foundUser);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

//Create new user
app.post('/users', (req, res) => {
    const newUser = req.body;
    user.push(newUser);
    res.status(201).json(newUser);
});

//Update user by ID
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const userIndex = user.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        user[userIndex] = { ...user[userIndex], ...req.body };
        res.json(user[userIndex]);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Delete user by ID
app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const userIndex = user.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        user.splice(userIndex, 1);
        res.status(204).send();
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});