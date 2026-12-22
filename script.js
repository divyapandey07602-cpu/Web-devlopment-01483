/*
    Practical 4 - Unit 4: JavaScript Fundamentals
    Student Name: Divya Pandey | ERP No.: RU-26-01483
    Separate calculation functions, division-by-zero conditional check,
    addEventListener() event binding, and DOM output updates.
*/

const firstNumInput = document.getElementById("firstNum");
const secondNumInput = document.getElementById("secondNum");
const outputCard = document.getElementById("outputCard");
const outputValue = document.getElementById("outputValue");
const outputFormula = document.getElementById("outputFormula");

const btnAdd = document.getElementById("btnAdd");
const btnSub = document.getElementById("btnSub");
const btnMul = document.getElementById("btnMul");
const btnDiv = document.getElementById("btnDiv");
const btnReset = document.getElementById("btnReset");

// Separate functions for each operation
function calculateSum(x, y) {
    return x + y;
}

function calculateDifference(x, y) {
    return x - y;
}

function calculateProduct(x, y) {
    return x * y;
}

function calculateQuotient(x, y) {
    // Conditional check to prevent division by zero
    if (y === 0) {
        return { error: "Error: Division by zero is not allowed!" };
    }
    return x / y;
}

function readInputs() {
    const val1 = firstNumInput.value.trim();
    const val2 = secondNumInput.value.trim();

    if (val1 === "" || val2 === "") {
        displayError("Please enter both numbers.");
        return null;
    }

    const x = Number(val1);
    const y = Number(val2);

    if (Number.isNaN(x) || Number.isNaN(y)) {
        displayError("Please provide valid numbers.");
        return null;
    }

    return { x, y };
}

function formatResult(num) {
    return Number.isInteger(num) ? num.toString() : parseFloat(num.toFixed(6)).toString();
}

function displaySuccess(result, formula) {
    outputCard.classList.remove("err");
    outputCard.classList.add("ok");
    outputValue.textContent = formatResult(result);
    outputFormula.textContent = formula;
}

function displayError(message) {
    outputCard.classList.remove("ok");
    outputCard.classList.add("err");
    outputValue.textContent = message;
    outputFormula.textContent = "";
}

function resetAll() {
    firstNumInput.value = "";
    secondNumInput.value = "";
    outputCard.classList.remove("ok", "err");
    outputValue.textContent = "Enter numbers to calculate";
    outputFormula.textContent = "";
    firstNumInput.focus();
}

// Button click listeners using addEventListener()
btnAdd.addEventListener("click", function () {
    const nums = readInputs();
    if (!nums) return;
    const ans = calculateSum(nums.x, nums.y);
    displaySuccess(ans, `${nums.x} + ${nums.y} = ${formatResult(ans)}`);
});

btnSub.addEventListener("click", function () {
    const nums = readInputs();
    if (!nums) return;
    const ans = calculateDifference(nums.x, nums.y);
    displaySuccess(ans, `${nums.x} − ${nums.y} = ${formatResult(ans)}`);
});

btnMul.addEventListener("click", function () {
    const nums = readInputs();
    if (!nums) return;
    const ans = calculateProduct(nums.x, nums.y);
    displaySuccess(ans, `${nums.x} × ${nums.y} = ${formatResult(ans)}`);
});

btnDiv.addEventListener("click", function () {
    const nums = readInputs();
    if (!nums) return;
    const ans = calculateQuotient(nums.x, nums.y);
    if (typeof ans === "object" && ans.error) {
        displayError(ans.error);
        return;
    }
    displaySuccess(ans, `${nums.x} ÷ ${nums.y} = ${formatResult(ans)}`);
});

btnReset.addEventListener("click", resetAll);
