document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const budgetAmountInput = document.getElementById("budget-amount");
    const setBudgetBtn = document.getElementById("set-budget-btn");
    const budgetError = document.getElementById("budget-error");

    const expenseTitleInput = document.getElementById("expense-title");
    const expenseCostInput = document.getElementById("expense-cost");
    const checkAmountBtn = document.getElementById("check-amount-btn");
    const expenseError = document.getElementById("expense-error");

    const totalBudgetVal = document.getElementById("total-budget");
    const totalExpensesVal = document.getElementById("total-expenses");
    const totalBalanceVal = document.getElementById("total-balance");

    const expenseList = document.getElementById("expense-list");

    // Default values set according to your image (net recharge + Samosa = 100)
    let tempBudget = 100;
    let totalExpenseAmount = 100;
    let currentBalance = 0;
    let editId = ""; // Edit mode track karne ke liye

    // --- Summary Update Karne Ka Function ---
    const updateSummary = () => {
        totalBudgetVal.innerText = tempBudget;
        totalExpensesVal.innerText = totalExpenseAmount;
        currentBalance = tempBudget - totalExpenseAmount;
        totalBalanceVal.innerText = currentBalance;
    };

    // --- Budget Set Karne Ka Logic ---
    setBudgetBtn.addEventListener("click", () => {
        const amount = parseFloat(budgetAmountInput.value);
        if (isNaN(amount) || amount <= 0) {
            budgetError.innerText = "Value empty ya negative nahi ho sakti!";
            budgetError.style.display = "block";
            return;
        }
        budgetError.style.display = "none";
        tempBudget = amount;
        updateSummary();
        budgetAmountInput.value = "";
    });

    // --- Expense Add/Edit Karne Ka Logic ---
    checkAmountBtn.addEventListener("click", () => {
        const title = expenseTitleInput.value.trim();
        const cost = parseFloat(expenseCostInput.value);

        if (title === "" || isNaN(cost) || cost <= 0) {
            expenseError.innerText = "Fields empty ya negative nahi ho sakti!";
            expenseError.style.display = "block";
            return;
        }
        expenseError.style.display = "none";

        if (editId !== "") {
            // EDIT MODE: Purane item ko update karein
            updateExpenseItem(editId, title, cost);
        } else {
            // ADD MODE: Naya item list mai dalein
            createNewExpenseItem(title, cost);
        }

        // Inputs reset karein
        expenseTitleInput.value = "";
        expenseCostInput.value = "";
        editId = "";
        checkAmountBtn.innerText = "Check Amount";
    });

    // --- Naya Expense Create Karne Ka Function ---
    const createNewExpenseItem = (title, cost) => {
        const id = new Date().getTime().toString(); // Unique ID generator
        const listItem = document.createElement("div");
        listItem.classList.add("list-item");
        listItem.setAttribute("data-id", id);
        
        listItem.innerHTML = `
            <div class="expense-bar"></div>
            <span class="product-title">${title}</span>
            <span class="product-cost">${cost.toFixed(2)}</span>
            <div class="action-buttons">
                <i class="fa-regular fa-pen-to-square edit"></i>
                <i class="fa-regular fa-trash-can delete"></i>
            </div>
        `;

        expenseList.appendChild(listItem);
        totalExpenseAmount += cost;
        updateSummary();
    };

    // --- Expense Edit/Update Karne Ka Function ---
    const updateExpenseItem = (id, newTitle, newCost) => {
        const element = document.querySelector(`[data-id="${id}"]`);
        const oldCost = parseFloat(element.querySelector(".product-cost").innerText);

        // UI update karein
        element.querySelector(".product-title").innerText = newTitle;
        element.querySelector(".product-cost").innerText = newCost.toFixed(2);

        // Calculation check karein (Purana minus karke naya plus)
        totalExpenseAmount = (totalExpenseAmount - oldCost) + newCost;
        updateSummary();
    };

    // --- List Ke Edit aur Delete Buttons Ka Event Listener (Event Delegation) ---
    expenseList.addEventListener("click", (e) => {
        // EDIT ACTION
        if (e.target.classList.contains("edit")) {
            const listItem = e.target.closest(".list-item");
            editId = listItem.getAttribute("data-id");
            expenseTitleInput.value = listItem.querySelector(".product-title").innerText;
            expenseCostInput.value = parseFloat(listItem.querySelector(".product-cost").innerText);
            checkAmountBtn.innerText = "Update Amount"; // Button text change
        }
        
        // DELETE ACTION
        if (e.target.classList.contains("delete")) {
            const listItem = e.target.closest(".list-item");
            const costToDelete = parseFloat(listItem.querySelector(".product-cost").innerText);
            
            listItem.remove(); // List se gayab karein
            totalExpenseAmount -= costToDelete; // Expense minus karein
            updateSummary(); // Balance dubara calculate hoga
        }
    });
});