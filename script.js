// global variables
// want to keep using in other functions/ local to addSalary function.
let totalIncome = 0;
let rentExpenses = 0;
let utilitiesExpenses = 0;
let groceriesExpenses = 0;
let transportExpenses = 0;
let entertainmentExpenses = 0;
let miscExpenses = 0;
let savingsGoal = 0;

// addSalary function
function addSalary() { /* function declaration */
    let salaryInput = document.getElementById('salaryInput');
    let salary = Number(salaryInput.value);
    console.log('salaryInput');
    console.log(typeof salaryInput); // the data type
    totalIncome = salary;
    updateSummary();
}

// addRent function
function addRent() {
    let rentInput = document.getElementById('rentInput');
    let rent = Number(rentInput.value);
    console.log('rent');
    rentExpenses = rent;
    updateSummary();
}

function addUtilities() {
    let utilitiesInput = document.getElementById('utilitiesInput');
    let utilities = Number(utilitiesInput.value);
    console.log('utilities');
    utilitiesExpenses = utilities;
    updateSummary();
}

function addGroceries() {
    let groceriesInput = document.getElementById('groceriesInput');
    let groceries = Number(groceriesInput.value);
    console.log('groceries');
    groceriesExpenses = groceries;
    updateSummary();
}

function addTransportation() {
    let transportInput = document.getElementById('transportInput');
    let transport = Number(transportInput.value);
    console.log('transport');
    transportExpenses = transport;
    updateSummary();
}

function addEntertainment() {
    let entertainmentInput = document.getElementById('entertainmentInput');
    let entertainment = Number(entertainmentInput.value);
    console.log('entertainment');
    entertainmentExpenses = entertainment;
    updateSummary();
}

function addMisc() {
    let miscInput = document.getElementById('miscInput');
    let misc = Number(miscInput.value);
    console.log('misc');
    miscExpenses = misc;
    updateSummary();
}

function setSavingsGoal() {
    let savingsGoalInput = document.getElementById('savingsGoalInput');
    let goal = Number(savingsGoalInput.value);
    console.log('savingsGoal');
    savingsGoal = goal;
    updateSummary();
}

function updateSummary() {
    // calculate expense totals by category
    let housingTotal = rentExpenses + utilitiesExpenses;
    let dailyLivingTotal = groceriesExpenses + transportExpenses;
    let otherTotal = entertainmentExpenses + miscExpenses;
    let totalExpenses = housingTotal + dailyLivingTotal + otherTotal;
    let remainingBudget = totalIncome - totalExpenses;
    let actualSavings = remainingBudget;

    // update monthly summary
    document.getElementById('totalIncome').innerHTML = totalIncome;
    document.getElementById('housingExpenses').innerHTML = housingTotal;
    document.getElementById('dailyLivingExpenses').innerHTML = dailyLivingTotal;
    document.getElementById('otherExpenses').innerHTML = otherTotal;
    document.getElementById('totalExpenses').innerHTML = totalExpenses;
    document.getElementById('remainingBudget').innerHTML = remainingBudget;

    // update savings goal section
    document.getElementById('savingsGoalDisplay').innerHTML = savingsGoal;
    document.getElementById('actualSavings').innerHTML = actualSavings;

    // update yearly projections
    let yearlyIncome = totalIncome * 12;
    let yearlyExpenses = totalExpenses * 12;
    let yearlyPotentialSavings = remainingBudget * 12;

    console.log(yearlyIncome);
    document.getElementById('yearlyIncome').innerHTML = yearlyIncome;
    document.getElementById('yearlyExpenses').innerHTML = yearlyExpenses;
    document.getElementById('yearlyPotentialSavings').innerHTML = yearlyPotentialSavings;
}
