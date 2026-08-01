import type { PythonProject, ProjectTutorial, AlgorithmOverview } from '../types/project';

/** Handcrafted tutorials for featured projects */
export const HANDCRAFTED_TUTORIALS: Record<string, ProjectTutorial> = {
  'even_odd.py': {
    overview: 'Learn how Python uses the modulus operator (%) to check if a number is divisible by 2 with no remainder!',
    algorithm: {
      title: '🧠 Algorithm Strategy: Parity Check via Modulo Division',
      strategy: 'To determine if a whole number N is even or odd, the algorithm calculates the division remainder when N is divided by 2. If the remainder is 0, N is even; if the remainder is 1, N is odd.',
      stepsSummary: [
        '1. Input: Read integer number N from user.',
        '2. Calculation: Compute remainder R = N % 2.',
        '3. Decision: If R == 0, classify as EVEN. Otherwise, classify as ODD.'
      ],
      keyConcept: 'Modulo Arithmetic (N % 2)',
      timeComplexity: 'O(1) - Instant computation'
    },
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '📥 Step 1 (Input): Getting User Number',
        explanation: 'Algorithm Phase 1: We prompt the user for an integer number. `input()` reads text, and `int()` parses it into a numerical value for division.',
        vedanshiTip: "💡 Vedanshi's Tip: Always convert `input()` to `int()` if you plan to do remainder arithmetic!",
        variables: { number: '7 (example)' },
        quiz: {
          question: 'What happens if you type "hello" instead of a number?',
          options: [
            'Python automatically converts it to 0',
            'Python raises a ValueError because "hello" is not a whole number',
            'Python treats it as an even number'
          ],
          correctIndex: 1,
          explanation: '`int("hello")` fails because Python cannot turn alphabet letters into integers.'
        }
      },
      {
        stepNumber: 2,
        lineNumber: 8,
        title: '🔢 Step 2 (Algorithm Core): Modulo Division (number % 2 == 0)',
        explanation: 'Algorithm Phase 2: The `%` operator computes the remainder after integer division. If `7 % 2` gives 1, 7 is odd! If `8 % 2` gives 0, 8 is even.',
        vedanshiTip: "💡 Vedanshi's Tip: `7 % 2` leaves a remainder of `1`, so 7 is odd! `8 % 2` leaves `0`, so 8 is even.",
        variables: { number: '7', 'number % 2': '1' }
      },
      {
        stepNumber: 3,
        lineNumber: 9,
        endLineNumber: 11,
        title: '📢 Step 3 (Output): Conditional Branch Result',
        explanation: 'Algorithm Phase 3: Based on the true/false result of line 8, the program executes the matching branch to display the final answer.',
        vedanshiTip: '💡 Vedanshi\'s Tip: Indentation defines code blocks in Python! Notice the 4 spaces inside `if` and `else`.',
        variables: { number: '7', result: '"this is an odd number"' },
        quiz: {
          question: 'What remainder does `15 % 2` return in Python?',
          options: ['0', '1', '7.5'],
          correctIndex: 1,
          explanation: '15 divided by 2 is 7 with a remainder of 1. Since 1 != 0, 15 is odd!'
        }
      }
    ]
  },
  'fizz_buzz_game.py': {
    overview: 'Master loops and conditional logic with the world-famous Fizz Buzz programming challenge!',
    algorithm: {
      title: '🧠 Algorithm Strategy: Compound Divisibility Filter',
      strategy: 'Iterate numbers from 1 to 100. Evaluate divisibility using least common multiples (15 = 3 × 5). We MUST test N % 15 == 0 first so numbers divisible by both 3 and 5 are handled before single-factor conditions exit early.',
      stepsSummary: [
        '1. Loop: Counter N steps from 1 to 100.',
        '2. Priority Check 1: If N % 15 == 0 (both 3 & 5) ➔ Print "Fizz Buzz".',
        '3. Priority Check 2: Else if N % 5 == 0 ➔ Print "Buzz".',
        '4. Priority Check 3: Else if N % 3 == 0 ➔ Print "Fizz".',
        '5. Fallback: Else ➔ Print N.'
      ],
      keyConcept: 'Order of Condition Evaluation & LCM Filtering',
      timeComplexity: 'O(N) - Linear 100 steps'
    },
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '🔄 Step 1 (Looping): Counting 1 to 100',
        explanation: 'Algorithm Phase 1: `range(1, 101)` creates a sequence from 1 to 100, driving the loop step-by-step.',
        vedanshiTip: "💡 Vedanshi's Tip: `range(a, b)` excludes `b`! To include 100, write `range(1, 101)`.",
        variables: { number: '1' }
      },
      {
        stepNumber: 2,
        lineNumber: 7,
        endLineNumber: 8,
        title: '⚡ Step 2 (Priority Check): Both 3 and 5 (N % 15 == 0)',
        explanation: 'Algorithm Strategy: 15 is the least common multiple of 3 and 5. Testing 15 first prevents 15 from being incorrectly claimed by `% 3` or `% 5` alone.',
        vedanshiTip: "💡 Vedanshi's Tip: ORDER MATTERS! If we checked `% 3` first, 15 would print 'Fizz' instead of 'Fizz Buzz'!",
        variables: { number: '15', 'number % 15': '0' },
        quiz: {
          question: 'Why do we check `% 15 == 0` before `% 3` or `% 5`?',
          options: [
            'Because 15 is a bigger number',
            'To catch numbers divisible by BOTH 3 and 5 first',
            'It is required by Python syntax'
          ],
          correctIndex: 1,
          explanation: 'If a number like 15 hits `% 3` first, it would exit the if-else chain early without printing "Fizz Buzz".'
        }
      },
      {
        stepNumber: 3,
        lineNumber: 9,
        endLineNumber: 12,
        title: '🍋 Step 3 (Secondary Checks): Individual Divisors (elif % 5 / % 3)',
        explanation: 'Algorithm Phase 3: If not divisible by 15, we check individual factors 5 ("Buzz") and 3 ("Fizz").',
        variables: { number: '5', 'number % 5': '0' }
      },
      {
        stepNumber: 4,
        lineNumber: 13,
        endLineNumber: 14,
        title: '🔢 Step 4 (Default Output): Normal Numbers (else)',
        explanation: 'Algorithm Phase 4: Non-multiples of 3 or 5 pass through to the `else` block to print their plain numeric value.',
        variables: { number: '7' },
        quiz: {
          question: 'What will this program print when `number` equals 9?',
          options: ['9', 'Fizz', 'Buzz', 'Fizz Buzz'],
          correctIndex: 1,
          explanation: '9 is divisible by 3 (9 % 3 == 0), so it prints "Fizz".'
        }
      }
    ]
  },
  'rock_paper_sissor_game.py': {
    overview: 'Explore conditional branching, random computer choices, and ASCII art in Rock Paper Scissors!',
    algorithm: {
      title: '🧠 Algorithm Strategy: Pseudo-Random State Decision Matrix',
      strategy: 'Map game choices to integers {0: Rock, 1: Paper, 2: Scissors}. Generate an unpredictable computer choice using random integer generation. Compare user choice vs computer choice to determine Win, Lose, or Draw.',
      stepsSummary: [
        '1. State Mapping: Define 0 = Rock, 1 = Paper, 2 = Scissors.',
        '2. User Choice: Read player choice (0, 1, or 2).',
        '3. Computer Roll: Generate computer = random.randint(0, 2).',
        '4. Outcome Matrix: Compare (Rock beats Scissors, Paper beats Rock, Scissors beats Paper).'
      ],
      keyConcept: 'Numeric State Encoding & Random Roll Simulation',
      timeComplexity: 'O(1) - Constant time decision'
    },
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '🎲 Step 1 (Setup): Importing Random Generator',
        explanation: 'Algorithm Phase 1: `import random` loads Python\'s pseudo-random number generator for computer choices.',
        vedanshiTip: "💡 Vedanshi's Tip: `import` brings built-in tools into your code without re-inventing them!"
      },
      {
        stepNumber: 2,
        lineNumber: 7,
        endLineNumber: 8,
        title: '🎮 Step 2 (State Input): User Pick & Computer Roll',
        explanation: 'Algorithm Phase 2: User choice is read into `user`, and `random.randint(0, 2)` rolls `computer` (0, 1, or 2).',
        variables: { user: '0 (Rock)', computer: '1 (Paper)' },
        quiz: {
          question: 'What values can `random.randint(0, 2)` produce?',
          options: ['0 or 1 only', '0, 1, or 2', 'Any number between 0 and 2.0'],
          correctIndex: 1,
          explanation: '`randint(a, b)` includes both endpoint integers `a` and `b`.'
        }
      },
      {
        stepNumber: 3,
        lineNumber: 10,
        endLineNumber: 57,
        title: '🪨 Step 3 (Evaluation): Rock Branch Logic',
        explanation: 'Algorithm Phase 3: If `user == 0` (Rock), render Rock ASCII graphic, then compare against computer choice (0 = Draw, 1 = Lose, 2 = Win).',
        vedanshiTip: "💡 Vedanshi's Tip: Multi-line ASCII art in Python uses triple quotes `'''`!",
        variables: { user: '0 (Rock)', computer: '0 (Rock)', outcome: 'Draw' }
      },
      {
        stepNumber: 4,
        lineNumber: 62,
        endLineNumber: 164,
        title: '📄 ✂️ Step 4 (Complete Matrix): Paper & Scissors Branches',
        explanation: 'Algorithm Phase 4: `elif user == 1:` and `if user == 2:` complete the remaining outcome combinations.',
        quiz: {
          question: 'In this game, if player chooses 1 (Paper) and computer chooses 0 (Rock), who wins?',
          options: ['Computer wins', 'Player wins', 'It is a draw'],
          correctIndex: 1,
          explanation: 'Paper covers Rock! So player wins!'
        }
      }
    ]
  },
  'prime_number_cheacker.py': {
    overview: 'A mathematical utility that checks whether any given number is a prime number.',
    algorithm: {
      title: '🧠 Algorithm Strategy: Square-Root Bound Trial Division (O(√N))',
      strategy: 'A prime number has no divisors except 1 and itself. To test if N is prime, we do not need to check all numbers up to N! We only test potential factors up to √N. If N has a factor larger than √N, it must pair with a smaller factor below √N.',
      stepsSummary: [
        '1. Input: Read target number N.',
        '2. Bound Optimization: Compute limit = floor(sqrt(N)).',
        '3. Factor Loop: Check if N % i == 0 for i from 2 to limit.',
        '4. Early Exit: If any factor divides N evenly ➔ Mark composite and break loop.',
        '5. Result: If no factors found ➔ N is Prime.'
      ],
      keyConcept: 'Square-Root Optimization in Trial Division',
      timeComplexity: 'O(√N) - Optimized mathematical loop'
    },
    steps: [
      {
        stepNumber: 1,
        lineNumber: 10,
        title: '📐 Step 1 (Optimization): Calculating Square Root Limit',
        explanation: 'Algorithm Optimization: `root_n = int(math.sqrt(number))` sets the search ceiling to √N. Testing beyond √N is mathematically redundant!',
        vedanshiTip: "💡 Vedanshi's Tip: Checking up to √N reduces a 1,000,000 loop to just 1,000 iterations!",
        variables: { number: '37', root_n: '6' }
      },
      {
        stepNumber: 2,
        lineNumber: 11,
        endLineNumber: 15,
        title: '🔄 Step 2 (Factor Search): Testing Divisibility',
        explanation: 'Algorithm Core: Loop `i` from 2 to `root_n`. If `number % i == 0`, `i` is a factor, so `prime_flag = False` and `break` exits immediately.',
        variables: { number: '37', i: '2', '37 % 2': '1' }
      },
      {
        stepNumber: 3,
        lineNumber: 17,
        endLineNumber: 20,
        title: '📢 Step 3 (Classification): Announcing Prime Status',
        explanation: 'Algorithm Output: If `prime_flag` remains `True` after the loop, no factors exist, confirming the number is PRIME.',
        variables: { number: '37', result: '"prime number"' },
        quiz: {
          question: 'Why do we stop checking factors at √N instead of N?',
          options: [
            'Because factors larger than √N must pair with a factor smaller than √N',
            'Because Python cannot calculate past √N',
            'It is just an approximation'
          ],
          correctIndex: 0,
          explanation: 'If N = A × B, both A and B cannot be larger than √N. Thus at least one factor must be ≤ √N.'
        }
      }
    ]
  }
};

/** Generate a dynamic tutorial breakdown for any Python project */
export function getProjectTutorial(project: PythonProject): ProjectTutorial {
  const filename = project.filename || project.relativePath?.split('/').pop() || '';
  
  if (HANDCRAFTED_TUTORIALS[filename]) {
    return HANDCRAFTED_TUTORIALS[filename];
  }

  // Generate dynamic algorithm breakdown based on code features
  const lines = project.source.split('\n');
  const hasLoop = project.source.includes('for ') || project.source.includes('while ');
  const hasCondition = project.source.includes('if ');
  const hasInput = project.source.includes('input(');
  const hasRandom = project.source.includes('random');

  const defaultAlgorithm: AlgorithmOverview = {
    title: `🧠 Algorithm Strategy: ${project.title}`,
    strategy: `This program processes input parameters, executes conditional logic, and displays computed outputs.`,
    stepsSummary: [
      hasInput ? '1. Input Phase: Accept parameters from user.' : '1. Initialization: Set up initial variables.',
      hasCondition ? '2. Logic Branching: Evaluate conditions (if / else).' : '2. Execution: Run calculations.',
      hasLoop ? '3. Iteration: Repeat operations in a loop.' : '3. Output: Display final result.'
    ],
    keyConcept: hasRandom ? 'Stochastic / Random Simulation' : (hasLoop ? 'Iterative Algorithm' : 'Sequential Branching')
  };

  const steps = [];
  let stepNumber = 1;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line || line.startsWith('"""') || line.startsWith("'''") || line.startsWith('#')) {
      continue;
    }

    const lineNumber = i + 1;

    if (line.startsWith('import ') || line.startsWith('from ')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `📦 Step ${stepNumber - 1} (Setup): Importing ${line.split(' ')[1]}`,
        explanation: `Algorithm Phase: Load external helper modules (${line.split(' ')[1]}) required for specialized calculations or random number generation.`,
        vedanshiTip: "💡 Vedanshi's Tip: Standard modules like `random` and `math` save you from writing complex formulas by hand!"
      });
    } else if (line.includes('input(')) {
      const varName = line.split('=')[0]?.trim() || 'user_input';
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `📥 Step ${stepNumber - 1} (Input): Reading ${varName}`,
        explanation: `Algorithm Phase: Pause execution to receive input data from user, saving it into variable \`${varName}\`.`,
        vedanshiTip: "💡 Vedanshi's Tip: Always convert `input()` to `int()` or `float()` if doing numerical calculations!",
        variables: { [varName]: '"user answer"' }
      });
    } else if (line.startsWith('for ') || line.startsWith('while ')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `🔄 Step ${stepNumber - 1} (Looping): ${line.split(' ')[0]} Loop`,
        explanation: `Algorithm Strategy: Repeat operations inside the loop body for each iteration until the boundary condition terminates.`,
        vedanshiTip: "💡 Vedanshi's Tip: Loops allow algorithms to process thousands of items automatically!"
      });
    } else if (line.startsWith('if ') || line.startsWith('elif ')) {
      const condition = line.replace(/^(if|elif)\s+/, '').replace(/:$/, '');
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `⚡ Step ${stepNumber - 1} (Decision): ${condition}`,
        explanation: `Algorithm Strategy: Evaluate condition \`${condition}\`. If True, execute the indented code block below.`,
        variables: { condition: 'True / False' }
      });
    } else if (line.startsWith('else:')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `🔀 Step ${stepNumber - 1} (Fallback): else`,
        explanation: 'Algorithm Strategy: If previous conditions were False, execute this fallback branch.'
      });
    } else if (line.startsWith('def ')) {
      const funcName = line.split(' ')[1]?.split('(')[0] || 'function';
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `🛠️ Step ${stepNumber - 1} (Modularization): Function ${funcName}`,
        explanation: `Algorithm Design: Encapsulate logic into reusable function \`${funcName}\` to keep code modular and clean.`,
        vedanshiTip: "💡 Vedanshi's Tip: Functions break big algorithms down into small, easy-to-understand pieces!"
      });
    } else if (line.startsWith('print(')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `📢 Step ${stepNumber - 1} (Output): Print Result`,
        explanation: 'Algorithm Phase: Display computed results or messages on the user console.'
      });
    }
  }

  if (steps.length === 0) {
    steps.push({
      stepNumber: 1,
      lineNumber: 1,
      title: '🚀 Step 1: Program Execution',
      explanation: `This Python script contains ${lines.length} lines of code. Click any line to inspect!`,
      vedanshiTip: "💡 Vedanshi's Tip: Press 'Run Program' to test this script!"
    });
  }

  return {
    overview: project.description || `Interactive tutorial and algorithm tour for ${project.title}.`,
    algorithm: defaultAlgorithm,
    steps
  };
}
