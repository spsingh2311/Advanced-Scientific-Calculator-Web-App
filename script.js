const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll(".btn");
const equalBtn = document.querySelector(".equal");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const historyList = document.querySelector(".history-list");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("equal")) {
            calculate();
        } 
        else if (button.classList.contains("clear")) {
            expression = "";
            screen.value = "";
        } 
        else if (button.classList.contains("delete")) {
            expression = expression.slice(0, -1);
            screen.value = expression;
        } 
        else {
            expression += value;
            screen.value = expression;
        }
    });
});

function calculate() {
    try {
        const result = eval(expression);
        addToHistory(expression + " = " + result);
        expression = result.toString();
        screen.value = expression;
    } catch {
        screen.value = "Error";
        expression = "";
    }
}

function addToHistory(entry) {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
        expression += e.key;
        screen.value = expression;
    }

    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") {
        expression = expression.slice(0, -1);
        screen.value = expression;
    }
    if (e.key === "Escape") {
        expression = "";
        screen.value = "";
    }
});
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggle.textContent = "☀️";
    } else {
        toggle.textContent = "🌙";
    }
});
function calculate() {
    try {
        let exp = expression
            .replace(/sin/g, "Math.sin")
            .replace(/cos/g, "Math.cos")
            .replace(/tan/g, "Math.tan")
            .replace(/√/g, "Math.sqrt");

        const result = eval(exp);
        addToHistory(expression + " = " + result);
        expression = result.toString();
        screen.value = expression;
    } catch {
        screen.value = "Error";
        expression = "";
    }
}
