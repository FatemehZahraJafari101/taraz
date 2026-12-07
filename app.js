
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
  hideAllForms();
  document.getElementById("incomeFormSection").hidden = false;
  document.getElementById("incomeDate").value = todayDate();

  document.getElementById("incomeFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

function closeIncomeForm() {
  document.getElementById("incomeFormSection").hidden = true;
  document.getElementById("incomeForm").reset();
}

// باز کردن فرم هزینه
function openExpenseForm() {
  hideAllForms();
  document.getElementById("expenseFormSection").hidden = false;
  document.getElementById("expenseDate").value = todayDate();

  document.getElementById("expenseFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

function closeExpenseForm() {
  document.getElementById("expenseFormSection").hidden = true;
  document.getElementById("expenseForm").reset();
}

// باز کردن فرم دریافت
function openReceiptForm() {
  hideAllForms();
  document.getElementById("receiptFormSection").hidden = false;
  document.getElementById("receiptDate").value = todayDate();

  document.getElementById("receiptFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

function closeReceiptForm() {
  document.getElementById("receiptFormSection").hidden = true;
  document.getElementById("receiptForm").reset();
}

// باز کردن فرم پرداخت
function openPaymentForm() {
  hideAllForms();
  document.getElementById("paymentFormSection").hidden = false;
  document.getElementById("paymentDate").value = todayDate();

  document.getElementById("paymentFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

function closePaymentForm() {
  document.getElementById("paymentFormSection").hidden = true;
  document.getElementById("paymentForm").reset();
}

// بستن همه فرم‌ها
function hideAllForms() {
  document.getElementById("incomeFormSection").hidden = true;
  document.getElementById("expenseFormSection").hidden = true;
  document.getElementById("receiptFormSection").hidden = true;
  document.getElementById("paymentFormSection").hidden = true;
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

// ثبت دریافت
document.getElementById("receiptForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const payer = document.getElementById("receiptPayer").value.trim();
    const amount = Number(
      document.getElementById("receiptAmount").value
    );
    const date = document.getElementById("receiptDate").value;
    const method = document.getElementById("receiptMethod").value;
    const description =
      document.getElementById("receiptDescription").value.trim();

    if (!payer || !date || !Number.isSafeInteger(amount) || amount <= 0) {
      alert("لطفاً اطلاعات معتبر وارد کنید.");
      return;
    }

    transactions.push({
      id: Date.now(),
      kind: "receipt",
      title: "دریافت از " + payer,
      amount,
      date,
      method,
      description
    });

    saveTransactions();
    updateDashboard();
    closeReceiptForm();

    alert("دریافت وجه با موفقیت ثبت شد.");
  }
);

// ثبت پرداخت
document.getElementById("paymentForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const payee = document.getElementById("paymentPayee").value.trim();
    const amount = Number(
      document.getElementById("paymentAmount").value
    );
    const date = document.getElementById("paymentDate").value;
    const method = document.getElementById("paymentMethod").value;
    const description =
      document.getElementById("paymentDescription").value.trim();

    if (!payee || !date || !Number.isSafeInteger(amount) || amount <= 0) {
      alert("لطفاً اطلاعات معتبر وارد کنید.");
      return;
    }

    transactions.push({
      id: Date.now(),
      kind: "payment",
      title: "پرداخت به " + payee,
      amount,
      date,
      method,
      description
    });

    saveTransactions();
    updateDashboard();
    closePaymentForm();

    alert("پرداخت با موفقیت ثبت شد.");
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
    .filter(item =>
      item.kind === "income" && item.payment === "cash"
    )
    .reduce((sum, item) => sum + item.amount, 0);

  const cashExpenses = transactions
    .filter(item =>
      item.kind === "expense" && item.payment === "cash"
    )
    .reduce((sum, item) => sum + item.amount, 0);

  const receipts = transactions
    .filter(item => item.kind === "receipt")
    .reduce((sum, item) => sum + item.amount, 0);

  const payments = transactions
    .filter(item => item.kind === "payment")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = cashIncome - cashExpenses + receipts - payments;
  const profit = income - expenses;

  document.getElementById("income").textContent = money(income);
  document.getElementById("expenses").textContent = money(expenses);
  document.getElementById("balance").textContent = money(balance);

  // نمایش سود و زیان
  const profitElement = document.getElementById("profit");
  const profitLabel = document.getElementById("profitLabel");

  const formatter = new Intl.NumberFormat("fa-IR");

  if (profit > 0) {
    profitLabel.textContent = "سود این ماه";
    profitElement.textContent =
      formatter.format(profit) + "\u2066+\u2069 تومان";
    profitElement.className = "income-amount";

  } else if (profit < 0) {
    profitLabel.textContent = "زیان این ماه";
    profitElement.textContent =
      formatter.format(Math.abs(profit)) + "\u2066−\u2069 تومان";
    profitElement.className = "expense-amount";

  } else {
    profitLabel.textContent = "بدون سود و زیان";
    profitElement.textContent = money(0);
    profitElement.className = "";
  }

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

    let kindLabel = "";
    let amountPrefix = "+";

    if (item.kind === "income") {
      kindLabel = "درآمد";
    } else if (item.kind === "expense") {
      kindLabel = "هزینه";
      amountPrefix = "−";
    } else if (item.kind === "receipt") {
      kindLabel = "دریافت";
    } else if (item.kind === "payment") {
      kindLabel = "پرداخت";
      amountPrefix = "−";
    }

    detail.textContent =
      kindLabel + " • " + (item.type || item.method || "") +
      " • " + item.date;

    info.append(title, detail);

    const amount = document.createElement("strong");

    amount.className =
      item.kind === "expense" || item.kind === "payment"
        ? "expense-amount"
        : "income-amount";

    amount.textContent =
      amountPrefix + money(item.amount);

    row.append(info, amount);
    list.appendChild(row);
  });
}

updateDashboard();

console.log("Taraz is ready!");
