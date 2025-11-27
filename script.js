// Constants
const EXCHANGE_RATE = 41.5; // 1 USD = 41.5 UAH (Mock rate)
const API_URL = 'http://localhost:3000/api/transactions';

// Translations
const translations = {
    en: {
        appTitle: "Antigravity Finance",
        appSubtitle: "Your personal wealth tracker",
        totalBalance: "Total Balance (USD)",
        totalIncome: "Total Income",
        totalExpenses: "Total Expenses",
        addTransaction: "Add Transaction",
        description: "Description",
        amount: "Amount",
        currency: "Currency",
        type: "Type",
        category: "Category",
        expense: "Expense",
        income: "Income",
        catFood: "Food",
        catTransport: "Transport",
        catHousing: "Housing",
        catEntertainment: "Entertainment",
        catSalary: "Salary",
        catOther: "Other",
        btnAdd: "Add Transaction",
        expensesByCategory: "Expenses by Category",
        recentTransactions: "Recent Transactions",
        clearAll: "Clear All",
        chartLabel: "Expenses (USD)",
        noTransactions: "No transactions yet.",
        confirmClear: "Are you sure you want to clear all transactions?",
        confirmClear: "Are you sure you want to clear all transactions?",
        alertValid: "Please enter a valid description and amount",
        btnUpdate: "Update Transaction",
        btnCancel: "Cancel",
        date: "Date",
        allMonths: "All Months",
        allYears: "All Years"
    },
    ua: {
        appTitle: "Antigravity Фінанси",
        appSubtitle: "Ваш особистий трекер багатства",
        totalBalance: "Загальний баланс (USD)",
        totalIncome: "Загальний дохід",
        totalExpenses: "Загальні витрати",
        addTransaction: "Додати транзакцію",
        description: "Опис",
        amount: "Сума",
        currency: "Валюта",
        type: "Тип",
        category: "Категорія",
        expense: "Витрати",
        income: "Дохід",
        catFood: "Їжа",
        catTransport: "Транспорт",
        catHousing: "Житло",
        catEntertainment: "Розваги",
        catSalary: "Зарплата",
        catOther: "Інше",
        btnAdd: "Додати транзакцію",
        expensesByCategory: "Витрати за категоріями",
        recentTransactions: "Останні транзакції",
        clearAll: "Очистити все",
        chartLabel: "Витрати (USD)",
        noTransactions: "Транзакцій ще немає.",
        confirmClear: "Ви впевнені, що хочете видалити всі транзакції?",
        confirmClear: "Ви впевнені, що хочете видалити всі транзакції?",
        alertValid: "Будь ласка, введіть коректний опис та суму",
        btnUpdate: "Оновити транзакцію",
        btnCancel: "Скасувати",
        date: "Дата",
        allMonths: "Всі місяці",
        allYears: "Всі роки"
    },
    de: {
        appTitle: "Antigravity Finanzen",
        appSubtitle: "Ihr persönlicher Vermögens-Tracker",
        totalBalance: "Gesamtsaldo (USD)",
        totalIncome: "Gesamteinnahmen",
        totalExpenses: "Gesamtausgaben",
        addTransaction: "Transaktion hinzufügen",
        description: "Beschreibung",
        amount: "Betrag",
        currency: "Währung",
        type: "Typ",
        category: "Kategorie",
        expense: "Ausgabe",
        income: "Einnahme",
        catFood: "Essen",
        catTransport: "Transport",
        catHousing: "Wohnen",
        catEntertainment: "Unterhaltung",
        catSalary: "Gehalt",
        catOther: "Andere",
        confirmClear: "Sind Sie sicher, dass Sie alle Transaktionen löschen möchten?",
        alertValid: "Bitte geben Sie eine gültige Beschreibung und einen Betrag ein",
        btnUpdate: "Transaktion aktualisieren",
        btnCancel: "Abbrechen",
        date: "Datum",
        allMonths: "Alle Monate",
        allYears: "Alle Jahre"
    }
};

// State
let transactions = [];
let chartInstance = null;
let currentLang = localStorage.getItem('language') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
// Custom categories now loaded from server
let customCategories = [];
let filterMonth = 'all';
let filterYear = 'all';

// DOM Elements
const balanceEl = document.getElementById('total-balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expense');
const listEl = document.getElementById('transaction-list');
const form = document.getElementById('transaction-form');
const dateInput = document.getElementById('date');
const clearBtn = document.getElementById('clear-btn');
const filterMonthSelect = document.getElementById('filter-month');
const filterYearSelect = document.getElementById('filter-year');
const ctx = document.getElementById('expenseChart').getContext('2d');
const langSelector = document.getElementById('language-selector');
const themeSelector = document.getElementById('theme-selector');
const categorySelect = document.getElementById('category');
const addCategoryBtn = document.getElementById('add-category-btn');
const submitBtn = document.getElementById('submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const transactionIdInput = document.getElementById('transaction-id');
const toastContainer = document.getElementById('toast-container');
const confirmModal = document.getElementById('confirm-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalConfirmBtn = document.getElementById('modal-confirm');
const modalCancelBtn = document.getElementById('modal-cancel');
const inputModal = document.getElementById('input-modal');
const inputModalTitle = document.getElementById('input-modal-title');
const inputModalMessage = document.getElementById('input-modal-message');
const inputModalValue = document.getElementById('input-modal-value');
const inputModalConfirmBtn = document.getElementById('input-modal-confirm');
const inputModalCancelBtn = document.getElementById('input-modal-cancel');

// Toast Function
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.classList.add('toast', type);

    // Icon based on type
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';

    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;

    toastContainer.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('hiding');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3000);
}

// Custom Confirm Function
function showConfirm(message, onConfirm) {
    modalMessage.innerText = message;
    confirmModal.classList.add('active');

    const handleConfirm = () => {
        onConfirm();
        closeModal();
    };

    const handleCancel = () => {
        closeModal();
    };

    const closeModal = () => {
        confirmModal.classList.remove('active');
        modalConfirmBtn.removeEventListener('click', handleConfirm);
        modalCancelBtn.removeEventListener('click', handleCancel);
    };

    modalConfirmBtn.addEventListener('click', handleConfirm, { once: true });
    modalCancelBtn.addEventListener('click', handleCancel, { once: true });
}

// Show Input Modal
function showInputModal(title, message, onConfirm) {
    inputModalTitle.innerText = title;
    inputModalMessage.innerText = message;
    inputModalValue.value = '';
    inputModal.classList.add('active');
    inputModalValue.focus();

    const handleConfirm = () => {
        const value = inputModalValue.value;
        if (value.trim()) {
            onConfirm(value);
            closeModal();
        } else {
            inputModalValue.focus();
        }
    };

    const handleCancel = () => {
        closeModal();
    };

    const closeModal = () => {
        inputModal.classList.remove('active');
        inputModalConfirmBtn.removeEventListener('click', handleConfirm);
        inputModalCancelBtn.removeEventListener('click', handleCancel);
        inputModalValue.onkeydown = null;
    };

    inputModalConfirmBtn.addEventListener('click', handleConfirm, { once: true });
    inputModalCancelBtn.addEventListener('click', handleCancel, { once: true });

    inputModalValue.onkeydown = (e) => {
        if (e.key === 'Enter') {
            handleConfirm();
        }
    };
}

// Theme Function
function updateTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    if (themeSelector) themeSelector.value = theme;

    // Remove all theme classes
    document.body.classList.remove('theme-tokyo', 'theme-light', 'theme-solarized');

    // Add selected theme class (if not default 'dark')
    if (theme !== 'dark') {
        document.body.classList.add(`theme-${theme}`);
    }
}

// Localization Function
function updateLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    langSelector.value = lang;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            if (element.tagName === 'INPUT' && element.getAttribute('placeholder')) {
                // Handle placeholders if we had any dynamic ones, currently static
            } else {
                element.innerText = translations[lang][key];
            }
        }
    });

    // Re-render components that use text
    renderList();
    renderChart();
    loadCategories(); // Re-render categories to ensure translations are applied to default ones
}

// Load Categories
// Load Categories
async function loadCategories() {
    try {
        const res = await fetch('http://localhost:3000/api/categories');
        if (res.ok) {
            customCategories = await res.json();
        }
    } catch (err) {
        console.error('Error fetching categories:', err);
    }

    const currentVal = categorySelect.value;

    // Remove non-i18n options
    Array.from(categorySelect.options).forEach(opt => {
        if (!opt.hasAttribute('data-i18n')) {
            opt.remove();
        }
    });

    // Add custom categories
    customCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.innerText = cat;
        categorySelect.appendChild(option);
    });

    // Restore selection
    if (Array.from(categorySelect.options).some(opt => opt.value === currentVal)) {
        categorySelect.value = currentVal;
    }
}

// Add Custom Category
// Add Custom Category
async function addCategory() {
    showInputModal("New Category", "Enter category name:", async (name) => {
        if (name && name.trim() !== "") {
            const cleanName = name.trim();
            const defaults = ['Food', 'Transport', 'Housing', 'Entertainment', 'Salary', 'Other'];

            if (defaults.includes(cleanName) || customCategories.includes(cleanName)) {
                showToast("Category already exists!", 'error');
                return;
            }

            try {
                const res = await fetch('http://localhost:3000/api/categories', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ category: cleanName })
                });

                if (res.ok) {
                    await loadCategories();
                    categorySelect.value = cleanName;
                    showToast("Category added!", 'success');
                } else {
                    showToast('Failed to save category', 'error');
                }
            } catch (err) {
                console.error('Error saving category:', err);
                showToast('Error saving category', 'error');
            }
        }
    });
}

// Format Currency
function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

// Generate ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Fetch Transactions
async function fetchTransactions() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        transactions = data;
        init();
    } catch (err) {
        console.error('Error fetching transactions:', err);
        // showToast('Failed to connect to the server. Is it running?', 'error'); // Suppress initial alert to avoid annoyance
    }
}

// Handle Form Submit (Add or Update)
async function handleFormSubmit(e) {
    e.preventDefault();

    const id = transactionIdInput.value;
    const description = document.getElementById('description').value;
    const amountInput = parseFloat(document.getElementById('amount').value);
    const dateValue = document.getElementById('date').value;
    const currency = document.getElementById('currency').value;
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;

    if (description.trim() === '' || isNaN(amountInput) || amountInput <= 0 || !dateValue) {
        showToast(translations[currentLang].alertValid, 'error');
        return;
    }

    let amountUSD = amountInput;
    if (currency === 'UAH') {
        amountUSD = amountInput / EXCHANGE_RATE;
    }

    const transaction = {
        description,
        amountUSD,
        originalAmount: amountInput,
        currency,
        type,
        category,
        date: dateValue
    };

    if (id) {
        // Update existing
        try {
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(transaction)
            });

            if (res.ok) {
                const updated = await res.json();
                const index = transactions.findIndex(t => t.id === parseInt(id));
                if (index !== -1) {
                    transactions[index] = updated;
                    init();
                    cancelEdit();
                    showToast("Transaction updated!", 'success');
                }
            } else {
                showToast('Server returned error: ' + res.status, 'error');
            }
        } catch (err) {
            console.error('Error updating transaction:', err);
        }
    } else {
        // Add new
        transaction.id = generateID();
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(transaction)
            });

            if (res.ok) {
                transactions.push(transaction);
                init();
                form.reset();
                showToast("Transaction added!", 'success');
            } else {
                showToast('Server returned error: ' + res.status, 'error');
            }
        } catch (err) {
            console.error('Error adding transaction:', err);
            showToast('Error adding transaction: ' + err.message, 'error');
        }
    }
}

// Edit Transaction
function editTransaction(id) {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) return;

    transactionIdInput.value = transaction.id;
    document.getElementById('description').value = transaction.description;
    document.getElementById('amount').value = transaction.originalAmount;
    document.getElementById('date').value = transaction.date; // Assumes YYYY-MM-DD
    document.getElementById('currency').value = transaction.currency;
    document.getElementById('type').value = transaction.type;
    document.getElementById('category').value = transaction.category;

    submitBtn.innerText = translations[currentLang].btnUpdate;
    cancelEditBtn.style.display = 'inline-block';

    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
    document.querySelector('.form-section').classList.add('edit-mode');
}

// Cancel Edit
function cancelEdit() {
    transactionIdInput.value = '';
    form.reset();
    submitBtn.innerText = translations[currentLang].btnAdd;
    cancelEditBtn.style.display = 'none';
    document.querySelector('.form-section').classList.remove('edit-mode');
}

// Remove Transaction
async function removeTransaction(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (res.ok) {
            transactions = transactions.filter(transaction => transaction.id !== id);
            init();
        }
    } catch (err) {
        console.error('Error deleting transaction:', err);
    }
}

// Clear All
async function clearAll() {
    showConfirm(translations[currentLang].confirmClear, async () => {
        try {
            const res = await fetch(API_URL, {
                method: 'DELETE'
            });

            if (res.ok) {
                transactions = [];
                init();
                showToast("All transactions cleared!", 'success');
            }
        } catch (err) {
            console.error('Error clearing transactions:', err);
            showToast("Error clearing transactions", 'error');
        }
    });
}

// Get Filtered Transactions
function getFilteredTransactions() {
    return transactions.filter(t => {
        const tDate = new Date(t.date);
        // Handle legacy dates or invalid dates gracefully
        if (isNaN(tDate.getTime())) return true;

        const monthMatch = filterMonth === 'all' || tDate.getMonth() === parseInt(filterMonth);
        const yearMatch = filterYear === 'all' || tDate.getFullYear() === parseInt(filterYear);
        return monthMatch && yearMatch;
    });
}

// Update DOM
function updateValues() {
    const filtered = getFilteredTransactions();
    const amounts = filtered.map(t => t.type === 'income' ? t.amountUSD : -t.amountUSD);

    const total = amounts.reduce((acc, item) => acc + item, 0);

    const income = filtered
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amountUSD, 0);

    const expense = filtered
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amountUSD, 0);

    balanceEl.innerText = formatCurrency(total);
    incomeEl.innerText = '+' + formatCurrency(income);
    expenseEl.innerText = '-' + formatCurrency(expense);
}

// Render List
function renderList() {
    listEl.innerHTML = '';

    if (transactions.length === 0) {
        listEl.innerHTML = `<li style="text-align:center; color: var(--text-secondary); padding: 1rem;">${translations[currentLang].noTransactions}</li>`;
        return;
    }

    const filtered = getFilteredTransactions();

    if (filtered.length === 0) {
        listEl.innerHTML = `<li style="text-align:center; color: var(--text-secondary); padding: 1rem;">${translations[currentLang].noTransactions}</li>`;
        return;
    }

    const recentTransactions = [...filtered].reverse();

    recentTransactions.forEach(transaction => {
        const sign = transaction.type === 'income' ? '+' : '-';
        const colorClass = transaction.type === 'income' ? 'positive' : 'negative';

        const originalString = transaction.currency === 'UAH'
            ? `(₴${transaction.originalAmount.toFixed(2)})`
            : '';

        // Translate category if possible, else fallback to stored value
        // Note: Stored categories are English keys (e.g. "Food"). We can map them.
        const catKey = 'cat' + transaction.category;
        const displayCategory = translations[currentLang][catKey] || transaction.category;

        const item = document.createElement('li');
        item.classList.add('transaction-item');

        item.innerHTML = `
            <div class="t-info">
                <span class="t-desc">${transaction.description}</span>
                <span class="t-meta">${displayCategory} • ${transaction.date}</span>
            </div>
            <div style="display:flex; align-items:center;">
                <div class="t-amount ${colorClass}">
                    ${sign}${formatCurrency(transaction.amountUSD)}
                    <div style="font-size: 0.7rem; color: var(--text-secondary); text-align: right;">${originalString}</div>
                </div>
                <button class="edit-btn" onclick="editTransaction(${transaction.id})">✎</button>
                <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
            </div>
        `;

        listEl.appendChild(item);
    });
}

// Render Chart
function renderChart() {
    const categories = {};
    const filtered = getFilteredTransactions();

    filtered.forEach(t => {
        if (t.type === 'expense') {
            // Use translated category name for aggregation? 
            // Better to aggregate by key, then translate label.
            // But for simplicity, let's aggregate by stored key.
            if (categories[t.category]) {
                categories[t.category] += t.amountUSD;
            } else {
                categories[t.category] = t.amountUSD;
            }
        }
    });

    const labels = Object.keys(categories).map(cat => {
        const catKey = 'cat' + cat;
        return translations[currentLang][catKey] || cat;
    });
    const data = Object.values(categories);

    if (chartInstance) {
        chartInstance.destroy();
    }

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                label: translations[currentLang].chartLabel,
                data: data,
                backgroundColor: [
                    '#38bdf8', '#a855f7', '#f472b6', '#4ade80', '#fbbf24', '#94a3b8'
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            cutout: '70%'
        }
    });
}

// Populate Year Filter
function populateYearFilter() {
    const years = new Set();
    transactions.forEach(t => {
        const d = new Date(t.date);
        if (!isNaN(d.getTime())) {
            years.add(d.getFullYear());
        }
    });

    // Always add current year
    years.add(new Date().getFullYear());

    const sortedYears = Array.from(years).sort((a, b) => b - a);

    // Save current selection
    const currentVal = filterYearSelect.value;

    // Clear existing options except "All Years"
    while (filterYearSelect.options.length > 1) {
        filterYearSelect.remove(1);
    }

    sortedYears.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.innerText = year;
        filterYearSelect.appendChild(option);
    });

    // Restore selection if possible
    if (Array.from(filterYearSelect.options).some(opt => opt.value === currentVal)) {
        filterYearSelect.value = currentVal;
    }
}

// Init
function init() {
    updateLanguage(currentLang);
    updateTheme(currentTheme);

    // Set default date to today
    if (dateInput) {
        dateInput.valueAsDate = new Date();
    }

    populateYearFilter();
    loadCategories();
    updateValues();
}

// Event Listeners
form.addEventListener('submit', handleFormSubmit);
cancelEditBtn.addEventListener('click', cancelEdit);
clearBtn.addEventListener('click', clearAll);
langSelector.addEventListener('change', (e) => updateLanguage(e.target.value));
if (themeSelector) {
    themeSelector.addEventListener('change', (e) => updateTheme(e.target.value));
}
if (addCategoryBtn) {
    addCategoryBtn.addEventListener('click', addCategory);
}

filterMonthSelect.addEventListener('change', (e) => {
    filterMonth = e.target.value;
    updateValues();
    renderList();
    renderChart();
});

filterYearSelect.addEventListener('change', (e) => {
    filterYear = e.target.value;
    updateValues();
    renderList();
    renderChart();
});

// Start
fetchTransactions();
