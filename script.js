let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const title = document.getElementById("title");
const amount = document.getElementById("amount");
const category = document.getElementById("category");

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
  const records = document.getElementById("records");
  records.innerHTML = "";

  if (!expenses.length) {
    records.innerHTML = '<p class="empty">No expenses added yet.</p>';
  }

  expenses.forEach((expense, index) => {
    const div = document.createElement("div");
    div.className = "expense";
    div.innerHTML = `
      <div>
        <strong>${escapeHtml(expense.title)}</strong>
        <small>${escapeHtml(expense.category)}</small>
      </div>
      <div>
        <strong>₹${expense.amount.toFixed(2)}</strong>
        <button class="delete" onclick="removeExpense(${index})">Delete</button>
      </div>
    `;
    records.appendChild(div);
  });

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  document.getElementById("total").textContent = "₹" + total.toFixed(2);
  document.getElementById("count").textContent = expenses.length;
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  }[char]));
}

function removeExpense(index) {
  expenses.splice(index, 1);
  save();
  render();
}

document.getElementById("addBtn").addEventListener("click", () => {
  const name = title.value.trim();
  const value = Number(amount.value);

  if (!name || !value || value <= 0) {
    alert("Enter a valid expense name and amount.");
    return;
  }

  expenses.push({
    title: name,
    amount: value,
    category: category.value
  });

  save();
  title.value = "";
  amount.value = "";
  render();
});

render();
