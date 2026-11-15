import { Unit, Lesson } from "./types";

// ============================================================
// PyLingo Curriculum
// Real Python content, organized as Units > Lessons > Exercises
// ============================================================

const lessonPrintStrings: Lesson = {
  id: "u1-l1",
  title: "Print & Strings",
  unitId: "u1",
  icon: "📝",
  xpReward: 15,
  exercises: [
    {
      id: "u1-l1-e1",
      type: "multiple-choice",
      prompt: "Which function displays text on the screen in Python?",
      options: ["echo()", "print()", "console.log()", "display()"],
      correctIndex: 1,
      explanation:
        "print() is Python's built-in function for writing output to the screen.",
    },
    {
      id: "u1-l1-e2",
      type: "translate",
      prompt: "Write code that prints the word: Hello",
      instruction: "Print exactly: Hello",
      acceptableAnswers: ['print("Hello")', "print('Hello')"],
      expectedOutput: "Hello",
      hint: "Use print() with the text inside quotes.",
      explanation: 'print("Hello") sends the string "Hello" to the screen.',
    },
    {
      id: "u1-l1-e3",
      type: "output-prediction",
      prompt: "What does this code print?",
      code: 'print("Python is fun")',
      options: ["Python is fun", '"Python is fun"', "print(Python is fun)", "Error"],
      correctIndex: 0,
      explanation:
        'print() outputs the contents of the string. The quotes are not shown in the output.',
    },
    {
      id: "u1-l1-e4",
      type: "fill-blank",
      prompt: "Complete the code to print: Good morning",
      codeBefore: "print(",
      codeAfter: ")",
      acceptableAnswers: ['"Good morning"', "'Good morning'"],
      explanation:
        'Strings must be wrapped in quotes — either single \' or double ".',
    },
    {
      id: "u1-l1-e5",
      type: "multiple-choice",
      prompt: "Which of these is a valid string in Python?",
      options: ["'hello'", "hello", "#hello", "[hello]"],
      correctIndex: 0,
      explanation:
        "A string literal must be enclosed in matching single or double quotes.",
    },
    {
      id: "u1-l1-e6",
      type: "match-pairs",
      prompt: "Match each term to its meaning.",
      pairs: [
        { left: "print()", right: "Displays output" },
        { left: "String", right: "Text in quotes" },
        { left: '"hi"', right: "A string literal" },
        { left: "Syntax", right: "Language rules" },
      ],
      explanation: "These are the building blocks of your first Python programs.",
    },
    {
      id: "u1-l1-e7",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'print("Hello" + " " + "World")',
      options: ["Hello World", "Hello+World", "Hello World ", "Error"],
      correctIndex: 0,
      explanation:
        'The + operator joins (concatenates) strings together. We added a space in the middle.',
    },
    {
      id: "u1-l1-e8",
      type: "translate",
      prompt: 'Print the phrase: I love Python',
      instruction: "Print exactly: I love Python",
      acceptableAnswers: ['print("I love Python")', "print('I love Python')"],
      expectedOutput: "I love Python",
      hint: "Wrap the text in quotes inside print().",
      explanation: "You just wrote your first real Python statement!",
    },
    {
      id: "u1-l1-e9",
      type: "order-lines",
      prompt: "Put these statements in order to greet a user twice.",
      lines: ['print("Welcome")', 'print("Welcome back")'],
      explanation:
        "Python runs statements top-to-bottom, in the order they appear.",
    },
  ],
};

const lessonVariables: Lesson = {
  id: "u1-l2",
  title: "Variables",
  unitId: "u1",
  icon: "📦",
  xpReward: 20,
  exercises: [
    {
      id: "u1-l2-e1",
      type: "multiple-choice",
      prompt: "What does a variable do?",
      options: [
        "Stores a value for later use",
        "Prints text to the screen",
        "Deletes data",
        "Imports a module",
      ],
      correctIndex: 0,
      explanation:
        "A variable is a named container that holds a value you can reuse.",
    },
    {
      id: "u1-l2-e2",
      type: "fill-blank",
      prompt: "Create a variable named name with the value Ana.",
      codeBefore: "name ",
      codeAfter: ' "Ana"',
      acceptableAnswers: ["="],
      explanation:
        'The = sign assigns the value on the right to the variable on the left.',
    },
    {
      id: "u1-l2-e3",
      type: "output-prediction",
      prompt: "What does this code print?",
      code: 'name = "Ana"\nprint(name)',
      options: ["Ana", "name", '"Ana"', "Error"],
      correctIndex: 0,
      explanation:
        "The variable name holds the string Ana. print(name) prints its value.",
    },
    {
      id: "u1-l2-e4",
      type: "type-code",
      prompt: "Create a variable called age with the value 25.",
      instruction: "Assign the integer 25 to a variable named age",
      acceptablePatterns: ["age=25", "age =25", "age= 25", "age = 25"],
      hint: "Use the assignment operator = with no quotes around 25.",
      explanation: "Numbers don't need quotes — only strings do.",
    },
    {
      id: "u1-l2-e5",
      type: "multiple-choice",
      prompt: "Which variable name is valid in Python?",
      options: ["my_name", "2name", "my-name", "my name"],
      correctIndex: 0,
      explanation:
        "Variable names can have letters, digits, and underscores, but cannot start with a digit or contain spaces/hyphens.",
    },
    {
      id: "u1-l2-e6",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'x = 5\ny = 10\nprint(x + y)',
      options: ["15", "510", "x + y", "Error"],
      correctIndex: 0,
      explanation: "Variables x and y hold numbers, so + adds them mathematically.",
    },
    {
      id: "u1-l2-e7",
      type: "translate",
      prompt: "Print the value of a variable called city.",
      instruction: "Assume the variable city already exists. Print its value.",
      acceptableAnswers: ["print(city)"],
      hint: "Variables don't need quotes — only their names go inside print().",
      explanation: "print(city) prints whatever value city currently holds.",
    },
    {
      id: "u1-l2-e8",
      type: "match-pairs",
      prompt: "Match each variable name to the type of value it likely holds.",
      pairs: [
        { left: "age = 21", right: "integer" },
        { left: 'name = "Sam"', right: "string" },
        { left: "price = 9.99", right: "float" },
        { left: "is_admin = True", right: "boolean" },
      ],
      explanation: "Python infers the type from the value you assign.",
    },
    {
      id: "u1-l2-e9",
      type: "type-code",
      prompt: "Create two variables and print their sum.",
      instruction:
        "Create a = 3 and b = 4, then print a + b. Expected output: 7",
      expectedOutput: "7",
      starterCode: "a = 3\nb = 4\n",
      hint: "Two assignments, then one print(a + b).",
      explanation: "You stored two numbers and computed their sum — real programming!",
    },
  ],
};

const lessonNumbers: Lesson = {
  id: "u1-l3",
  title: "Numbers & Math",
  unitId: "u1",
  icon: "🔢",
  xpReward: 20,
  exercises: [
    {
      id: "u1-l3-e1",
      type: "multiple-choice",
      prompt: "What does 7 // 2 evaluate to in Python?",
      options: ["3", "3.5", "4", "1"],
      correctIndex: 0,
      explanation:
        "// is floor (integer) division — it drops the remainder. 7 / 2 = 3.5, floored to 3.",
    },
    {
      id: "u1-l3-e2",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "print(2 ** 3)",
      options: ["8", "6", "9", "23"],
      correctIndex: 0,
      explanation: "** is the power operator. 2 ** 3 = 2 × 2 × 2 = 8.",
    },
    {
      id: "u1-l3-e3",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "print(10 % 3)",
      options: ["1", "3", "3.33", "0"],
      correctIndex: 0,
      explanation: "% is the modulo operator — the remainder of 10 ÷ 3, which is 1.",
    },
    {
      id: "u1-l3-e4",
      type: "type-code",
      prompt: "Compute and print the area of a rectangle.",
      instruction: "Print the area of a 4×5 rectangle. Expected output: 20",
      expectedOutput: "20",
      hint: "print(4 * 5)",
      explanation: "Multiplication uses the * operator.",
    },
    {
      id: "u1-l3-e5",
      type: "fill-blank",
      prompt: "Print the average of 10 and 20.",
      codeBefore: "print((10 + 20) ",
      codeAfter: " 2)",
      acceptableAnswers: ["/"],
      explanation: "/ is regular division. (10 + 20) / 2 = 15.0.",
    },
    {
      id: "u1-l3-e6",
      type: "match-pairs",
      prompt: "Match each operator to its job.",
      pairs: [
        { left: "+", right: "Addition" },
        { left: "-", right: "Subtraction" },
        { left: "*", right: "Multiplication" },
        { left: "**", right: "Exponent" },
        { left: "%", right: "Remainder" },
      ],
      explanation: "Memorize these — you'll use them constantly.",
    },
    {
      id: "u1-l3-e7",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "print(3 + 4 * 2)",
      options: ["11", "14", "20", "24"],
      correctIndex: 0,
      explanation:
        "Python follows standard order of operations: multiplication before addition. 4*2=8, then 3+8=11.",
    },
    {
      id: "u1-l3-e8",
      type: "translate",
      prompt: "Print the result of 100 minus 37.",
      instruction: "Print the result of 100 - 37. Expected output: 63",
      acceptableAnswers: ["print(100-37)", "print(100 - 37)"],
      expectedOutput: "63",
      hint: "Use print() with the expression 100 - 37 inside.",
      explanation: "Arithmetic expressions can go directly inside print().",
    },
  ],
};

const lessonLists: Lesson = {
  id: "u2-l1",
  title: "Lists",
  unitId: "u2",
  icon: "📋",
  xpReward: 20,
  exercises: [
    {
      id: "u2-l1-e1",
      type: "multiple-choice",
      prompt: "Which creates a list in Python?",
      options: ["[1, 2, 3]", "{1, 2, 3}", "(1, 2, 3)", "<1, 2, 3>"],
      correctIndex: 0,
      explanation: "Lists use square brackets []. They're ordered and changeable.",
    },
    {
      id: "u2-l1-e2",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[0])',
      options: ["apple", "banana", "0", "Error"],
      correctIndex: 0,
      explanation:
        "List indexing starts at 0. fruits[0] is the first item: apple.",
    },
    {
      id: "u2-l1-e3",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'fruits = ["apple", "banana", "cherry"]\nprint(fruits[-1])',
      options: ["cherry", "apple", "banana", "Error"],
      correctIndex: 0,
      explanation:
        "Negative indices count from the end. -1 is the last item.",
    },
    {
      id: "u2-l1-e4",
      type: "fill-blank",
      prompt: "Add 'orange' to the end of the list.",
      codeBefore: 'fruits = ["apple", "banana"]\nfruits.',
      codeAfter: '("orange")',
      acceptableAnswers: ["append"],
      explanation: "append() adds a single item to the end of a list.",
    },
    {
      id: "u2-l1-e5",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'nums = [10, 20, 30]\nprint(len(nums))',
      options: ["3", "30", "[10, 20, 30]", "60"],
      correctIndex: 0,
      explanation: "len() returns the number of items in the list.",
    },
    {
      id: "u2-l1-e6",
      type: "type-code",
      prompt: "Print the second item of the list.",
      instruction:
        'Given: colors = ["red", "green", "blue"]. Print the second item. Expected output: green',
      expectedOutput: "green",
      starterCode: 'colors = ["red", "green", "blue"]\n',
      hint: "Index 1 is the second item.",
      explanation: "Lists are 0-indexed, so index 1 = second element.",
    },
    {
      id: "u2-l1-e7",
      type: "match-pairs",
      prompt: "Match each list method to what it does.",
      pairs: [
        { left: "append(x)", right: "Add x to end" },
        { left: "pop()", right: "Remove last item" },
        { left: "len(list)", right: "Count items" },
        { left: "sort()", right: "Sort in place" },
      ],
      explanation: "These are the most common list operations.",
    },
    {
      id: "u2-l1-e8",
      type: "translate",
      prompt: "Print the length of the list nums.",
      instruction: "Assume nums is an existing list. Print its length.",
      acceptableAnswers: ["print(len(nums))"],
      hint: "Wrap the list with len() inside print().",
      explanation: "len() works on lists, strings, and other collections.",
    },
  ],
};

const lessonDictionaries: Lesson = {
  id: "u2-l2",
  title: "Dictionaries",
  unitId: "u2",
  icon: "🗂️",
  xpReward: 25,
  exercises: [
    {
      id: "u2-l2-e1",
      type: "multiple-choice",
      prompt: "Which creates a dictionary?",
      options: ['{"a": 1}', "[a: 1]", "(a, 1)", "<a=1>"],
      correctIndex: 0,
      explanation: "Dictionaries use curly braces {} with key:value pairs.",
    },
    {
      id: "u2-l2-e2",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'person = {"name": "Ana", "age": 25}\nprint(person["name"])',
      options: ["Ana", "name", '"Ana"', "Error"],
      correctIndex: 0,
      explanation: "Access a value by its key using square brackets.",
    },
    {
      id: "u2-l2-e3",
      type: "fill-blank",
      prompt: "Update the age to 26.",
      codeBefore: 'person = {"name": "Ana", "age": 25}\nperson',
      codeAfter: '["age"] = 26',
      acceptableAnswers: ["["],
      explanation: "Use the key in square brackets to update a value.",
    },
    {
      id: "u2-l2-e4",
      type: "type-code",
      prompt: "Print the value for the key 'city'.",
      instruction:
        'Given: data = {"city": "Paris"}. Print the value for "city". Expected output: Paris',
      expectedOutput: "Paris",
      starterCode: 'data = {"city": "Paris"}\n',
      hint: 'Use data["city"]',
      explanation: "Dictionaries map keys to values for fast lookups.",
    },
    {
      id: "u2-l2-e5",
      type: "multiple-choice",
      prompt: "What will print the number of keys in dict d?",
      options: ["print(len(d))", "print(count(d))", "print(d.length)", "print(size(d))"],
      correctIndex: 0,
      explanation: "len() returns the number of key-value pairs.",
    },
    {
      id: "u2-l2-e6",
      type: "match-pairs",
      prompt: "Match the term to its meaning.",
      pairs: [
        { left: "Key", right: "The lookup label" },
        { left: "Value", right: "What the key maps to" },
        { left: "{}", right: "Dict literal" },
        { left: "d[k]", right: "Access value" },
      ],
      explanation: "Dictionaries store related data as key-value pairs.",
    },
    {
      id: "u2-l2-e7",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'd = {"a": 1, "b": 2}\nd["c"] = 3\nprint(len(d))',
      options: ["3", "2", "Error", "c"],
      correctIndex: 0,
      explanation: "We added a new key 'c', so the dictionary now has 3 pairs.",
    },
  ],
};

const lessonConditionals: Lesson = {
  id: "u3-l1",
  title: "If / Else",
  unitId: "u3",
  icon: "🔀",
  xpReward: 25,
  exercises: [
    {
      id: "u3-l1-e1",
      type: "multiple-choice",
      prompt: "Which keyword starts a conditional in Python?",
      options: ["if", "when", "case", "switch"],
      correctIndex: 0,
      explanation: "Python uses if, elif, and else for branching.",
    },
    {
      id: "u3-l1-e2",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "x = 5\nif x > 3:\n    print('big')",
      options: ["big", "nothing", "Error", "5"],
      correctIndex: 0,
      explanation: "5 > 3 is True, so the indented block runs.",
    },
    {
      id: "u3-l1-e3",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "x = 2\nif x > 3:\n    print('big')\nelse:\n    print('small')",
      options: ["small", "big", "Error", "2"],
      correctIndex: 0,
      explanation: "2 > 3 is False, so the else branch runs.",
    },
    {
      id: "u3-l1-e4",
      type: "fill-blank",
      prompt: "Add an else branch that prints 'low'.",
      codeBefore: "if score > 50:\n    print('high')\n",
      codeAfter: ":\n    print('low')",
      acceptableAnswers: ["else", "else "],
      explanation: "else runs when the if condition is False.",
    },
    {
      id: "u3-l1-e5",
      type: "multiple-choice",
      prompt: "What does elif mean?",
      options: [
        "Else if — another condition to check",
        "End if",
        "Else loop",
        "Equal if",
      ],
      correctIndex: 0,
      explanation: "elif lets you chain multiple mutually exclusive conditions.",
    },
    {
      id: "u3-l1-e6",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "n = 0\nif n > 0:\n    print('positive')\nelif n < 0:\n    print('negative')\nelse:\n    print('zero')",
      options: ["zero", "positive", "negative", "Error"],
      correctIndex: 0,
      explanation: "n is 0, neither > 0 nor < 0, so the else branch runs.",
    },
    {
      id: "u3-l1-e7",
      type: "order-lines",
      prompt: "Arrange this grade-classifier in the right order.",
      lines: [
        "if score >= 90:",
        "    print('A')",
        "elif score >= 60:",
        "    print('B')",
        "else:",
        "    print('C')",
      ],
      explanation: "Check the strictest condition first, then ease down.",
    },
    {
      id: "u3-l1-e8",
      type: "type-code",
      prompt: "Print 'adult' if age is 18 or more.",
      instruction:
        "Assume age exists. If age >= 18, print 'adult'. Expected output when age=20: adult",
      expectedOutput: "adult",
      starterCode: "age = 20\n",
      hint: "if age >= 18:\\n    print('adult')",
      explanation:
        "The colon ends the condition line; the indented block runs when it's True.",
    },
  ],
};

const lessonLoops: Lesson = {
  id: "u3-l2",
  title: "Loops",
  unitId: "u3",
  icon: "🔁",
  xpReward: 25,
  exercises: [
    {
      id: "u3-l2-e1",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "for i in range(3):\n    print(i)",
      options: ["0\n1\n2", "1\n2\n3", "3", "0 1 2"],
      correctIndex: 0,
      explanation: "range(3) yields 0, 1, 2 — starts at 0, stops before 3.",
    },
    {
      id: "u3-l2-e2",
      type: "multiple-choice",
      prompt: "How many times will this loop run? for i in range(5):",
      options: ["5", "4", "6", "1"],
      correctIndex: 0,
      explanation: "range(5) produces 0, 1, 2, 3, 4 — five values.",
    },
    {
      id: "u3-l2-e3",
      type: "output-prediction",
      prompt: "What does this print?",
      code: 'for word in ["hi", "bye"]:\n    print(word)',
      options: ["hi\nbye", "hi bye", "['hi','bye']", "Error"],
      correctIndex: 0,
      explanation: "The loop iterates over each list item in order.",
    },
    {
      id: "u3-l2-e4",
      type: "fill-blank",
      prompt: "Loop 4 times using range.",
      codeBefore: "for i in ",
      codeAfter: ":\n    print(i)",
      acceptableAnswers: ["range(4)", "range (4)"],
      explanation: "range(4) yields 0,1,2,3 — four iterations.",
    },
    {
      id: "u3-l2-e5",
      type: "type-code",
      prompt: "Print numbers 1 to 5 each on its own line.",
      instruction:
        "Print 1, 2, 3, 4, 5 — each on its own line. Expected output:\n1\n2\n3\n4\n5",
      expectedOutput: "1\n2\n3\n4\n5",
      hint: "range(1, 6) starts at 1 and stops before 6.",
      explanation: "range(a, b) starts at a and stops before b.",
    },
    {
      id: "u3-l2-e6",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)",
      options: ["6", "0", "123", "[1,2,3]"],
      correctIndex: 0,
      explanation: "+= adds each number to total. 0+1+2+3 = 6.",
    },
    {
      id: "u3-l2-e7",
      type: "match-pairs",
      prompt: "Match each piece to its meaning.",
      pairs: [
        { left: "for", right: "Starts a loop" },
        { left: "in", right: "Iterates over" },
        { left: "range(n)", right: "0 to n-1" },
        { left: "while", right: "Loops while true" },
      ],
      explanation: "for walks through a sequence; while repeats until a condition fails.",
    },
    {
      id: "u3-l2-e8",
      type: "translate",
      prompt: "Print each name in the list names.",
      instruction: "Assume names is a list of strings. Loop through and print each one.",
      acceptableAnswers: [
        "for name in names:\n    print(name)",
        "for n in names:\n    print(n)",
        "for x in names:\n    print(x)",
      ],
      hint: "for item in names: then an indented print(item).",
      explanation: "for loops are the workhorse of Python iteration.",
    },
  ],
};

const lessonFunctions: Lesson = {
  id: "u4-l1",
  title: "Functions",
  unitId: "u4",
  icon: "⚙️",
  xpReward: 30,
  exercises: [
    {
      id: "u4-l1-e1",
      type: "multiple-choice",
      prompt: "Which keyword defines a function in Python?",
      options: ["def", "function", "func", "fn"],
      correctIndex: 0,
      explanation: "def starts a function definition.",
    },
    {
      id: "u4-l1-e2",
      type: "fill-blank",
      prompt: "Define a function called greet that takes no arguments.",
      codeBefore: "def ",
      codeAfter: "():\n    print('Hi!')",
      acceptableAnswers: ["greet"],
      explanation: "The function name goes between def and the parentheses.",
    },
    {
      id: "u4-l1-e3",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "def greet():\n    print('Hello')\n\ngreet()\ngreet()",
      options: ["Hello\nHello", "Hello", "Error", "greet\ngreet"],
      correctIndex: 0,
      explanation: "Calling greet() twice runs its body twice.",
    },
    {
      id: "u4-l1-e4",
      type: "multiple-choice",
      prompt: "What does return do?",
      options: [
        "Sends a value back to the caller",
        "Prints a value",
        "Ends the program",
        "Loops forever",
      ],
      correctIndex: 0,
      explanation:
        "return sends a value out of the function so it can be used elsewhere.",
    },
    {
      id: "u4-l1-e5",
      type: "output-prediction",
      prompt: "What does this print?",
      code: "def add(a, b):\n    return a + b\n\nprint(add(2, 3))",
      options: ["5", "23", "None", "Error"],
      correctIndex: 0,
      explanation: "add(2, 3) returns 5, which print then displays.",
    },
    {
      id: "u4-l1-e6",
      type: "type-code",
      prompt: "Define and call a function that returns 10.",
      instruction:
        "Define a function called get_ten that returns 10, then call it inside print. Expected output: 10",
      expectedOutput: "10",
      hint: "def get_ten():\\n    return 10\\n\\nprint(get_ten())",
      explanation: "Functions package reusable logic — call them anywhere.",
    },
    {
      id: "u4-l1-e7",
      type: "order-lines",
      prompt: "Arrange these to define and use a square function.",
      lines: [
        "def square(n):",
        "    return n * n",
        "",
        "print(square(4))",
      ],
      explanation:
        "Define first (with the body indented), leave a blank line, then call it.",
    },
    {
      id: "u4-l1-e8",
      type: "translate",
      prompt: "Define a function named double that returns n * 2.",
      instruction: "Define a function double(n) that returns n * 2.",
      acceptableAnswers: [
        "def double(n):\n    return n * 2",
        "def double(n):\n    return n*2",
        "def double(n):\n  return n * 2",
      ],
      hint: "def double(n): then an indented return statement.",
      explanation: "Parameters go inside the parentheses; values come back via return.",
    },
    {
      id: "u4-l1-e9",
      type: "match-pairs",
      prompt: "Match each term to its meaning.",
      pairs: [
        { left: "def", right: "Define a function" },
        { left: "parameter", right: "Input variable" },
        { left: "return", right: "Output value" },
        { left: "call", right: "Run the function" },
      ],
      explanation: "Functions take inputs (parameters) and return outputs.",
    },
  ],
};

export const units: Unit[] = [
  {
    id: "u1",
    title: "Unit 1",
    subtitle: "Python Basics",
    color: "green",
    hex: "#58cc02",
    lessons: [lessonPrintStrings, lessonVariables, lessonNumbers],
  },
  {
    id: "u2",
    title: "Unit 2",
    subtitle: "Data Structures",
    color: "purple",
    hex: "#ce82ff",
    lessons: [lessonLists, lessonDictionaries],
  },
  {
    id: "u3",
    title: "Unit 3",
    subtitle: "Logic & Flow",
    color: "orange",
    hex: "#ff9600",
    lessons: [lessonConditionals, lessonLoops],
  },
  {
    id: "u4",
    title: "Unit 4",
    subtitle: "Functions",
    color: "teal",
    hex: "#1cb0f6",
    lessons: [lessonFunctions],
  },
];

export function getAllLessons(): Lesson[] {
  return units.flatMap((u) => u.lessons);
}

export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find((l) => l.id === id);
}

export function getUnitByLessonId(lessonId: string): Unit | undefined {
  return units.find((u) => u.lessons.some((l) => l.id === lessonId));
}

// Lessons that must be completed before the given lesson unlocks.
// For this prototype we use simple sequential ordering within a unit
// and require the previous unit's last lesson to unlock the next unit.
export function isLessonUnlocked(
  lessonId: string,
  completedLessonIds: string[]
): boolean {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return true; // first lesson always unlocked
  const prev = all[idx - 1];
  return completedLessonIds.includes(prev.id);
}
