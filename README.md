# 🐍 Vedanshi's Interactive Python Portfolio & Code Tour

A modern, interactive web portfolio built for **Vedanshi (Class 8)** to showcase her Python projects. Visitors can view source code, run Python code directly in the browser via **Pyodide**, and take **Interactive Guided Code Tours** with step-by-step line explanations, dynamic variable watchers, and checkpoint quizzes!

---

## 🌟 Key Features

* **🚀 Browser-Based Python Execution:** Run Python programs directly in the web browser using Pyodide (no installation required for visitors!).
* **🎓 Interactive Line-by-Line Code Tours:**
  * **Step-by-step navigation** (`← Prev`, `Next Step →`) with active glowing line highlights in the editor.
  * **👧‍💻 Vedanshi's Tips:** Personal coding insights and advice attached to key steps.
  * **📦 Dynamic Variable Watcher:** Live virtual memory box displaying variable states as code executes.
  * **❓ Checkpoint Pop-Quizzes:** Interactive 1-question quizzes to test understanding with instant feedback.
  * **🎯 Click-to-Inspect:** Click any line of code directly in the editor to view its explanation.
* **⚡ Automatic Project Discovery & Validation:**
  * Drop any new Python `.py` file into `python-projects/` and the site automatically generates project pages, SEO tags, and dynamic tutorials!
* **🎨 Modern & Responsive UI:** Glassmorphic dark cards, mobile tab navigation, custom terminal, and child-friendly design.

---

## 🛠️ Tech Stack

* **Frontend:** React 19 + TypeScript + Vite 8
* **Routing & Syntax:** `react-router-dom` + `react-syntax-highlighter`
* **Python Runtime:** Pyodide (WebAssembly) with Web Workers & SharedArrayBuffer support
* **Validation & SEO:** Python validation script (`scripts/validate_projects.py`) & SSG pre-rendering (`scripts/prerender.js`)

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Python 3.x](https://www.python.org/)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
This concurrently runs the Vite dev server and watches the `python-projects/` directory for code changes.

### 3. Open in Browser
Visit **[http://localhost:5173/vedanshi/](http://localhost:5173/vedanshi/)** in your web browser.

---

## ➕ How to Add New Python Projects

Adding new programs to Vedanshi's portfolio is super simple!

### Step 1: Add your `.py` file
Place your Python script inside the `python-projects/` directory.

Example: `python-projects/guess_the_number.py`

```python
"""Guess the Number Game
Order: 4

A fun game where the computer picks a secret number and you try to guess it!
"""
import random

secret = random.randint(1, 100)
guess = int(input("Enter your guess (1-100): "))

if guess == secret:
    print("You guessed it!")
else:
    print(f"Wrong! The secret was {secret}")
```

### Step 2: Automatic Processing 🤖
When you save the file:
1. The project validator automatically reads the top docstring (`Title`, `Order`, `Description`).
2. The project is added to the home page gallery.
3. **The Smart Tutorial Engine automatically generates line-by-line step tours** for your code (`input`, `random`, `if/else`, loops, print)!

---

## 🎨 (Optional) Customizing Tutorial Steps & Quizzes

If you want to add **custom step titles**, **personal tips**, or **checkpoint quizzes** to a project:

Open `src/data/tutorials.ts` and add your project to `HANDCRAFTED_TUTORIALS`:

```typescript
export const HANDCRAFTED_TUTORIALS: Record<string, ProjectTutorial> = {
  'guess_the_number.py': {
    overview: 'Learn how to generate random secret numbers and compare user guesses!',
    steps: [
      {
        stepNumber: 1,
        lineNumber: 7,
        title: '🎲 Picking a Secret Number',
        explanation: 'random.randint(1, 100) selects a secret number between 1 and 100.',
        vedanshiTip: "💡 Vedanshi's Tip: Use random numbers to make your games exciting every time!",
        variables: { secret: '42' },
        quiz: {
          question: 'What numbers can random.randint(1, 100) pick?',
          options: ['Only 1 or 100', 'Any whole number from 1 to 100 inclusive', 'Decimal numbers like 42.5'],
          correctIndex: 1,
          explanation: 'randint includes both endpoints 1 and 100.'
        }
      }
    ]
  }
};
```

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs dev server & watches Python project files |
| `npm run build` | Validates projects, generates SEO files, compiles TypeScript, and builds production bundle |
| `npm run preview` | Previews the built production site locally |
| `npm run validate` | Runs `scripts/validate_projects.py` to check all Python files |

---

## 📁 Project Structure

```text
vedanshi-website/
├── python-projects/          # Source Python (.py) files
├── scripts/                  # Validator, SEO generator & SSG prerender scripts
├── src/
│   ├── components/
│   │   ├── CodeViewer.tsx    # Code editor with glowing active line highlight
│   │   ├── TutorialPanel.tsx # Step-by-step tour, tips, variable watcher & quizzes
│   │   ├── Terminal.tsx      # Interactive Pyodide output terminal
│   │   └── RunControls.tsx   # Run, Stop & Clear controls
│   ├── data/
│   │   └── tutorials.ts      # Handcrafted tutorials & automatic fallback engine
│   ├── pages/
│   │   ├── Home.tsx          # Gallery page
│   │   └── ProjectDetails.tsx# Code execution & tutorial workspace
│   ├── types/
│   │   └── project.ts        # TypeScript definitions for projects & tutorials
│   └── App.tsx               # Main app router
├── package.json
└── README.md
```

---

Made with ❤️ for **Vedanshi** • Class 8 🐍
