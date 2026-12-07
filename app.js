
let transactions = JSON.parse(
  localStorage.getItem("taraz_transactions") || "[]"
);

const money = amount =>
  new Intl.NumberFormat("fa-IR").format(amount) + " تومان";

function saveTransactions() {
  localStorage.setItem(
    "taraz_transactions",
    JSON.stringify(transactions)
  );
}

function openIncomeForm() {
  document.getElementById("incomeFormSection").hidden = false;

  document.getElementById("incomeDate").value =
    new Date().toISOString().slice(0, 10);

  document.getElementById("incomeFormSection")
    .scrollIntoView({ behavior: "smooth" });
}

function closeIncomeForm() {
  document.getElementById("incomeFormSection").hidden = true;
  document.getElementById("incomeForm").reset();
}

function showMessage(action) {
  alert("بخش «" + action + "» به‌زودی فعال می‌شود.");
}

document.getElementById("incomeForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    const title = document.getElementById("incomeTitle").value.trim();
    const amount = Number(
      document.getElementById("incomeAmount").value
    );
    const date = document.getElementById("incomeDate").value;
    const type = document.getElementById("incomeType").value;
    const payment = document.getElementById("incomePayment").value;
    const description = document.getElementById("incomeDescription").value.trim();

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

  const cash = transactions
    .filter(item => item.kind === "income" && item.payment === "cash")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = 0;

  document.getElementById("income").textContent = money(income);
  document.getElementById("expenses").textContent = money(expenses);
  document.getElementById("profit").textContent = money(income - expenses);
  document.getElementById("balance").textContent = money(cash);

  renderTransactions();
}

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
    detail.textContent = item.type + " • " + item.date;

    info.append(title, detail);

    const amount = document.createElement("strong");
    amount.className = "income-amount";
    amount.textContent = "+" + money(item.amount);

    row.append(info, amount);
    list.appendChild(row);
  });
}

updateDashboard();

console.log("Taraz is ready!");
