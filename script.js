// Constants
const API_URL = 'http://localhost:3000/api/transactions';

// Exchange rates (loaded dynamically from API)
let exchangeRates = {
    base: 'USD',
    timestamp: null,
    rates: {
        USD: 1,
        UAH: 41.5, // Fallback
        EUR: 0.92,
        GBP: 0.79,
        PLN: 4.05
    }
};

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
        allYears: "All Years",
        exportCSV: "Export CSV",
        exportExcel: "Export Excel",
        budgetTitle: "Budget Goals",
        setBudget: "Set Budget",
        budgetOver: "Over Budget",
        budgetLeft: "Left",
        searchPlaceholder: "Search...",
        viewList: "List",
        viewCalendar: "Calendar",
        dataVisualization: "Data Visualization",
        tabExpenses: "Expenses",
        tabIncome: "Income",
        tabTrends: "Trends",
        tabComparison: "Comparison",
        incomeChartLabel: "Income (USD)",
        trendsExpenses: "Expenses",
        trendsIncome: "Income",
        comparisonCurrent: "Current Period",
        comparisonPrevious: "Previous Period",
        exchangeRates: "Exchange Rates",
        lastUpdated: "Last Updated",
        refreshRates: "Refresh Rates",
        currencyEUR: "EUR (€)",
        currencyGBP: "GBP (£)",
        currencyPLN: "PLN (zł)",
        baseCurrency: "Base: USD"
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
        alertValid: "Будь ласка, введіть коректний опис та суму",
        btnUpdate: "Оновити транзакцію",
        btnCancel: "Скасувати",
        date: "Дата",
        allMonths: "Всі місяці",
        allYears: "Всі роки",
        exportCSV: "Експорт CSV",
        exportExcel: "Експорт Excel",
        budgetTitle: "Бюджетні цілі",
        setBudget: "Встановити бюджет",
        budgetOver: "Перевищено",
        budgetLeft: "Залишилось",
        searchPlaceholder: "Пошук...",
        viewList: "Список",
        viewCalendar: "Календар",
        dataVisualization: "Візуалізація даних",
        tabExpenses: "Витрати",
        tabIncome: "Доходи",
        tabTrends: "Тренди",
        tabComparison: "Порівняння",
        incomeChartLabel: "Доходи (USD)",
        trendsExpenses: "Витрати",
        trendsIncome: "Доходи",
        comparisonCurrent: "Поточний період",
        comparisonPrevious: "Попередній період",
        exchangeRates: "Курси валют",
        lastUpdated: "Оновлено",
        refreshRates: "Оновити курси",
        currencyEUR: "EUR (€)",
        currencyGBP: "GBP (£)",
        currencyPLN: "PLN (zł)",
        baseCurrency: "Базова: USD"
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
        allYears: "Alle Jahre",
        exportCSV: "CSV exportieren",
        exportExcel: "Excel exportieren",
        budgetTitle: "Budgetziele",
        setBudget: "Budget festlegen",
        budgetOver: "Über Budget",
        budgetLeft: "Verbleibend",
        searchPlaceholder: "Suchen...",
        viewList: "Liste",
        viewCalendar: "Kalender",
        dataVisualization: "Datenvisualisierung",
        tabExpenses: "Ausgaben",
        tabIncome: "Einnahmen",
        tabTrends: "Trends",
        tabComparison: "Vergleich",
        incomeChartLabel: "Einnahmen (USD)",
        trendsExpenses: "Ausgaben",
        trendsIncome: "Einnahmen",
        comparisonCurrent: "Aktueller Zeitraum",
        comparisonPrevious: "Vorheriger Zeitraum",
        exchangeRates: "Wechselkurse",
        lastUpdated: "Zuletzt aktualisiert",
        refreshRates: "Kurse aktualisieren",
        currencyEUR: "EUR (€)",
        currencyGBP: "GBP (£)",
        currencyPLN: "PLN (zł)",
        baseCurrency: "Basis: USD"
    }
};

// State
let transactions = [];
let expenseChartInstance = null;
let incomeChartInstance = null;
let trendsChartInstance = null;
let comparisonChartInstance = null;
let currentLang = localStorage.getItem('language') || 'en';
let currentTheme = localStorage.getItem('theme') || 'dark';
// Custom categories now loaded from server
let customCategories = [];
let budgets = {};
let filterMonth = 'all';
let filterYear = 'all';
let searchQuery = '';
let currentView = 'list'; // 'list' or 'calendar'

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
const searchInput = document.getElementById('search-input');
const exportCsvBtn = document.getElementById('export-csv-btn');
const exportExcelBtn = document.getElementById('export-excel-btn');
const ctx = document.getElementById('expenseChart').getContext('2d');
const incomeCtx = document.getElementById('incomeChart').getContext('2d');
const trendsCtx = document.getElementById('trendsChart').getContext('2d');
const comparisonCtx = document.getElementById('comparisonChart').getContext('2d');
const chartTabs = document.querySelectorAll('.chart-tab');
const chartCanvases = document.querySelectorAll('.chart-canvas');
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
const inputModalCancelBtn = document.getElementById('input-modal-cancel');
const budgetListEl = document.getElementById('budget-list');
const setBudgetBtn = document.getElementById('set-budget-btn');
const budgetModal = document.getElementById('budget-modal');
const budgetCategorySelect = document.getElementById('budget-category');
const budgetAmountInput = document.getElementById('budget-amount');
const closeBudgetModalBtn = document.getElementById('close-budget-modal');
const saveBudgetBtn = document.getElementById('save-budget-btn');
const viewListBtn = document.getElementById('view-list-btn');
const viewCalendarBtn = document.getElementById('view-calendar-btn');
const calendarView = document.getElementById('calendar-view');
const calendarGrid = document.getElementById('calendar-grid');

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

    if (searchInput) searchInput.placeholder = translations[lang].searchPlaceholder;

    // Re-render components that use text
    renderList();
    renderAllCharts();
    renderBudgets();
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

// Fetch Exchange Rates
async function fetchExchangeRates() {
    try {
        const res = await fetch('http://localhost:3000/api/exchange-rates');
        if (res.ok) {
            exchangeRates = await res.json();
            renderExchangeRates();
        }
    } catch (err) {
        console.error('Error fetching exchange rates:', err);
        // Use fallback rates already in exchangeRates
    }
}

// Refresh Exchange Rates
async function refreshExchangeRates() {
    try {
        const res = await fetch('http://localhost:3000/api/exchange-rates/refresh');
        if (res.ok) {
            exchangeRates = await res.json();
            renderExchangeRates();
            showToast('Exchange rates updated!', 'success');
        } else {
            showToast('Failed to refresh rates', 'error');
        }
    } catch (err) {
        console.error('Error refreshing exchange rates:', err);
        showToast('Error refreshing rates', 'error');
    }
}

// Render Exchange Rates
function renderExchangeRates() {
    const ratesListEl = document.getElementById('rates-list');
    const lastUpdatedEl = document.getElementById('last-updated');

    if (!ratesListEl || !lastUpdatedEl) return;

    ratesListEl.innerHTML = '';

    // Display rates for supported currencies (excluding USD which is base)
    const currenciesToShow = ['UAH', 'EUR', 'GBP', 'PLN'];

    currenciesToShow.forEach(currency => {
        if (exchangeRates.rates[currency]) {
            const rate = exchangeRates.rates[currency];
            const rateItem = document.createElement('div');
            rateItem.className = 'rate-item';

            const currencySymbols = {
                'UAH': '₴',
                'EUR': '€',
                'GBP': '£',
                'PLN': 'zł'
            };

            rateItem.innerHTML = `
                <span class="rate-currency">${currency} (${currencySymbols[currency]})</span>
                <span class="rate-value">${rate.toFixed(4)}</span>
            `;

            ratesListEl.appendChild(rateItem);
        }
    });

    // Update last updated time
    if (exchangeRates.timestamp) {
        const date = new Date(exchangeRates.timestamp);
        lastUpdatedEl.innerText = `${translations[currentLang].lastUpdated}: ${date.toLocaleString()}`;
    }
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
        await fetchBudgets();
        init();
    } catch (err) {
        console.error('Error fetching transactions:', err);
        // showToast('Failed to connect to the server. Is it running?', 'error'); // Suppress initial alert to avoid annoyance
    }
}

// Fetch Budgets
async function fetchBudgets() {
    try {
        const res = await fetch('http://localhost:3000/api/budgets');
        if (res.ok) {
            budgets = await res.json();
        }
    } catch (err) {
        console.error('Error fetching budgets:', err);
    }
}

// Save Budget
async function saveBudget() {
    const category = budgetCategorySelect.value;
    const amount = parseFloat(budgetAmountInput.value);

    if (!category || isNaN(amount) || amount <= 0) {
        showToast("Please enter a valid amount", 'error');
        return;
    }

    try {
        const res = await fetch('http://localhost:3000/api/budgets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, limit: amount })
        });

        if (res.ok) {
            budgets[category] = amount;
            renderBudgets();
            closeBudgetModal();
            showToast("Budget saved!", 'success');
        } else {
            showToast('Failed to save budget', 'error');
        }
    } catch (err) {
        console.error('Error saving budget:', err);
        showToast('Error saving budget', 'error');
    }
}

// Render Budgets
function renderBudgets() {
    if (!budgetListEl) return;
    budgetListEl.innerHTML = '';

    const filtered = getFilteredTransactions();
    const spendingByCategory = {};

    filtered.forEach(t => {
        if (t.type === 'expense') {
            if (spendingByCategory[t.category]) {
                spendingByCategory[t.category] += t.amountUSD;
            } else {
                spendingByCategory[t.category] = t.amountUSD;
            }
        }
    });

    Object.keys(budgets).forEach(category => {
        const limit = budgets[category];
        const spent = spendingByCategory[category] || 0;
        const percent = Math.min((spent / limit) * 100, 100);
        const isOver = spent > limit;

        const catKey = 'cat' + category;
        const displayCategory = translations[currentLang][catKey] || category;

        const item = document.createElement('div');
        item.classList.add('budget-item');

        item.innerHTML = `
            <div class="budget-header">
                <span>${displayCategory}</span>
                <span>${formatCurrency(spent)} / ${formatCurrency(limit)}</span>
            </div>
            <div class="progress-bar-bg">
                <div class="progress-bar-fill ${isOver ? 'over' : ''}" style="width: ${percent}%"></div>
            </div>
            <div class="budget-footer">
                ${isOver
                ? `<span class="danger">${translations[currentLang].budgetOver}: ${formatCurrency(spent - limit)}</span>`
                : `<span>${translations[currentLang].budgetLeft}: ${formatCurrency(limit - spent)}</span>`
            }
            </div>
        `;

        budgetListEl.appendChild(item);
    });
}

// Budget Modal Logic
function openBudgetModal() {
    // Populate categories
    budgetCategorySelect.innerHTML = '';

    // Default categories
    const defaults = ['Food', 'Transport', 'Housing', 'Entertainment', 'Salary', 'Other'];
    defaults.forEach(cat => {
        if (cat === 'Salary') return; // Skip income categories usually
        const option = document.createElement('option');
        option.value = cat;
        const catKey = 'cat' + cat;
        option.innerText = translations[currentLang][catKey] || cat;
        budgetCategorySelect.appendChild(option);
    });

    // Custom categories
    customCategories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.innerText = cat;
        budgetCategorySelect.appendChild(option);
    });

    budgetModal.classList.add('active');
    budgetAmountInput.value = '';
    budgetAmountInput.focus();
}

function closeBudgetModal() {
    budgetModal.classList.remove('active');
}

if (setBudgetBtn) setBudgetBtn.addEventListener('click', openBudgetModal);
if (saveBudgetBtn) saveBudgetBtn.addEventListener('click', saveBudget);
if (closeBudgetModalBtn) closeBudgetModalBtn.addEventListener('click', closeBudgetModal);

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

    // Convert to USD using current exchange rate
    let amountUSD = amountInput;
    let exchangeRate = 1;

    if (currency !== 'USD' && exchangeRates.rates[currency]) {
        exchangeRate = exchangeRates.rates[currency];
        amountUSD = amountInput / exchangeRate;
    }

    const transaction = {
        description,
        amountUSD,
        originalAmount: amountInput,
        currency,
        exchangeRate, // Store the rate used at transaction time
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
        const searchMatch = searchQuery === '' || t.description.toLowerCase().includes(searchQuery.toLowerCase());

        return monthMatch && yearMatch && searchMatch;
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

    renderBudgets(); // Re-render budgets when values update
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

// Render Expense Chart (Pie)
function renderExpenseChart() {
    const categories = {};
    const filtered = getFilteredTransactions();

    filtered.forEach(t => {
        if (t.type === 'expense') {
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

    if (expenseChartInstance) {
        expenseChartInstance.destroy();
    }

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    expenseChartInstance = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                label: translations[currentLang].chartLabel,
                data: data,
                backgroundColor: [
                    '#38bdf8', '#a855f7', '#f472b6', '#4ade80', '#fbbf24', '#94a3b8', '#f87171', '#34d399'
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
                        padding: 15,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Render Income Chart (Pie)
function renderIncomeChart() {
    const categories = {};
    const filtered = getFilteredTransactions();

    filtered.forEach(t => {
        if (t.type === 'income') {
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

    if (incomeChartInstance) {
        incomeChartInstance.destroy();
    }

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    incomeChartInstance = new Chart(incomeCtx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                label: translations[currentLang].incomeChartLabel,
                data: data,
                backgroundColor: [
                    '#4ade80', '#34d399', '#10b981', '#059669', '#38bdf8', '#a855f7', '#f472b6', '#fbbf24'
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
                        padding: 15,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Render Trends Chart (Line)
function renderTrendsChart() {
    const filtered = transactions; // Use all transactions for trends
    const monthlyData = {};

    // Aggregate by month
    filtered.forEach(t => {
        const date = new Date(t.date);
        if (isNaN(date.getTime())) return;

        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = { income: 0, expense: 0 };
        }

        if (t.type === 'income') {
            monthlyData[monthKey].income += t.amountUSD;
        } else {
            monthlyData[monthKey].expense += t.amountUSD;
        }
    });

    // Sort by month
    const sortedMonths = Object.keys(monthlyData).sort();
    const labels = sortedMonths.map(m => {
        const [year, month] = m.split('-');
        const date = new Date(year, parseInt(month) - 1);
        return date.toLocaleDateString(currentLang === 'en' ? 'en-US' : currentLang === 'ua' ? 'uk-UA' : 'de-DE', {
            month: 'short',
            year: '2-digit'
        });
    });

    const incomeData = sortedMonths.map(m => monthlyData[m].income);
    const expenseData = sortedMonths.map(m => monthlyData[m].expense);

    if (trendsChartInstance) {
        trendsChartInstance.destroy();
    }

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    trendsChartInstance = new Chart(trendsCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: translations[currentLang].trendsIncome,
                    data: incomeData,
                    borderColor: '#4ade80',
                    backgroundColor: 'rgba(74, 222, 128, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: translations[currentLang].trendsExpenses,
                    data: expenseData,
                    borderColor: '#f87171',
                    backgroundColor: 'rgba(248, 113, 113, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: $${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '$' + value.toFixed(0);
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Render Comparison Chart (Bar)
function renderComparisonChart() {
    const currentFiltered = getFilteredTransactions();

    // Calculate current period totals
    const currentExpense = currentFiltered
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amountUSD, 0);
    const currentIncome = currentFiltered
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amountUSD, 0);

    // Calculate previous period (same filter logic but shifted)
    let previousFiltered = transactions;

    if (filterMonth !== 'all' && filterYear !== 'all') {
        // Previous month
        const month = parseInt(filterMonth);
        const year = parseInt(filterYear);
        let prevMonth = month - 1;
        let prevYear = year;
        if (prevMonth < 0) {
            prevMonth = 11;
            prevYear--;
        }

        previousFiltered = transactions.filter(t => {
            const d = new Date(t.date);
            if (isNaN(d.getTime())) return false;
            return d.getMonth() === prevMonth && d.getFullYear() === prevYear;
        });
    } else if (filterMonth !== 'all') {
        // Previous month (same across all years)
        const month = parseInt(filterMonth);
        let prevMonth = month - 1;
        if (prevMonth < 0) prevMonth = 11;

        previousFiltered = transactions.filter(t => {
            const d = new Date(t.date);
            if (isNaN(d.getTime())) return false;
            return d.getMonth() === prevMonth;
        });
    } else if (filterYear !== 'all') {
        // Previous year
        const year = parseInt(filterYear);
        previousFiltered = transactions.filter(t => {
            const d = new Date(t.date);
            if (isNaN(d.getTime())) return false;
            return d.getFullYear() === year - 1;
        });
    } else {
        // If "all", compare last 30 days vs 30 days before that
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        previousFiltered = transactions.filter(t => {
            const d = new Date(t.date);
            if (isNaN(d.getTime())) return false;
            return d >= sixtyDaysAgo && d < thirtyDaysAgo;
        });
    }

    const previousExpense = previousFiltered
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amountUSD, 0);
    const previousIncome = previousFiltered
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amountUSD, 0);

    if (comparisonChartInstance) {
        comparisonChartInstance.destroy();
    }

    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    comparisonChartInstance = new Chart(comparisonCtx, {
        type: 'bar',
        data: {
            labels: [translations[currentLang].trendsIncome, translations[currentLang].trendsExpenses],
            datasets: [
                {
                    label: translations[currentLang].comparisonCurrent,
                    data: [currentIncome, currentExpense],
                    backgroundColor: ['rgba(74, 222, 128, 0.7)', 'rgba(248, 113, 113, 0.7)'],
                    borderColor: ['#4ade80', '#f87171'],
                    borderWidth: 2
                },
                {
                    label: translations[currentLang].comparisonPrevious,
                    data: [previousIncome, previousExpense],
                    backgroundColor: ['rgba(74, 222, 128, 0.3)', 'rgba(248, 113, 113, 0.3)'],
                    borderColor: ['#4ade80', '#f87171'],
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return `${context.dataset.label}: $${context.parsed.y.toFixed(2)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        callback: function (value) {
                            return '$' + value.toFixed(0);
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Render all charts
function renderAllCharts() {
    renderExpenseChart();
    renderIncomeChart();
    renderTrendsChart();
    renderComparisonChart();
}


// Export to CSV
function exportToCSV() {
    const filtered = getFilteredTransactions();

    if (filtered.length === 0) {
        showToast("No transactions to export", 'error');
        return;
    }

    // CSV Header
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (USD)', 'Original Amount', 'Currency'];

    // CSV Rows
    const rows = filtered.map(t => {
        return [
            t.date,
            `"${t.description.replace(/"/g, '""')}"`, // Escape quotes
            t.category,
            t.type,
            t.amountUSD.toFixed(2),
            t.originalAmount.toFixed(2),
            t.currency
        ].join(',');
    });

    // Combine headers and rows
    const csvContent = [headers.join(','), ...rows].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    // Generate filename with current date
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const filename = `transactions_${dateStr}.csv`;

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Exported ${filtered.length} transaction(s)`, 'success');
}

// Export to Excel
function exportToExcel() {
    const filtered = getFilteredTransactions();

    if (filtered.length === 0) {
        showToast("No transactions to export", 'error');
        return;
    }

    // Prepare data for Excel
    const data = filtered.map(t => ({
        'Date': t.date,
        'Description': t.description,
        'Category': t.category,
        'Type': t.type,
        'Amount (USD)': parseFloat(t.amountUSD.toFixed(2)),
        'Original Amount': parseFloat(t.originalAmount.toFixed(2)),
        'Currency': t.currency
    }));

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);

    // Set column widths
    ws['!cols'] = [
        { wch: 12 },  // Date
        { wch: 25 },  // Description
        { wch: 15 },  // Category
        { wch: 10 },  // Type
        { wch: 15 },  // Amount (USD)
        { wch: 15 },  // Original Amount
        { wch: 10 }   // Currency
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'Transactions');

    // Generate filename with current date
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const filename = `transactions_${dateStr}.xlsx`;

    // Download file
    XLSX.writeFile(wb, filename);

    showToast(`Exported ${filtered.length} transaction(s)`, 'success');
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
    renderAllCharts();
});

filterYearSelect.addEventListener('change', (e) => {
    filterYear = e.target.value;
    updateValues();
    renderList();
    renderAllCharts();
});

if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', exportToCSV);
}

if (exportExcelBtn) {
    exportExcelBtn.addEventListener('click', exportToExcel);
}

// Search Event Listener
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        // Re-render list and chart, update values
        renderList();
        updateValues();
        renderAllCharts();
    });
}

// Chart Tab Switching
chartTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const chartType = tab.dataset.chart;

        // Update active tab
        chartTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update active canvas
        chartCanvases.forEach(c => c.classList.remove('active'));
        const targetCanvas = document.getElementById(`${chartType}Chart`);
        if (targetCanvas) {
            targetCanvas.classList.add('active');
        }
    });
});

// View Toggle Functions
function toggleView(view) {
    currentView = view;
    if (view === 'list') {
        listEl.style.display = '';
        calendarView.style.display = 'none';
        viewListBtn.style.background = 'linear-gradient(135deg, #38bdf8, #2563eb)';
        viewListBtn.style.color = 'white';
        viewCalendarBtn.style.background = 'rgba(255, 255, 255, 0.1)';
        viewCalendarBtn.style.color = 'var(--text-primary)';
    } else {
        listEl.style.display = 'none';
        calendarView.style.display = '';
        viewCalendarBtn.style.background = 'linear-gradient(135deg, #38bdf8, #2563eb)';
        viewCalendarBtn.style.color = 'white';
        viewListBtn.style.background = 'rgba(255, 255, 255, 0.1)';
        viewListBtn.style.color = 'var(--text-primary)';
        renderCalendar();
    }
}

// Render Calendar
function renderCalendar() {
    const filtered = getFilteredTransactions();

    // Determine which month/year to show
    let year, month;
    if (filterYear === 'all') {
        const now = new Date();
        year = now.getFullYear();
        month = filterMonth === 'all' ? now.getMonth() : parseInt(filterMonth);
    } else {
        year = parseInt(filterYear);
        month = filterMonth === 'all' ? new Date().getMonth() : parseInt(filterMonth);
    }

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday

    // Group transactions by day
    const transactionsByDay = {};
    filtered.forEach(t => {
        const tDate = new Date(t.date);
        if (tDate.getFullYear() === year && tDate.getMonth() === month) {
            const day = tDate.getDate();
            if (!transactionsByDay[day]) {
                transactionsByDay[day] = [];
            }
            transactionsByDay[day].push(t);
        }
    });

    // Build calendar HTML
    let html = '<div class="calendar-header">';
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    html += `<h3>${monthNames[month]} ${year}</h3>`;
    html += '</div>';

    html += '<div class="calendar-days">';
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayNames.forEach(day => {
        html += `<div class="calendar-day-name">${day}</div>`;
    });
    html += '</div>';

    html += '<div class="calendar-grid-days">';

    // Empty cells before first day
    for (let i = 0; i < startingDayOfWeek; i++) {
        html += '<div class="calendar-day empty"></div>';
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayTransactions = transactionsByDay[day] || [];
        const totalExpense = dayTransactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amountUSD, 0);

        let colorClass = '';
        if (totalExpense > 0) {
            if (totalExpense > 100) colorClass = 'high';
            else if (totalExpense > 50) colorClass = 'medium';
            else colorClass = 'low';
        }

        html += `<div class="calendar-day ${colorClass}" data-day="${day}">`;
        html += `<div class="day-number">${day}</div>`;
        if (dayTransactions.length > 0) {
            html += `<div class="day-amount">$${totalExpense.toFixed(0)}</div>`;
            html += `<div class="day-count">${dayTransactions.length} tx</div>`;
        }
        html += '</div>';
    }

    html += '</div>';

    calendarGrid.innerHTML = html;

    // Add click listeners to days
    document.querySelectorAll('.calendar-day[data-day]').forEach(dayEl => {
        dayEl.addEventListener('click', () => {
            const day = parseInt(dayEl.dataset.day);
            const dayTransactions = transactionsByDay[day] || [];
            if (dayTransactions.length > 0) {
                showDayTransactions(day, dayTransactions);
            }
        });
    });
}

// Show day transactions in a simple alert/toast
function showDayTransactions(day, transactions) {
    let message = `Transactions on day ${day}:\n\n`;
    transactions.forEach(t => {
        message += `${t.description}: $${t.amountUSD.toFixed(2)} (${t.type})\n`;
    });
    alert(message);
}

// View toggle event listeners
if (viewListBtn) {
    viewListBtn.addEventListener('click', () => toggleView('list'));
}

if (viewCalendarBtn) {
    viewCalendarBtn.addEventListener('click', () => toggleView('calendar'));
}

// Refresh exchange rates button
const refreshRatesBtn = document.getElementById('refresh-rates-btn');
if (refreshRatesBtn) {
    refreshRatesBtn.addEventListener('click', refreshExchangeRates);
}

// Language selector event listener
if (langSelector) {
    langSelector.addEventListener('change', (e) => {
        updateLanguage(e.target.value);
    });
}

// Theme selector event listener
if (themeSelector) {
    themeSelector.addEventListener('change', (e) => {
        updateTheme(e.target.value);
    });
}

// Start
updateTheme(currentTheme); // Initialize theme
updateLanguage(currentLang); // Initialize language
fetchExchangeRates(); // Fetch rates first
fetchTransactions();
loadCategories();
