const readline = require("readline");


// ========================================
// DATA
// ========================================

let expenses = [];

let nextId = 1;


// ========================================
// READLINE
// ========================================

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// ========================================
// ASK QUESTION
// ========================================

function askQuestion(question) {

    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

function isValidText(value) {

    return value.trim().length >= 2;
}


function isValidNumber(value) {

    return value !== "" &&
        Number.isFinite(Number(value));
}


function toNumber(value) {

    return Number(value);
}

function displayHeader() {

    console.log("");
    console.log("==============================");
    console.log("       EXPENSE TRACKER");
    console.log("==============================");
    console.log("");
}


function displayMenu() {

    console.log("1. Add Expense");
    console.log("2. List Expenses");
    console.log("3. Search Expenses");
    console.log("4. Update Expense");
    console.log("5. Delete Expense");
    console.log("6. Calculate Total Expenses");
    console.log("7. Filter by Category");
    console.log("8. Exit");
    console.log("");
}

function addExpense(
    title,
    amount,
    category
) {

    const expense = {

        id: nextId,

        title,

        amount,

        category
    };

    expenses.push(expense);

    nextId++;

    return expense;
}

function getAllExpenses() {

    return expenses;
}

function findExpenseById(id) {

    return expenses.find(
        (expense) =>
            expense.id === id
    );
}

function searchExpenses(keyword) {

    const search =
        keyword.toLowerCase();

    return expenses.filter(
        (expense) =>
            expense.title
                .toLowerCase()
                .includes(search)

            ||

            expense.category
                .toLowerCase()
                .includes(search)
    );
}

function updateExpense(id, data) {

    const expense =
        findExpenseById(id);


    if (!expense) {

        throw new Error(
            "Expense not found."
        );
    }


    if (data.title !== undefined) {

        expense.title =
            data.title;
    }


    if (data.amount !== undefined) {

        expense.amount =
            data.amount;
    }


    if (data.category !== undefined) {

        expense.category =
            data.category;
    }


    return expense;
}

function deleteExpense(id) {

    const index =
        expenses.findIndex(
            (expense) =>
                expense.id === id
        );


    if (index === -1) {

        throw new Error(
            "Expense not found."
        );
    }


    const deletedExpense =
        expenses.splice(index, 1);


    return deletedExpense[0];
}

function calculateTotalExpenses() {

    return expenses.reduce(
        (total, expense) =>
            total + expense.amount,
        0
    );
}

function filterByCategory(category) {

    const search =
        category.toLowerCase();

    return expenses.filter(
        (expense) =>
            expense.category
                .toLowerCase() === search
    );
}

function displayExpenses(expenseList) {

    if (expenseList.length === 0) {

        console.log("");
        console.log(
            "No expenses found."
        );
        console.log("");

        return;
    }


    console.log("");

    expenseList.forEach((expense) => {

        console.log(
            `ID: ${expense.id} | ` +
            `Title: ${expense.title} | ` +
            `Amount: ${expense.amount} | ` +
            `Category: ${expense.category}`
        );
    });

    console.log("");
}

async function addExpenseHandler() {

    const title =
        await askQuestion(
            "Enter expense title: "
        );


    const amount =
        await askQuestion(
            "Enter expense amount: "
        );


    const category =
        await askQuestion(
            "Enter expense category: "
        );


    if (!isValidText(title)) {

        console.log(
            "Error: Invalid expense title."
        );

        return;
    }


    if (!isValidNumber(amount)) {

        console.log(
            "Error: Invalid amount."
        );

        return;
    }


    if (!isValidText(category)) {

        console.log(
            "Error: Invalid category."
        );

        return;
    }


    const amountNumber =
        toNumber(amount);


    if (amountNumber < 0) {

        console.log(
            "Error: Amount cannot be negative."
        );

        return;
    }


    const expense =
        addExpense(
            title.trim(),
            amountNumber,
            category.trim()
        );


    console.log("");

    console.log(
        `Success: "${expense.title}" added successfully.`
    );

    console.log("");
}

async function searchExpenseHandler() {

    const keyword =
        await askQuestion(
            "Enter title or category: "
        );


    if (!isValidText(keyword)) {

        console.log(
            "Error: Search keyword cannot be empty."
        );

        return;
    }


    const results =
        searchExpenses(keyword);


    displayExpenses(results);
}

async function updateExpenseHandler() {

    const id =
        await askQuestion(
            "Enter expense ID: "
        );


    if (!isValidNumber(id)) {

        console.log(
            "Error: Invalid expense ID."
        );

        return;
    }


    const expenseId =
        toNumber(id);


    const existingExpense =
        findExpenseById(expenseId);


    if (!existingExpense) {

        console.log(
            "Error: Expense not found."
        );

        return;
    }


    const title =
        await askQuestion(
            "Enter new title: "
        );


    const amount =
        await askQuestion(
            "Enter new amount: "
        );


    const category =
        await askQuestion(
            "Enter new category: "
        );


    if (!isValidText(title)) {

        console.log(
            "Error: Invalid title."
        );

        return;
    }


    if (!isValidNumber(amount)) {

        console.log(
            "Error: Invalid amount."
        );

        return;
    }


    if (!isValidText(category)) {

        console.log(
            "Error: Invalid category."
        );

        return;
    }


    const amountNumber =
        toNumber(amount);


    if (amountNumber < 0) {

        console.log(
            "Error: Amount cannot be negative."
        );

        return;
    }


    const updatedExpense =
        updateExpense(

            expenseId,

            {
                title:
                    title.trim(),

                amount:
                    amountNumber,

                category:
                    category.trim()
            }
        );


    console.log("");

    console.log(
        `Success: "${updatedExpense.title}" updated successfully.`
    );

    console.log("");
}

async function deleteExpenseHandler() {

    const id =
        await askQuestion(
            "Enter expense ID: "
        );


    if (!isValidNumber(id)) {

        console.log(
            "Error: Invalid expense ID."
        );

        return;
    }


    const expenseId =
        toNumber(id);


    const expense =
        findExpenseById(expenseId);


    if (!expense) {

        console.log(
            "Error: Expense not found."
        );

        return;
    }


    const confirmation =
        await askQuestion(
            `Delete "${expense.title}"? (yes/no): `
        );


    if (
        confirmation.toLowerCase() !==
        "yes"
    ) {

        console.log(
            "Delete cancelled."
        );

        return;
    }


    const deletedExpense =
        deleteExpense(expenseId);


    console.log("");

    console.log(
        `Success: "${deletedExpense.title}" deleted successfully.`
    );

    console.log("");
}

function totalExpensesHandler() {

    const total =
        calculateTotalExpenses();


    console.log("");

    console.log(
        `Total Expenses: ${total}`
    );

    console.log("");
}

async function categoryHandler() {

    const category =
        await askQuestion(
            "Enter category: "
        );


    if (!isValidText(category)) {

        console.log(
            "Error: Invalid category."
        );

        return;
    }


    const results =
        filterByCategory(category);


    displayExpenses(results);
}

async function main() {

    displayHeader();


    let running = true;


    while (running) {

        displayMenu();


        const choice =
            await askQuestion(
                "Choose an option: "
            );


        try {

            switch (choice) {

                case "1":

                    await addExpenseHandler();

                    break;


                case "2":

                    displayExpenses(
                        getAllExpenses()
                    );

                    break;


                case "3":

                    await searchExpenseHandler();

                    break;


                case "4":

                    await updateExpenseHandler();

                    break;


                case "5":

                    await deleteExpenseHandler();

                    break;


                case "6":

                    totalExpensesHandler();

                    break;


                case "7":

                    await categoryHandler();

                    break;


                case "8":

                    running = false;

                    console.log("");
                    console.log(
                        "Thank you for using Expense Tracker!"
                    );
                    console.log(
                        "Goodbye! 👋"
                    );
                    console.log("");

                    break;


                default:

                    console.log("");

                    console.log(
                        "Error: Invalid option. Choose 1-8."
                    );

                    console.log("");
            }

        } catch (error) {

            console.log("");

            console.log(
                `Error: ${error.message}`
            );

            console.log("");
        }
    }


    rl.close();
}


main();

