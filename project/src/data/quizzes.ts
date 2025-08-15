export const quizzes = {
  'javascript-basics': {
    id: 'javascript-basics',
    title: 'JavaScript Fundamentals Quiz',
    description: 'Test your knowledge of basic JavaScript concepts',
    questions: [
      {
        question: 'Which of the following is used to declare a variable in JavaScript?',
        options: ['var', 'let', 'const', 'All of the above'],
        correctAnswer: 3
      },
      {
        question: 'What will be the output of: console.log(typeof null)?',
        options: ['null', 'undefined', 'object', 'boolean'],
        correctAnswer: 2
      },
      {
        question: 'Which method is used to add an element to the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correctAnswer: 0
      },
      {
        question: 'What is the correct way to write a JavaScript function?',
        options: [
          'function = myFunction() {}',
          'function myFunction() {}', 
          'function:myFunction() {}',
          'create myFunction() {}'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which operator is used for strict equality comparison in JavaScript?',
        options: ['==', '===', '=', '!='],
        correctAnswer: 1
      },
      {
        question: 'What is the difference between let and var?',
        options: [
          'No difference',
          'let is block-scoped, var is function-scoped',
          'var is block-scoped, let is function-scoped',
          'let cannot be reassigned'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which method converts a string to lowercase?',
        options: ['toLowerCase()', 'toLower()', 'lower()', 'downCase()'],
        correctAnswer: 0
      },
      {
        question: 'What does the spread operator (...) do?',
        options: [
          'Creates a new array',
          'Expands an array or object',
          'Deletes array elements',
          'Sorts an array'
        ],
        correctAnswer: 1
      }
    ]
  },
  'javascript-advanced': {
    id: 'javascript-advanced',
    title: 'Advanced JavaScript Quiz',
    description: 'Test your knowledge of advanced JavaScript concepts',
    questions: [
      {
        question: 'What is a closure in JavaScript?',
        options: [
          'A way to close a function',
          'A function that has access to outer scope variables',
          'A method to end a loop',
          'A type of object'
        ],
        correctAnswer: 1
      },
      {
        question: 'What does async/await do?',
        options: [
          'Makes code run faster',
          'Handles asynchronous operations more readably',
          'Creates new threads',
          'Prevents errors'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the purpose of Promise.all()?',
        options: [
          'Runs promises sequentially',
          'Runs promises in parallel and waits for all to complete',
          'Cancels all promises',
          'Creates a new promise'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is destructuring in JavaScript?',
        options: [
          'Breaking objects',
          'Extracting values from arrays or objects',
          'Deleting properties',
          'Creating new variables'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the difference between map() and forEach()?',
        options: [
          'No difference',
          'map() returns a new array, forEach() returns undefined',
          'forEach() is faster',
          'map() modifies the original array'
        ],
        correctAnswer: 1
      }
    ]
  },
  'react-fundamentals': {
    id: 'react-fundamentals',
    title: 'React Basics Quiz',
    description: 'Test your understanding of React concepts and JSX',
    questions: [
      {
        question: 'What is JSX?',
        options: [
          'A JavaScript framework',
          'A syntax extension for JavaScript',
          'A CSS preprocessor',
          'A database library'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which hook is used to manage state in functional components?',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correctAnswer: 1
      },
      {
        question: 'What is the correct way to pass props to a component?',
        options: [
          '<MyComponent {name: "John"} />',
          '<MyComponent name="John" />',
          '<MyComponent props="name:John" />',
          '<MyComponent [name]="John" />'
        ],
        correctAnswer: 1
      },
      {
        question: 'When does useEffect run by default?',
        options: [
          'Only on component mount',
          'Only on component unmount', 
          'After every render',
          'Only when state changes'
        ],
        correctAnswer: 2
      },
      {
        question: 'What must JSX elements have?',
        options: [
          'A closing tag',
          'A single parent element',
          'An id attribute',
          'A className'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the Virtual DOM?',
        options: [
          'A real DOM element',
          'A JavaScript representation of the real DOM',
          'A CSS framework',
          'A database'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which method is used to update state in class components?',
        options: ['updateState()', 'setState()', 'changeState()', 'modifyState()'],
        correctAnswer: 1
      },
      {
        question: 'What is prop drilling?',
        options: [
          'Creating holes in components',
          'Passing props through multiple component levels',
          'Deleting props',
          'Validating props'
        ],
        correctAnswer: 1
      }
    ]
  },
  'react-hooks': {
    id: 'react-hooks',
    title: 'React Hooks Quiz',
    description: 'Test your understanding of React Hooks',
    questions: [
      {
        question: 'Which hook is used for side effects?',
        options: ['useState', 'useEffect', 'useContext', 'useCallback'],
        correctAnswer: 1
      },
      {
        question: 'When does useEffect with an empty dependency array run?',
        options: [
          'After every render',
          'Only once after mount',
          'Never',
          'Before every render'
        ],
        correctAnswer: 1
      },
      {
        question: 'What does useCallback do?',
        options: [
          'Creates a new function every render',
          'Memoizes a function',
          'Calls a function',
          'Deletes a function'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which hook would you use to access context?',
        options: ['useState', 'useEffect', 'useContext', 'useReducer'],
        correctAnswer: 2
      },
      {
        question: 'What is the purpose of useMemo?',
        options: [
          'To memorize functions',
          'To memoize expensive calculations',
          'To create memory',
          'To delete memory'
        ],
        correctAnswer: 1
      }
    ]
  },
  'python-basics': {
    id: 'python-basics',
    title: 'Python Programming Quiz',
    description: 'Test your Python programming knowledge',
    questions: [
      {
        question: 'Which of the following is the correct way to create a list in Python?',
        options: [
          'list = [1, 2, 3]',
          'list = {1, 2, 3}',
          'list = (1, 2, 3)',
          'list = <1, 2, 3>'
        ],
        correctAnswer: 0
      },
      {
        question: 'What is the output of: print(type(5/2))?',
        options: ['<class \'int\'>', '<class \'float\'>', '<class \'str\'>', '<class \'bool\'>'],
        correctAnswer: 1
      },
      {
        question: 'Which keyword is used to create a function in Python?',
        options: ['function', 'def', 'create', 'func'],
        correctAnswer: 1
      },
      {
        question: 'What is the correct way to handle exceptions in Python?',
        options: ['try/catch', 'try/except', 'catch/throw', 'handle/error'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is NOT a valid Python data type?',
        options: ['int', 'float', 'char', 'bool'],
        correctAnswer: 2
      },
      {
        question: 'What is the difference between a list and a tuple?',
        options: [
          'No difference',
          'Lists are mutable, tuples are immutable',
          'Tuples are mutable, lists are immutable',
          'Lists are faster'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which operator is used for floor division in Python?',
        options: ['/', '//', '%', '**'],
        correctAnswer: 1
      },
      {
        question: 'What does the len() function return?',
        options: [
          'The last element',
          'The number of elements',
          'The first element',
          'The sum of elements'
        ],
        correctAnswer: 1
      }
    ]
  },
  'python-advanced': {
    id: 'python-advanced',
    title: 'Advanced Python Quiz',
    description: 'Test your advanced Python programming skills',
    questions: [
      {
        question: 'What is a decorator in Python?',
        options: [
          'A design pattern',
          'A function that modifies another function',
          'A type of loop',
          'A data structure'
        ],
        correctAnswer: 1
      },
      {
        question: 'What does the yield keyword do?',
        options: [
          'Stops the program',
          'Creates a generator',
          'Raises an exception',
          'Imports a module'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is list comprehension?',
        options: [
          'Understanding lists',
          'A concise way to create lists',
          'Comparing lists',
          'Sorting lists'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the purpose of __init__ method?',
        options: [
          'To delete objects',
          'To initialize object attributes',
          'To print objects',
          'To copy objects'
        ],
        correctAnswer: 1
      },
      {
        question: 'What does the with statement do?',
        options: [
          'Creates loops',
          'Provides context management',
          'Defines functions',
          'Imports modules'
        ],
        correctAnswer: 1
      }
    ]
  },
  'math-algebra': {
    id: 'math-algebra',
    title: 'Algebra Quiz',
    description: 'Test your algebraic problem-solving skills',
    questions: [
      {
        question: 'Solve for x: 3x + 7 = 22',
        options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
        correctAnswer: 1
      },
      {
        question: 'What is the coefficient of x in the expression: 5x + 3y - 2?',
        options: ['3', '5', '-2', '1'],
        correctAnswer: 1
      },
      {
        question: 'Expand: (x + 3)(x + 2)',
        options: [
          'x² + 5x + 6',
          'x² + 6x + 5',
          'x² + 5x + 5',
          'x² + 6x + 6'
        ],
        correctAnswer: 0
      },
      {
        question: 'If 2x - 5 = 13, what is the value of x?',
        options: ['8', '9', '4', '18'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is a linear equation?',
        options: ['y = x²', 'y = 2x + 3', 'y = x³', 'y = 1/x'],
        correctAnswer: 1
      },
      {
        question: 'What is 5! (5 factorial)?',
        options: ['25', '120', '15', '100'],
        correctAnswer: 1
      },
      {
        question: 'Simplify: 2x + 3x',
        options: ['5x', '6x', '5x²', '2x + 3x'],
        correctAnswer: 0
      },
      {
        question: 'What is the slope of the line y = 3x + 2?',
        options: ['2', '3', '5', '1'],
        correctAnswer: 1
      }
    ]
  },
  'geometry-basics': {
    id: 'geometry-basics',
    title: 'Geometry Fundamentals Quiz',
    description: 'Test your knowledge of geometric shapes and properties',
    questions: [
      {
        question: 'What is the sum of interior angles in a triangle?',
        options: ['90°', '180°', '270°', '360°'],
        correctAnswer: 1
      },
      {
        question: 'The area of a circle with radius 5 is:',
        options: ['10π', '25π', '5π', '15π'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is NOT a quadrilateral?',
        options: ['Square', 'Rectangle', 'Triangle', 'Rhombus'],
        correctAnswer: 2
      },
      {
        question: 'Two angles are complementary if their sum equals:',
        options: ['180°', '90°', '270°', '360°'],
        correctAnswer: 1
      },
      {
        question: 'The perimeter of a rectangle with length 8 and width 6 is:',
        options: ['14', '28', '48', '24'],
        correctAnswer: 1
      },
      {
        question: 'What is the formula for the area of a triangle?',
        options: ['base × height', '½ × base × height', 'base + height', '2 × base × height'],
        correctAnswer: 1
      },
      {
        question: 'How many degrees are in a circle?',
        options: ['180°', '270°', '360°', '90°'],
        correctAnswer: 2
      },
      {
        question: 'What is the Pythagorean theorem?',
        options: [
          'a + b = c',
          'a² + b² = c²',
          'a × b = c',
          'a - b = c'
        ],
        correctAnswer: 1
      }
    ]
  },
  'statistics-probability': {
    id: 'statistics-probability',
    title: 'Statistics & Probability Quiz',
    description: 'Test your understanding of statistical concepts and probability',
    questions: [
      {
        question: 'What is the median of the data set: 3, 7, 8, 12, 15?',
        options: ['7', '8', '9', '12'],
        correctAnswer: 1
      },
      {
        question: 'If you roll a standard die, what is the probability of getting an even number?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        correctAnswer: 2
      },
      {
        question: 'Which measure of central tendency is most affected by outliers?',
        options: ['Mean', 'Median', 'Mode', 'Range'],
        correctAnswer: 0
      },
      {
        question: 'In a normal distribution, approximately what percentage of data falls within one standard deviation of the mean?',
        options: ['50%', '68%', '95%', '99%'],
        correctAnswer: 1
      },
      {
        question: 'What type of graph is best for showing the relationship between two continuous variables?',
        options: ['Bar chart', 'Pie chart', 'Histogram', 'Scatter plot'],
        correctAnswer: 3
      },
      {
        question: 'What is the mode of the data set: 2, 3, 3, 4, 5?',
        options: ['2', '3', '4', '5'],
        correctAnswer: 1
      },
      {
        question: 'What is the range of the data set: 10, 15, 8, 22, 11?',
        options: ['13', '14', '15', '12'],
        correctAnswer: 1
      },
      {
        question: 'In a deck of 52 cards, what is the probability of drawing a heart?',
        options: ['1/4', '1/13', '1/2', '1/52'],
        correctAnswer: 0
      }
    ]
  },
  'calculus-basics': {
    id: 'calculus-basics',
    title: 'Calculus Fundamentals Quiz',
    description: 'Test your understanding of basic calculus concepts',
    questions: [
      {
        question: 'What does a derivative represent?',
        options: [
          'The area under a curve',
          'The rate of change or slope',
          'The maximum value',
          'The average value'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the derivative of x²?',
        options: ['x', '2x', 'x³', '2x²'],
        correctAnswer: 1
      },
      {
        question: 'What does an integral represent?',
        options: [
          'The slope of a curve',
          'The area under a curve',
          'The maximum point',
          'The minimum point'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is the fundamental theorem of calculus about?',
        options: [
          'Limits only',
          'The relationship between derivatives and integrals',
          'Only derivatives',
          'Only integrals'
        ],
        correctAnswer: 1
      },
      {
        question: 'What is a limit in calculus?',
        options: [
          'The maximum value of a function',
          'The value a function approaches',
          'The minimum value of a function',
          'The average value of a function'
        ],
        correctAnswer: 1
      }
    ]
  },
  'trigonometry-advanced': {
    id: 'trigonometry-advanced',
    title: 'Advanced Trigonometry Quiz',
    description: 'Test your knowledge of trigonometric identities and applications',
    questions: [
      {
        question: 'What is sin²θ + cos²θ equal to?',
        options: ['0', '1', '2', 'θ'],
        correctAnswer: 1
      },
      {
        question: 'How many radians are in 180°?',
        options: ['π/2', 'π', '2π', 'π/4'],
        correctAnswer: 1
      },
      {
        question: 'What is tan(45°)?',
        options: ['0', '1', '√2', '√3'],
        correctAnswer: 1
      },
      {
        question: 'What is the period of sin(x)?',
        options: ['π', '2π', 'π/2', '4π'],
        correctAnswer: 1
      },
      {
        question: 'What is the range of the sine function?',
        options: ['[0, 1]', '[-1, 1]', '[0, ∞)', '(-∞, ∞)'],
        correctAnswer: 1
      }
    ]
  }
};