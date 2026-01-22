const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

    transactionFormEl.addEventListener("submit", addTranscation);

function addTranscation(e) {
    e.preventDefault();
    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value.trim());

    transactions.push({
        id: Date.now(),
        description,
        amount
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateTransactionsList();
    updateSummmary();

    transactionFormEl.reset();
}

function updateTransactionsList() {
    transactionListEl.innerHTML = "";

    const sortedTranscations = [...transactions].reverse();

    sortedTranscations.forEach(transaction => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    });
}

function createTransactionElement(transaction) {
    const transactionEl = document.createElement("li");

        transactionEl.classList.add(
    "transaction",
    transaction.amount < 0 ? "expense" : "income"
    );

    transactionEl.innerHTML = `
        <span>${transaction.description}</span>
        <span>
            <span>${formatCurrency(transaction.amount)}</span>
            <button class="delete-btn">x</button>
        </span>
    `;

    transactionEl
        .querySelector(".delete-btn")
        .addEventListener("click", () => removeTransaction(transaction.id));

    return transactionEl;
}

function updateSummmary() {
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);

    const income = transactions.filter(t => t.amount > 0)
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions.filter(t => t.amount < 0)
        .reduce((acc, t) => acc + t.amount, 0);

    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(income);
    expenseAmountEl.textContent = formatCurrency(expense);
}

function formatCurrency(num) {
    return new Intl.NumberFormat('en-US',
    { style: 'currency',
    currency: 'USD',
    }).format(num);
}
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateTransactionsList();
    updateSummmary();
}

updateTransactionsList();
updateSummmary();