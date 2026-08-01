import type { PythonProject, ProjectTutorial } from '../types/project';

/** Handcrafted tutorials for featured projects */
export const HANDCRAFTED_TUTORIALS: Record<string, ProjectTutorial> = {
  'even_odd.py': {
    overview: 'Learn how Python uses the modulus operator (%) to check if a number is divisible by 2 with no remainder!',
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '📥 Getting User Input',
        explanation: 'We prompt the user to enter a number. `input()` reads text from the console, and `int()` converts that text into a real whole number.',
        vedanshiTip: "💡 Vedanshi's Tip: Always remember to wrap `input()` in `int()` if you want to do math with the answer!",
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
        title: '🔢 The Modulus Check (number % 2 == 0)',
        explanation: 'The `%` (modulus) operator calculates the remainder after division. If `number % 2` is 0, the number divides evenly by 2.',
        vedanshiTip: "💡 Vedanshi's Tip: `7 % 2` leaves a remainder of `1`, so 7 is odd! `8 % 2` leaves `0`, so 8 is even.",
        variables: { number: '7', 'number % 2': '1' }
      },
      {
        stepNumber: 3,
        lineNumber: 9,
        endLineNumber: 11,
        title: '📢 Printing the Result',
        explanation: 'If `number % 2 == 0` is True, Python runs line 9. Otherwise, it jumps to line 11 in the `else` block to print "this is an odd number".',
        vedanshiTip: '💡 Vedanshi\'s Tip: Notice how the code inside `if` and `else` is indented by 4 spaces! Indentation tells Python which code belongs to which block.',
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
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '🔄 The Counting Loop (for number in range(1, 101))',
        explanation: '`range(1, 101)` generates numbers starting at 1 and stopping right before 101 (so 1 through 100).',
        vedanshiTip: "💡 Vedanshi's Tip: `range(a, b)` excludes `b`! So to count up to 100, we must write `range(1, 101)`.",
        variables: { number: '1' }
      },
      {
        stepNumber: 2,
        lineNumber: 7,
        endLineNumber: 8,
        title: '⚡ Checking Multiples of 15 (Fizz Buzz)',
        explanation: 'We check `number % 15 == 0` first! Numbers like 15, 30, and 45 are divisible by both 3 and 5.',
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
        title: '🍋 Checking Multiples of 5 or 3 (elif)',
        explanation: '`elif` stands for "else if". If line 7 was False, Python checks if the number is divisible by 5 (Buzz) or 3 (Fizz).',
        variables: { number: '5', 'number % 5': '0' }
      },
      {
        stepNumber: 4,
        lineNumber: 13,
        endLineNumber: 14,
        title: '🔢 Printing Normal Numbers (else)',
        explanation: 'If the number is neither a multiple of 3 nor 5, the `else:` block prints the plain number.',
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
    steps: [
      {
        stepNumber: 1,
        lineNumber: 6,
        title: '🎲 Importing the Random Module',
        explanation: '`import random` loads Python\'s built-in random numbers module, allowing the computer to make unpredictable moves.',
        vedanshiTip: "💡 Vedanshi's Tip: `import` lets you bring super powers into your code without writing them from scratch!"
      },
      {
        stepNumber: 2,
        lineNumber: 7,
        endLineNumber: 8,
        title: '🎮 Player Choice & Computer Roll',
        explanation: 'The user enters 0 (Rock), 1 (Paper), or 2 (Scissors). `random.randint(0, 2)` generates a random integer 0, 1, or 2 for the computer.',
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
        title: '🪨 Evaluating Player Choice: Rock (0)',
        explanation: 'If player chose Rock (0), Python displays the Rock ASCII art, then compares `computer` value to decide Draw (0), Computer Paper wins (1), or Player Scissors loses (2).',
        vedanshiTip: "💡 Vedanshi's Tip: Multi-line strings in Python start and end with triple quotes `'''`!",
        variables: { user: '0 (Rock)', computer: '0 (Rock)', outcome: 'Draw' }
      },
      {
        stepNumber: 4,
        lineNumber: 62,
        endLineNumber: 164,
        title: '📄 ✂️ Paper (1) & Scissors (2) Logic Branches',
        explanation: '`elif user == 1:` and `if user == 2:` handle when player selects Paper or Scissors with matching computer outcomes.',
        quiz: {
          question: 'In this game, if player chooses 1 (Paper) and computer chooses 0 (Rock), who wins?',
          options: ['Computer wins', 'Player wins', 'It is a draw'],
          correctIndex: 1,
          explanation: 'Paper covers Rock! So player wins!'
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

  // Generate dynamic steps based on parsing the lines of code
  const lines = project.source.split('\n');
  const steps = [];
  let stepNumber = 1;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    // Skip blank lines or docstrings
    if (!line || line.startsWith('"""') || line.startsWith("'''") || line.startsWith('#')) {
      continue;
    }

    const lineNumber = i + 1;

    if (line.startsWith('import ') || line.startsWith('from ')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `📦 Importing Library: ${line.split(' ')[1]}`,
        explanation: `This line imports external Python features (${line.split(' ')[1]}) so we can use extra helper tools in our program.`,
        vedanshiTip: "💡 Vedanshi's Tip: Python comes with standard modules like `random` and `math` that make coding much faster!"
      });
    } else if (line.includes('input(')) {
      const varName = line.split('=')[0]?.trim() || 'user_input';
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `📥 Asking User for Input (${varName})`,
        explanation: `Python pauses and asks the visitor to type something into the console, saving the answer into variable \`${varName}\`.`,
        vedanshiTip: "💡 Vedanshi's Tip: `input()` always receives text strings! Wrap it in `int()` or `float()` if you need numbers.",
        variables: { [varName]: '"user answer"' }
      });
    } else if (line.startsWith('for ') || line.startsWith('while ')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `🔄 Loop Execution (${line.split(' ')[0]})`,
        explanation: `This line starts a \`${line.split(' ')[0]}\` loop! The code indented underneath will repeat until the condition ends.`,
        vedanshiTip: "💡 Vedanshi's Tip: Loops save you from repeating lines over and over manually!"
      });
    } else if (line.startsWith('if ') || line.startsWith('elif ')) {
      const condition = line.replace(/^(if|elif)\s+/, '').replace(/:$/, '');
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `⚡ Decision Condition (${condition})`,
        explanation: `Python evaluates if \`${condition}\` is True or False. If True, it executes the indented code block below.`,
        variables: { condition: 'True / False' }
      });
    } else if (line.startsWith('else:')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: '🔀 Fallback Option (else)',
        explanation: 'If none of the previous `if` or `elif` conditions were True, Python runs the code in this `else` block.'
      });
    } else if (line.startsWith('def ')) {
      const funcName = line.split(' ')[1]?.split('(')[0] || 'function';
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: `🛠️ Defining Function (${funcName})`,
        explanation: `\`def ${funcName}\` creates a reusable block of code that we can call whenever we need it!`,
        vedanshiTip: "💡 Vedanshi's Tip: Functions keep your code clean and organized!"
      });
    } else if (line.startsWith('print(')) {
      steps.push({
        stepNumber: stepNumber++,
        lineNumber,
        title: '📢 Printing to Console',
        explanation: '`print(...)` displays text or calculation outputs on the screen terminal for the user to see.'
      });
    } else if (line.includes('=') && !line.includes('==') && !line.includes('!=') && !line.includes('<=') && !line.includes('>=')) {
      const [varName, expr] = line.split('=').map(s => s.trim());
      if (varName && expr && steps.length < 8) {
        steps.push({
          stepNumber: stepNumber++,
          lineNumber,
          title: `💾 Variable Assignment (${varName})`,
          explanation: `Python evaluates \`${expr}\` and stores the resulting value in variable \`${varName}\`.`,
          variables: { [varName]: expr }
        });
      }
    }
  }

  // Fallback if no specific lines matched
  if (steps.length === 0) {
    steps.push({
      stepNumber: 1,
      lineNumber: 1,
      title: '🚀 Program Execution Start',
      explanation: `This Python script contains ${lines.length} lines of code. Click any line in the code view to inspect it!`,
      vedanshiTip: "💡 Vedanshi's Tip: Press 'Run Program' on the right to see this script in action!"
    });
  }

  return {
    overview: project.description || `Interactive tutorial step-by-step tour for ${project.title}.`,
    steps
  };
}
