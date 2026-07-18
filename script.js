// Get the display
const display = document.getElementById("display");

// Add numbers and operators
function appendValue(value) {

    // Prevent multiple decimal points in the current number
    if (value === ".") {
        const parts = display.value.split(/[\+\-\*\/]/);
        if (parts[parts.length - 1].includes(".")) {
            return;
        }
    }

    display.value += value;
}

// Clear everything
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate the answer
function calculate() {

    if (display.value === "") return;

    try {

        let result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch {

        display.value = "Error";

    }
}

// Keyboard support
document.addEventListener("keydown", function (event) {

    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        backspace();
    }

    if (key === "Escape") {
        clearDisplay();
    }

});