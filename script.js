
const temperature = document.getElementById("temperature");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const result = document.getElementById("result");
const resultLabel = document.getElementById("resultLabel");
const error = document.getElementById("error");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const resetBtn = document.getElementById("resetBtn");
const themeBtn = document.getElementById("themeBtn");


// Convert everything to Celsius first
function toCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value - 32) * 5 / 9;
    }

    if (unit === "K") {
        return value - 273.15;
    }
}


// Convert Celsius into selected unit
function fromCelsius(value, unit) {

    if (unit === "C") {
        return value;
    }

    if (unit === "F") {
        return (value * 9 / 5) + 32;
    }

    if (unit === "K") {
        return value + 273.15;
    }
}


// Main conversion
convertBtn.addEventListener("click", function () {

    const value = parseFloat(temperature.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    error.textContent = "";

    if (temperature.value.trim() === "" || !Number.isFinite(value)) {
        error.textContent = "Please enter a valid temperature.";
        return;
    }

    if (from === "K" && value < 0) {
        error.textContent = "Kelvin cannot be below 0.";
        return;
    }

    if (from === "C" && value < -273.15) {
        error.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    if (from === "F" && value < -459.67) {
        error.textContent = "Temperature cannot be below absolute zero.";
        return;
    }

    const celsius = toCelsius(value, from);
    const converted = fromCelsius(celsius, to);

    result.textContent = converted.toFixed(2) +
        " " + getSymbol(to);

    resultLabel.textContent =
        value + " " + getSymbol(from) +
        " converted to " + getName(to);

});


// Get unit symbol
function getSymbol(unit) {
    if (unit === "C") return "°C";
    if (unit === "F") return "°F";
    return "K";
}


// Get unit name
function getName(unit) {
    if (unit === "C") return "Celsius";
    if (unit === "F") return "Fahrenheit";
    return "Kelvin";
}


// Swap units
swapBtn.addEventListener("click", function () {

    const temp = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temp;

    convertBtn.click();
});


// Reset
resetBtn.addEventListener("click", function () {

    temperature.value = "";
    fromUnit.value = "C";
    toUnit.value = "F";

    result.textContent = "--";
    resultLabel.textContent = "Your result will appear here";
    error.textContent = "";
});


// Dark / Light theme
themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
});


// Press Enter to convert
temperature.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        convertBtn.click();
    }
});
