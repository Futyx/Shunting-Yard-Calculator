# ⚛️ Shunting-Yard-Calculator: Advanced JavaScript Expression Parser

This project is a fully functional calculator built with plain JavaScript, HTML, and CSS. Unlike basic calculators that rely on the JavaScript built-in eval() function, **Shunting-Yard-Calculator** uses advanced computer science algorithms to correctly process and solve complex mathematical expressions with proper operator precedence and parentheses.

---

## 🌟 Key Features

- **Correct Operator Precedence:** Solves expressions like `2 + 3 * 4` by performing multiplication first.
- **Full Parenthesis Support:** Handles complex grouping logic, e.g., `5 * (6 + 7)`.
- **Clean Architecture:** Built on the established principles of compiler design.
- **Divide-by-Zero Handling:** Includes custom error management for mathematical edge cases.

---

## 🧠 Technical Core: The Algorithm Pipeline

The calculator's reliability stems from a three-stage pipeline that processes the raw input string:

### 1. Tokenization

The input string (`"5 * (6 + 7)"`) is converted into a structured array of individual elements (tokens).

- **Result:** `[5, '*', '(', 6, '+', 7, ')']`

### 2. Shunting-Yard Algorithm (RPN Conversion)

This is the most critical step. The algorithm uses an **Operator Stack** to enforce mathematical precedence and converts the expression from standard infix notation (where operators are between operands) to **Reverse Polish Notation (RPN)**.

- **Result:** `[5, 6, 7, +, *]` (The RPN ensures addition is performed before multiplication).

### 3. RPN Solver

The RPN array is then solved sequentially using an **Operand Stack**. Numbers are pushed onto the stack, and when an operator is encountered, the last two numbers are popped, calculated, and the result is pushed back onto the stack.

- **Final Calculation:** `(5) * (6 + 7) = 65`

---

## 🚀 Getting Started

To run this project locally, simply follow these steps:

### Prerequisites

You only need a modern web browser (Chrome, Firefox, Edge, etc.).

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/Futyx/Shunting-Yard-Calculator.git](https://github.com/Futyx/Shunting-Yard-Calculator.git)
    ```
2.  **Navigate to the Directory:**
    ```bash
    cd Stack-Calc
    ```
3.  **Open the Application:**
    Open the `index.html` file directly in your web browser.

---


## 🚀 Live Demo

[![Live Demo](https://img.shields.io/badge/Launch%20Demo-555555?style=for-the-badge&logo=github)](https://futyx.github.io/Shunting-Yard-Calculator/)

---

## 🤝 Contributing

We welcome contributions, bug reports, and suggestions! If you find an issue or have an idea for a new feature, please open an **Issue** or submit a **Pull Request**.

1.  Fork the repository.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

**Built with ❤️ and Vanilla JavaScript**
