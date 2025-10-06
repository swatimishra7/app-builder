// script.js
// Core calculator logic and UI integration

// Define constants and state variables
const displayEl = document.getElementById('calc-display');
const buttonsContainer = document.getElementById('calc-buttons');
const historyList = document.getElementById('calc-history').querySelector('ul');
let expression = '';
const history = [];

// Helper functions
function updateDisplay(value) {
  if (displayEl) {
    displayEl.textContent = value;
  }
}

function addToHistory(entry) {
  history.unshift(entry);
  if (history.length > 5) history.pop();
  renderHistory();
}

function renderHistory() {
  if (!historyList) return;
  historyList.innerHTML = history.map(item => `<li>${item}</li>`).join('');
}

function calculate(expr) {
  try {
    const sanitized = expr.replace(/[^0-9.+\-*/]/g, '');
    // Evaluate the sanitized expression safely using Function constructor
    const result = Function('return ' + sanitized)();
    if (!Number.isFinite(result)) throw new Error('Division by zero');
    return result;
  } catch (e) {
    return 'Error';
  }
}

// Button click handler
function handleButtonClick(e) {
  const btn = e.target.closest('button');
  if (!btn) return;
  const action = btn.dataset.action;
  const value = btn.dataset.value;

  switch (action) {
    case 'digit':
    case 'decimal':
      expression += value;
      break;
    case 'operator':
      expression += ` ${value} `;
      break;
    case 'clear':
      expression = '';
      updateDisplay('0');
      return;
    case 'backspace':
      // Trim any trailing spaces then remove the last character
      expression = expression.trimEnd();
      expression = expression.slice(0, -1);
      break;
    case 'equals':
      const result = calculate(expression);
      addToHistory(`${expression} = ${result}`);
      expression = String(result);
      updateDisplay(result);
      return;
    default:
      break;
  }
  updateDisplay(expression || '0');
}

// Attach event listeners
if (buttonsContainer) {
  buttonsContainer.addEventListener('click', handleButtonClick);
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  const keyMap = {
    '0': '0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9',
    '.': '.', '+': '+', '-': '-', '*': '*', '/': '/', 'Enter':'=', 'Backspace':'backspace', 'Escape':'clear'
  };
  if (keyMap[e.key] === undefined) return;

  const tempBtn = document.createElement('button');
  if (/[0-9]/.test(e.key)) {
    tempBtn.dataset.action = 'digit';
    tempBtn.dataset.value = e.key;
  } else if (e.key === '.') {
    tempBtn.dataset.action = 'decimal';
    tempBtn.dataset.value = '.';
  } else if (['+','-','*','/'].includes(e.key)) {
    tempBtn.dataset.action = 'operator';
    tempBtn.dataset.value = e.key;
  } else if (e.key === 'Enter') {
    tempBtn.dataset.action = 'equals';
  } else if (e.key === 'Backspace') {
    tempBtn.dataset.action = 'backspace';
  } else if (e.key === 'Escape') {
    tempBtn.dataset.action = 'clear';
  }

  handleButtonClick({ target: tempBtn });
});

// Initialize display and history
updateDisplay('0');
renderHistory();
