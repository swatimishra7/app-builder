# SimpleCalculator

## 1. Project Overview

**SimpleCalculator** is a lightweight, browser‑based calculator that performs basic arithmetic operations (addition, subtraction, multiplication, division) with a clean, responsive UI. It is built with plain HTML, CSS, and JavaScript—no frameworks or build tools required. The app demonstrates clean separation of concerns:
- **`index.html`** – markup and UI layout.
- **`styles.css`** – visual styling and responsive breakpoints.
- **`script.js`** – the `Calculator` class and event handling logic.

## 2. Tech Stack

- **HTML5** – structure of the calculator.
- **CSS3** – styling, flexbox layout, and media queries for responsiveness.
- **JavaScript (ES6+)** – core functionality encapsulated in a `Calculator` class.

## 3. Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository‑url>
   cd <repo‑folder>
   ```
2. **Open the application**
   - Locate `index.html` in the project root.
   - Double‑click the file or open it via a browser (`File → Open`), e.g.:
     ```bash
     open index.html   # macOS
     start index.html  # Windows
     ```
3. **No build steps** – the project runs directly in the browser. No npm, webpack, or other tooling is required.

## 4. Usage Guide

### UI Elements
| Element | Description |
|---------|-------------|
| **Display (`.display`)** | Shows the current input and results. |
| **Number Buttons (0‑9)** | Append the corresponding digit to the current entry. |
| **Operator Buttons (+, –, ×, ÷)** | Set the pending operation. |
| **`=` Button** | Calculates the result of the pending operation. |
| **`C` (Clear) Button** | Resets the calculator to its initial state. |
| **`←` (Backspace) Button** | Deletes the last entered character. |

### Button Functions
- Clicking a **number** adds that digit to the display.
- Clicking an **operator** stores the current value, selects the operation, and clears the display for the next operand.
- Pressing **`=`** evaluates the stored operation using the current display value.
- **`C`** clears everything (operand, operator, and display).
- **Backspace** removes the last character; if the display becomes empty, it shows `0`.

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0`‑`9` | Input digit |
| `+`, `-`, `*`, `/` | Select operator ( `*` maps to multiplication, `/` to division ) |
| `Enter` or `=` | Compute result |
| `Backspace` | Delete last character |
| `Escape` | Clear (same as `C`) |

### Error Handling
- Division by **zero** results in the display showing `Error` and disables further input until the user clears the calculator.
- Any unexpected input is ignored; the UI remains stable.

## 5. Development Notes

### File Responsibilities
- **`index.html`** – contains the calculator markup, button layout, and links to `styles.css` and `script.js`.
- **`styles.css`** – defines the visual theme, button styling, and responsive breakpoints.
- **`script.js`** – implements:
  - The `Calculator` class (state management, arithmetic methods, error handling).
  - Event listeners for button clicks and keyboard input.
  - UI update logic.

### Modifying Styles
- To change colors, fonts, or spacing, edit the CSS variables at the top of `styles.css` (e.g., `--bg-color`, `--btn-bg`).
- For layout adjustments, modify the Flexbox/Grid rules in the `.calculator` container.

### `Calculator` Class Overview (in `script.js`)
```js
class Calculator {
  constructor(displayElement) { … }
  clear() { … }
  delete() { … }
  appendNumber(num) { … }
  chooseOperation(op) { … }
  compute() { … }
  updateDisplay() { … }
}
```
- **State**: `currentOperand`, `previousOperand`, `operation`.
- **Methods** handle input validation, operation chaining, and error states.

### Extending Functionality
1. **Add a new operation** (e.g., exponentiation):
   - Extend the `chooseOperation` method to recognize a new operator symbol.
   - Add a case in the `compute` method that performs the calculation.
   - Add a button in `index.html` with the appropriate `data-operator` attribute.
2. **Memory functions** (M+, M-, MR, MC):
   - Introduce a `memory` property in the class.
   - Implement methods to store, recall, add to, and clear memory.
   - Hook these methods to new UI buttons.

## 6. Responsive Design

The calculator adapts to various screen sizes using a single media query:
```css
@media (max-width: 480px) {
  .calculator { width: 100%; padding: 0.5rem; }
  .btn { font-size: 1.2rem; padding: 0.8rem; }
}
```
- **Breakpoints**:
  - **≤ 480px** – larger buttons and full‑width layout for mobile devices.
  - **> 480px** – default desktop layout (fixed width, compact button spacing).

## 7. License

[MIT License](https://opensource.org/licenses/MIT) – *Replace with your preferred license or add a custom notice here.*
