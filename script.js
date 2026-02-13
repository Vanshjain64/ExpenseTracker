(function(){
  "use strict";

  // ----- dark mode state -----
  const form = document.getElementById('expense-form');
  const nameInput = document.getElementById('expense-name');
  const amountInput = document.getElementById('expense-amount');
  const expenseList = document.getElementById('expense-list');
  const totalSpan = document.getElementById('total-amount');

  let expenses = [];

  // ----- formatting & helpers -----
  function formatCurrency(value) {
    return value.toFixed(2);
  }

  function updateTotal() {
    const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    totalSpan.textContent = formatCurrency(total);
  }

  // pick an icon matching vibe — dark mode loves neon-ish icons
  function getIconForCategory(name) {
    if (!name) return 'tag';
    const n = name.toLowerCase();
    if (n.includes('coffee') || n.includes('tea') || n.includes('cafe')) return 'mug-hot';
    if (n.includes('food') || n.includes('lunch') || n.includes('dinner') || n.includes('restaurant')) return 'utensils';
    if (n.includes('uber') || n.includes('taxi') || n.includes('transport') || n.includes('bus') || n.includes('car')) return 'car';
    if (n.includes('movie') || n.includes('netflix') || n.includes('game')) return 'film';
    if (n.includes('shop') || n.includes('clothes') || n.includes('bag')) return 'shopping-bag';
    if (n.includes('grocery') || n.includes('market')) return 'basket-shopping';
    if (n.includes('rent') || n.includes('bill') || n.includes('water') || n.includes('electricity')) return 'file-invoice';
    if (n.includes('health') || n.includes('pharmacy') || n.includes('doctor')) return 'heartbeat';
    return 'tag';
  }

  function escapeHTML(unsafe) {
    if (!unsafe) return '';
    return unsafe.replace(/[&<>"]/g, function(m) {
      if (m === '&') return '&amp;';
      if (m === '<') return '&lt;';
      if (m === '>') return '&gt;';
      if (m === '"') return '&quot;';
      return m;
    });
  }

  // render all expenses in seductive dark style
  function renderExpenses() {
    expenseList.innerHTML = '';

    if (expenses.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.style.listStyle = 'none';
      emptyLi.innerHTML = `
        <div class="empty-message">
          <i class="fas fa-moon"></i>
          <span>No expenses yet — add one above</span>
        </div>
      `;
      expenseList.appendChild(emptyLi);
    } else {
      const sorted = [...expenses].sort((a, b) => b.id.localeCompare(a.id));
      sorted.forEach(exp => {
        const li = document.createElement('li');
        li.className = 'expense-item';
        li.dataset.id = exp.id;
        
        li.innerHTML = `
          <div class="expense-info">
            <i class="fas fa-${getIconForCategory(exp.name)}"></i>
            <span class="expense-name">${escapeHTML(exp.name)}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <span class="expense-amount">${formatCurrency(exp.amount)}</span>
            <button class="delete-btn" aria-label="Delete expense" data-id="${exp.id}">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        `;
        expenseList.appendChild(li);
      });
    }

    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        deleteExpenseById(id);
      });
    });
  }

  function deleteExpenseById(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    renderExpenses();
    updateTotal();
  }

  function addExpense(name, amount) {
    const trimmedName = name.trim();
    const numericAmount = Number(amount);

    if (!trimmedName || isNaN(numericAmount) || numericAmount <= 0) {
      alert('✨ please enter a valid name & positive amount');
      return;
    }

    const newExpense = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 8),
      name: trimmedName,
      amount: numericAmount
    };

    expenses.push(newExpense);
    renderExpenses();
    updateTotal();

    nameInput.value = '';
    amountInput.value = '';
    nameInput.focus();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    addExpense(nameInput.value, amountInput.value);
  });

  // ----- dark mode sample data (moody + neon) -----
  function addExampleExpenses() {
    if (expenses.length === 0) {
      expenses.push({
        id: 'd1',
        name: 'Midnight coffee',
        amount: 5.75
      });
      expenses.push({
        id: 'd2',
        name: 'Cyberpunk game',
        amount: 29.99
      });
      expenses.push({
        id: 'd3',
        name: 'Neon ride',
        amount: 14.50
      });
      renderExpenses();
      updateTotal();
    }
  }

  addExampleExpenses();  // dark, chic examples

  if (expenses.length === 0) {
    renderExpenses();
    updateTotal();
  }

  window.addEventListener('load', function() {
    nameInput.focus();
  });
})();