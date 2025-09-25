# Project Documentation

## Project Overview
A simple web-based calculator built with **HTML**, **CSS**, and **JavaScript**. It provides basic arithmetic operations, a clear interface, and supports both mouse clicks and keyboard input.

## Tech Stack
- **HTML** – Structure of the calculator UI.
- **CSS** – Styling and responsive layout.
- **JavaScript** – Core calculator logic, event handling, and keyboard support.

## Features
- Basic arithmetic: addition, subtraction, multiplication, division.
- Decimal point support.
- Clear (C) and All Clear (AC) functionality.
- Keyboard input for numbers, operators, Enter (equals), and Escape (clear).
- Responsive design that works on desktop and mobile devices.
- Accessible markup with appropriate ARIA roles and labels.

## Getting Started
1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd <repo-directory>
   ```
2. **Open the application**
   - Simply open `index.html` in a web browser. No build steps or package managers are required.

## Usage
- **Mouse Interaction**: Click the calculator buttons to input numbers and operations.
- **Keyboard Interaction**:
  - Numbers `0-9` and `.` (decimal) input digits.
  - `+`, `-`, `*`, `/` for addition, subtraction, multiplication, and division.
  - `Enter` or `=` to evaluate the expression.
  - `Escape` or `C` to clear the current entry (or all entries with `AC`).
- **Button Descriptions**:
  - `C` – Clear the current entry.
  - `AC` – Reset the calculator completely.
  - `±` – Toggle sign of the current number.
  - `%` – Percentage operation (interpreted as dividing by 100).
  - `÷`, `×`, `-`, `+` – Arithmetic operators.
  - `=` – Compute the result.

## Development Notes
- **File Structure**
  - `index.html` – Markup for the calculator UI.
  - `styles.css` – Styling, layout, and responsive rules.
  - `script.js` – JavaScript handling UI updates, calculation logic, and keyboard events.
- **UI Editing** – Modify the HTML in `index.html` to add/remove buttons or change layout.
- **Styling** – Adjust visual aspects in `styles.css`. Media queries are used for responsiveness.
- **Logic** – Core calculation functions reside in `script.js`. The main functions are:
  - `updateDisplay(value)` – Refreshes the calculator screen.
  - `appendNumber(num)` – Handles digit and decimal entry.
  - `chooseOperation(op)` – Stores the selected operator.
  - `compute()` – Performs the calculation based on stored values.
  - `clear()` / `clearAll()` – Reset functions.

## Responsive Design
- The calculator scales using flexible widths and media queries.
- On narrow screens (≤ 600 px) button fonts and paddings shrink for better fit.
- Touch-friendly button sizes ensure usability on mobile devices.

## Accessibility Considerations
- Semantic HTML elements (`<button>`) with clear `aria-label` attributes.
- Keyboard navigation is fully supported.
- High‑contrast color scheme in `styles.css` for visual clarity.
- Focus outlines are retained for users navigating via keyboard or assistive technologies.

## License
This project is licensed under the MIT License. See the `LICENSE` file for details.
