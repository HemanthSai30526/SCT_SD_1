// Temperature conversion functions. Each returns a number.
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

function celsiusToKelvin(celsius) {
  return celsius + 273.15;
}

function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function fahrenheitToKelvin(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9 + 273.15;
}

function kelvinToCelsius(kelvin) {
  return kelvin - 273.15;
}

function kelvinToFahrenheit(kelvin) {
  return ((kelvin - 273.15) * 9) / 5 + 32;
}

// Format output with 2 decimal places.
function formatTemperature(value) {
  return value.toFixed(2);
}

// Validate user input and return an object with validity details.
function validateInput(rawValue, unit) {
  const trimmed = rawValue.trim();

  if (trimmed.length === 0) {
    return { isValid: false, message: 'Temperature input cannot be empty.' };
  }

  const parsed = Number(trimmed);

  if (Number.isNaN(parsed)) {
    return { isValid: false, message: 'Please enter a valid number for temperature.' };
  }

  if (unit === 'kelvin' && parsed < 0) {
    return { isValid: false, message: 'Kelvin cannot be negative. Enter 0 or greater.' };
  }

  return { isValid: true, value: parsed };
}

// Update the displayed results on the page.
function displayResults(celsius, fahrenheit, kelvin) {
  document.getElementById('celsiusResult').textContent = `${formatTemperature(celsius)} °C`;
  document.getElementById('fahrenheitResult').textContent = `${formatTemperature(fahrenheit)} °F`;
  document.getElementById('kelvinResult').textContent = `${formatTemperature(kelvin)} K`;
}

// Clear the converted results and status messages.
function resetDisplay() {
  document.getElementById('celsiusResult').textContent = '—';
  document.getElementById('fahrenheitResult').textContent = '—';
  document.getElementById('kelvinResult').textContent = '—';
  setMessage('', false);
}

// Show a message to the user. If isError is true, show red text.
function setMessage(message, isError = true) {
  const messageBox = document.getElementById('messageBox');
  messageBox.textContent = message;
  messageBox.style.color = isError ? 'var(--danger)' : 'var(--text)';
}

// Add a conversion result to the history list.
const conversionHistory = [];

function addToHistory(entry) {
  conversionHistory.unshift(entry);
  const historyList = document.getElementById('historyList');
  historyList.innerHTML = '';

  conversionHistory.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.textContent = item;
    historyList.appendChild(listItem);
  });
}

// Create a downloadable text file from the conversion history.
function downloadHistory() {
  if (conversionHistory.length === 0) {
    setMessage('There is no history to download yet.', true);
    return;
  }

  const formattedHistory = conversionHistory
    .map((entry, index) => `${index + 1}. ${entry}`)
    .join('\r\n');

  const blob = new Blob([formattedHistory], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'temperature_history.txt';
  anchor.click();
  URL.revokeObjectURL(url);

  setMessage('History downloaded successfully.', false);
}

// Handle the conversion action triggered by the button.
function handleConversion() {
  const rawInput = document.getElementById('temperatureInput').value;
  const selectedUnit = document.getElementById('unitSelect').value;

  const validation = validateInput(rawInput, selectedUnit);
  if (!validation.isValid) {
    setMessage(validation.message, true);
    return;
  }

  const inputValue = validation.value;
  let celsius;
  let fahrenheit;
  let kelvin;

  switch (selectedUnit) {
    case 'celsius':
      celsius = inputValue;
      fahrenheit = celsiusToFahrenheit(celsius);
      kelvin = celsiusToKelvin(celsius);
      break;
    case 'fahrenheit':
      fahrenheit = inputValue;
      celsius = fahrenheitToCelsius(fahrenheit);
      kelvin = fahrenheitToKelvin(fahrenheit);
      break;
    case 'kelvin':
      kelvin = inputValue;
      celsius = kelvinToCelsius(kelvin);
      fahrenheit = kelvinToFahrenheit(kelvin);
      break;
    default:
      setMessage('Please choose a valid unit from the menu.', true);
      return;
  }

  displayResults(celsius, fahrenheit, kelvin);
  setMessage('Conversion completed successfully.', false);

  addToHistory(
    `${formatTemperature(inputValue)} ${selectedUnit.charAt(0).toUpperCase() + selectedUnit.slice(1)} → ${formatTemperature(celsius)} °C, ${formatTemperature(fahrenheit)} °F, ${formatTemperature(kelvin)} K`
  );
}

// Reset the form and output fields.
function handleClear() {
  document.getElementById('temperatureInput').value = '';
  document.getElementById('unitSelect').value = 'celsius';
  resetDisplay();
}

// Run a small set of unit tests in the browser console to verify conversion functions.
function runUnitTests() {
  const tests = [
    { func: celsiusToFahrenheit, input: 0, expected: 32 },
    { func: celsiusToKelvin, input: 100, expected: 373.15 },
    { func: fahrenheitToCelsius, input: -40, expected: -40 },
    { func: fahrenheitToKelvin, input: 32, expected: 273.15 },
    { func: kelvinToCelsius, input: 273.15, expected: 0 },
    { func: kelvinToFahrenheit, input: 0, expected: -459.67 },
  ];

  tests.forEach(({ func, input, expected }) => {
    const actual = Number(func(input).toFixed(2));
    console.assert(
      Math.abs(actual - expected) < 0.01,
      `Expected ${func.name}(${input}) to be ${expected}, got ${actual}`
    );
  });

  console.info('Unit tests completed. Check console assertions for any failures.');
}

// Wire up event listeners once the DOM is loaded.
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('convertButton').addEventListener('click', handleConversion);
  document.getElementById('clearButton').addEventListener('click', handleClear);
  document.getElementById('downloadButton').addEventListener('click', downloadHistory);
  resetDisplay();
  runUnitTests();
});
