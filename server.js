const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const https = require('https');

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
        return { transactions: [], categories: [], budgets: {}, exchangeRates: null };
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

// Helper to fetch exchange rates from API
const fetchExchangeRatesFromAPI = () => {
    return new Promise((resolve, reject) => {
        const url = 'https://open.er-api.com/v6/latest/USD';

        https.get(url, (resp) => {
            let data = '';

            resp.on('data', (chunk) => {
                data += chunk;
            });

            resp.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.result === 'success') {
                        resolve({
                            base: json.base_code,
                            timestamp: json.time_last_update_unix * 1000, // Convert to milliseconds
                            rates: json.rates
                        });
                    } else {
                        reject(new Error('API returned unsuccessful result'));
                    }
                } catch (err) {
                    reject(err);
                }
            });
        }).on('error', (err) => {
            reject(err);
        });
    });
};

// GET current exchange rates (cached)
app.get('/api/exchange-rates', async (req, res) => {
    const db = readDB();

    // Check if we have cached rates
    if (db.exchangeRates && db.exchangeRates.timestamp) {
        const oneHour = 60 * 60 * 1000; // 1 hour in milliseconds
        const now = Date.now();
        const age = now - db.exchangeRates.timestamp;

        // If cache is less than 1 hour old, return cached rates
        if (age < oneHour) {
            return res.json(db.exchangeRates);
        }
    }

    // Cache is stale or doesn't exist, try to fetch new rates
    try {
        const rates = await fetchExchangeRatesFromAPI();
        db.exchangeRates = rates;
        writeDB(db);
        res.json(rates);
    } catch (err) {
        console.error('Error fetching exchange rates:', err);

        // If we have old cached rates, return them as fallback
        if (db.exchangeRates) {
            res.json(db.exchangeRates);
        } else {
            // No cached rates and API failed, return hardcoded fallback
            const fallbackRates = {
                base: 'USD',
                timestamp: Date.now(),
                rates: {
                    USD: 1,
                    UAH: 41.5,
                    EUR: 0.92,
                    GBP: 0.79,
                    PLN: 4.05
                }
            };
            res.json(fallbackRates);
        }
    }
});

// GET exchange rates with forced refresh
app.get('/api/exchange-rates/refresh', async (req, res) => {
    try {
        const rates = await fetchExchangeRatesFromAPI();
        const db = readDB();
        db.exchangeRates = rates;
        writeDB(db);
        res.json(rates);
    } catch (err) {
        console.error('Error refreshing exchange rates:', err);
        res.status(500).json({ error: 'Failed to refresh exchange rates' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
