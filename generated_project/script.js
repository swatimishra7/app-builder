// script.js
// Calculator logic and UI interaction layer

// Define constants for DOM elements
const display = document.getElementById('display');
// Select all calculator buttons. The HTML does not include the .calc-button class,
// so we select all buttons inside the calculator and add the class for styling.
const buttons = document.querySelectorAll('#calculator button');
buttons.forEach(btn => btn.classList.add('calc-button'));

/**
 * Calculator class encapsulating all calculator state and behavior.
 */
class Calculator {
  constructor() {
    /** @type {string} */
    this.currentInput = '';
    /** @type {number|null} */
    this.previousValue = null;
    /** @type {string|null} */
    this.operator = null;
    /** @type {boolean} */
    this.shouldResetDisplay = false;
    this.updateDisplay();
  }

  /** Append a digit (0‑9) to the current input */
  appendDigit(digit) {
    if (this.shouldResetDisplay) {
      this.currentInput = '';
      this.shouldResetDisplay = false;
    }
    // Prevent leading zeros like "00" unless after a decimal point
    if (this.currentInput === '0' && digit === '0') return;
    if (this.currentInput === '0' && digit !== '0' && !this.currentInput.includes('.')) {
      this.currentInput = digit; // replace leading zero
    } else {
      this.currentInput += digit;
    }
    this.updateDisplay();
  }

  /** Append a decimal point if not already present */
  appendDecimal() {
    if (this.shouldResetDisplay) {
      this.currentInput = '0';
      this.shouldResetDisplay = false;
    }
    if (!this.currentInput.includes('.')) {
      if (this.currentInput === '' || this.currentInput === null) {
        this.currentInput = '0.';
      } else {
        this.currentInput += '.';
      }
      this.updateDisplay();
    }
  }

  /** Store operator and prepare for next operand */
  setOperator(op) {
    if (this.currentInput === '' && this.previousValue === null) {
      // No number entered yet – ignore
      return;
    }
    if (this.previousValue === null) {
      this.previousValue = parseFloat(this.currentInput);
    } else if (!this.shouldResetDisplay) {
      // If an operator is pressed after entering second operand, compute intermediate result
      this.compute();
      this.previousValue = parseFloat(this.currentInput);
    }
    this.operator = op;
    this.shouldResetDisplay = true;
  }

  /** Perform calculation based on stored operator */
  compute() {
    if (this.operator === null || this.previousValue === null) {
      return;
    }
    const current = parseFloat(this.currentInput);
    let result;
    switch (this.operator) {
      case '+':
        result = this.previousValue + current;
        break;
      case '-':
        result = this.previousValue - current;
        break;
      case '*':
        result = this.previousValue * current;
        break;
      case '/':
        if (current === 0) {
          result = 'Error';
        } else {
          result = this.previousValue / current;
        }
        break;
      default:
        return;
    }
    // Handle result formatting – avoid long floating point tails
    if (typeof result === 'number') {
      result = parseFloat(result.toPrecision(12));
    }
    this.currentInput = String(result);
    this.previousValue = null;
    this.operator = null;
    this.shouldResetDisplay = true;
    this.updateDisplay();
  }

  /** Reset calculator to its initial state */
  clear() {
    this.currentInput = '';
    this.previousValue = null;
    this.operator = null;
    this.shouldResetDisplay = false;
    this.updateDisplay();
  }

  /** Remove the last character from current input */
  backspace() {
    if (this.shouldResetDisplay) {
      this.currentInput = '';
      this.shouldResetDisplay = false;
    }
    this.currentInput = this.currentInput.slice(0, -1);
    this.updateDisplay();
  }

  /** Write the current input to the display element */
  updateDisplay() {
    // Show a zero when the input is empty for better UX
    display.textContent = this.currentInput === '' ? '0' : this.currentInput;
  }

  /** Handle click events from calculator buttons */
  handleButtonClick(event) {
    const btn = event.target;
    const action = btn.dataset.action;
    if (!action) return; // ignore clicks that aren't on a calculator button

    switch (action) {
      case 'digit':
        this.appendDigit(btn.dataset.digit);
        break;
      case 'decimal':
        this.appendDecimal();
        break;
      case 'operator':
        this.setOperator(btn.dataset.operator);
        break;
      case 'equals':
        this.compute();
        break;
      case 'clear':
        this.clear();
        break;
      case 'backspace':
        this.backspace();
        break;
      default:
        // No other actions defined
        break;
    }
  }

  /** Handle keyboard input */
  handleKeyPress(event) {
    const key = event.key;
    if (/[0-9]/.test(key)) {
      this.appendDigit(key);
      return;
    }
    if (key === '.' || key === ',') {
      this.appendDecimal();
      return;
    }
    if (key === '+' || key === '-' || key === '*' || key === '/' ) {
      this.setOperator(key);
      return;
    }
    if (key === 'Enter' || key === '=') {
      event.preventDefault(); // prevent form submission if any
      this.compute();
      return;
    }
    if (key === 'Backspace') {
      this.backspace();
      return;
    }
    if (key === 'Delete') {
      this.clear();
      return;
    }
    if (key === 'Escape') {
      this.clear();
      return;
    }
  }
}

// Instantiate a single Calculator object
const calculator = new Calculator();

// Bind button click listeners
buttons.forEach(btn => {
  btn.addEventListener('click', calculator.handleButtonClick.bind(calculator));
});

// Bind keyboard listener
document.addEventListener('keydown', calculator.handleKeyPress.bind(calculator));

// Expose Calculator class for potential future testing
window.Calculator = Calculator;
