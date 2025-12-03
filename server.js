const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.')); // Serve static files

// Helper to read DB
const readDB = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { transactions: [], categories: [], budgets: {} };
    }
};

// Helper to write DB
const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// GET all transactions
app.get('/api/transactions', (req, res) => {
    const db = readDB();
    res.json(db.transactions || []);
});

// POST new transaction
app.post('/api/transactions', (req, res) => {
    const db = readDB();
    const newTransaction = req.body;
    if (!db.transactions) db.transactions = [];
    db.transactions.push(newTransaction);
    writeDB(db);
    res.status(201).json(newTransaction);
});

// PUT update transaction
app.put('/api/transactions/:id', (req, res) => {
    const db = readDB();
    const id = parseInt(req.params.id);
    const updatedTransaction = req.body;

    if (db.transactions) {
        const index = db.transactions.findIndex(t => t.id === id);
        if (index !== -1) {
            // Preserve ID just in case
            updatedTransaction.id = id;
            db.transactions[index] = updatedTransaction;
            writeDB(db);
            res.json(updatedTransaction);
        } else {
            res.status(404).json({ message: 'Transaction not found' });
        }
    } else {
        res.status(404).json({ message: 'Transaction not found' });
    }
});

// DELETE transaction
app.delete('/api/transactions/:id', (req, res) => {
    const db = readDB();
    const id = parseInt(req.params.id);
    if (db.transactions) {
        db.transactions = db.transactions.filter(t => t.id !== id);
        writeDB(db);
    }
    res.status(200).json({ message: 'Deleted' });
});

// DELETE all transactions
app.delete('/api/transactions', (req, res) => {
    const db = readDB();
    db.transactions = [];
    writeDB(db);
    res.status(200).json({ message: 'All deleted' });
});

// GET all categories
app.get('/api/categories', (req, res) => {
    const db = readDB();
    res.json(db.categories || []);
});

// POST new category
app.post('/api/categories', (req, res) => {
    const db = readDB();
    const newCategory = req.body.category;
    if (!db.categories) db.categories = [];

    if (!db.categories.includes(newCategory)) {
        db.categories.push(newCategory);
        writeDB(db);
        res.status(201).json({ category: newCategory });
    } else {
        res.status(400).json({ message: 'Category already exists' });
    }
});

// GET all budgets
app.get('/api/budgets', (req, res) => {
    const db = readDB();
    res.json(db.budgets || {});
});

// POST/UPDATE budget
app.post('/api/budgets', (req, res) => {
    const db = readDB();
    const { category, limit } = req.body;

    if (!category || !limit || isNaN(limit)) {
        return res.status(400).json({ message: 'Invalid category or limit' });
    }

    if (!db.budgets) db.budgets = {};
    db.budgets[category] = parseFloat(limit);
    writeDB(db);

    res.status(200).json({ category, limit: db.budgets[category] });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
