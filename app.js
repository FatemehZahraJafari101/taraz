
let transactions = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("taraz_transactions") || "[]"
  );

  transactions = Array.isArray(saved) ? saved : [];
} catch (error) {
  transactions = [];
}

const money = amount =>
  new Intl.NumberFormat("fa-IR").format(amount) + " تومان";

function saveTransactions() {
  localStorage.setItem(
    "taraz_transactions",
    JSON.stringify(transactions)
  );
}

function todayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// باز کردن فرم درآمد
function openIncomeForm() {
  document.getElementById("expenseFormSection").hidden = true;

  document.getElementById("incomeFormSection").hidden = false;
  document.getElementById("incomeDate").value = todayDate();

  document.getElementById("incomeFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

// بستن فرم درآمد
function closeIncomeForm() {
  document.getElementById("incomeFormSection").hidden = true;
  document.getElementById("incomeForm").reset();
}

// باز کردن فرم هزینه
function openExpenseForm() {
  document.getElementById("incomeFormSection").hidden = true;

  document.getElementById("expenseFormSection").hidden = false;
  document.getElementById("expenseDate").value = todayDate();

  document.getElementById("expenseFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

// بستن فرم هزینه
function closeExpenseForm() {
  document.getElementById("expenseFormSection").hidden = true;
  document.getElementById("expenseForm").reset();
}

function showMessage(action) {
  alert("بخش «" + action + "» به‌زودی فعال می‌شود.");
}

// ثبت درآمد
document.getElementById("incomeForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const title = document.getElementById("incomeTitle").value.trim();
    const amount = Number(document.getElementById("incomeAmount").value);
    const date = document.getElementById("incomeDate").value;
    const type = document.getElementById("incomeType").value;
    const payment = document.getElementById("incomePayment").value;
    const description =
      document.getElementById("incomeDescription").value.trim();

    if (!title || !date || !Number.isSafeInteger(amount) || amount <= 0) {
      alert("لطفاً اطلاعات معتبر وارد کنید.");
      return;
    }

    transactions.push({
      id: Date.now(),
      kind: "income",
      title,
      amount,
      date,
      type,
      payment,
      description
    });

    saveTransactions();
    updateDashboard();
    closeIncomeForm();

    alert("درآمد با موفقیت ثبت شد.");
  }
);

// ثبت هزینه
document.getElementById("expenseForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const title = document.getElementById("expenseTitle").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const date = document.getElementById("expenseDate").value;
    const type = document.getElementById("expenseType").value;
    const payment = document.getElementById("expensePayment").value;
    const description =
      document.getElementById("expenseDescription").value.trim();

    if (!title || !date || !Number.isSafeInteger(amount) || amount <= 0) {
      alert("لطفاً اطلاعات معتبر وارد کنید.");
      return;
    }

    transactions.push({
      id: Date.now(),
      kind: "expense",
      title,
      amount,
      date,
      type,
      payment,
      description
    });

    saveTransactions();
    updateDashboard();
    closeExpenseForm();

    alert("هزینه با موفقیت ثبت شد.");
  }
);

// محاسبه داشبورد
function updateDashboard() {
  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const monthlyTransactions = transactions.filter(item => {
    const date = new Date(item.date + "T12:00:00");

    return date.getMonth() === month &&
           date.getFullYear() === year;
  });

  const income = monthlyTransactions
    .filter(item => item.kind === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = monthlyTransactions
    .filter(item => item.kind === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const cashIncome = transactions
    .filter(item => item.kind === "income" && item.payment === "cash")
    .reduce((sum, item) => sum + item.amount, 0);

  const cashExpenses = transactions
    .filter(item => item.kind === "expense" && item.payment === "cash")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = cashIncome - cashExpenses;
  const profit = income - expenses;

  document.getElementById("income").textContent = money(income);
  document.getElementById("expenses").textContent = money(expenses);
  document.getElementById("profit").textContent = money(profit);
  document.getElementById("balance").textContent = money(balance);

  renderTransactions();
}

// نمایش آخرین تراکنش‌ها
function renderTransactions() {
  const list = document.getElementById("transactionList");

  if (transactions.length === 0) {
    list.className = "empty";
    list.textContent = "هنوز تراکنشی ثبت نشده است.";
    return;
  }

  list.className = "transaction-list";
  list.innerHTML = "";

  [...transactions].reverse().slice(0, 10).forEach(item => {
    const row = document.createElement("div");
    row.className = "transaction-item";

    const info = document.createElement("div");

    const title = document.createElement("strong");
    title.textContent = item.title;

    const detail = document.createElement("small");
    detail.textContent =
      (item.kind === "income" ? "درآمد" : "هزینه") +
      " • " + item.type + " • " + item.date;

    info.append(title, detail);

    const amount = document.createElement("strong");
    amount.className =
      item.kind === "income" ? "income-amount" : "expense-amount";

    amount.textContent =
      (item.kind === "income" ? "+" : "−") + money(item.amount);

    row.append(info, amount);
    list.appendChild(row);
  });
}

updateDashboard();

console.log("Taraz is ready!");
