export const courses = {
  javascript: {
    id: 'javascript',
    title: 'JavaScript Fundamentals',
    description: 'Learn the basics of JavaScript programming language',
    lessons: [
      {
        id: 'js-intro',
        title: 'Introduction to JavaScript',
        content: `JavaScript is a versatile programming language that runs in web browsers and servers. It's one of the core technologies of web development, alongside HTML and CSS.

JavaScript was created in 1995 by Brendan Eich while he was working at Netscape Communications. Despite its name, JavaScript has no relation to Java - the name was chosen for marketing reasons.

Key characteristics of JavaScript:
- Dynamic typing: Variables don't need explicit type declarations
- Interpreted language: Code is executed directly without compilation
- Event-driven: Responds to user interactions like clicks and keyboard input
- Object-oriented: Supports objects and classes (ES6+)
- Functional programming: Supports higher-order functions and closures

JavaScript can be used for:
- Web development (frontend and backend with Node.js)
- Mobile app development (React Native, Ionic)
- Desktop applications (Electron)
- Game development
- Server-side scripting

Modern JavaScript (ES6+) includes features like arrow functions, template literals, destructuring, modules, and async/await, making it more powerful and easier to work with.`
      },
      {
        id: 'js-variables',
        title: 'Variables and Data Types',
        content: `Variables are containers that store data values. In JavaScript, you can declare variables using three keywords: var, let, and const.

**Variable Declaration:**
- var: Function-scoped, can be redeclared and updated
- let: Block-scoped, can be updated but not redeclared in the same scope
- const: Block-scoped, cannot be updated or redeclared

**Data Types:**
JavaScript has several built-in data types:

1. **Primitive Types:**
   - Number: Integers and floating-point numbers
   - String: Text data enclosed in quotes
   - Boolean: true or false values
   - Undefined: Variable declared but not assigned a value
   - Null: Intentional absence of value
   - Symbol: Unique identifiers (ES6+)
   - BigInt: Large integers (ES2020+)

2. **Non-primitive Types:**
   - Object: Collections of key-value pairs
   - Array: Ordered lists of values
   - Function: Reusable blocks of code

**Type Coercion:**
JavaScript automatically converts types when needed, which can sometimes lead to unexpected results. Understanding type coercion is crucial for writing reliable code.

**Best Practices:**
- Use const by default, let when you need to reassign, avoid var
- Use meaningful variable names
- Initialize variables when declaring them
- Be aware of type coercion and use strict equality (===) when comparing values`
      },
      {
        id: 'js-functions',
        title: 'Functions',
        content: `Functions are reusable blocks of code that perform specific tasks. They are fundamental building blocks in JavaScript programming.

**Function Declaration:**
The most common way to define a function:

function greet(name) {
    return "Hello, " + name + "!";
}

**Function Expression:**
Functions can be assigned to variables:

const greet = function(name) {
    return "Hello, " + name + "!";
};

**Arrow Functions (ES6+):**
A more concise syntax for writing functions:

const greet = (name) => {
    return "Hello, " + name + "!";
};

// Even shorter for single expressions:
const greet = name => "Hello, " + name + "!";

**Parameters and Arguments:**
- Parameters are variables listed in the function definition
- Arguments are values passed to the function when called
- JavaScript functions can accept any number of arguments
- Default parameters can be set: function greet(name = "World") {}

**Return Statement:**
- Functions return undefined by default
- Use return to send a value back to the caller
- Return statement stops function execution

**Scope:**
- Variables declared inside functions are locally scoped
- Functions can access variables from their outer scope (closure)
- Global variables should be used sparingly

**Higher-Order Functions:**
Functions that take other functions as arguments or return functions. Examples include map(), filter(), and reduce().`
      },
      {
        id: 'js-objects',
        title: 'Objects and Arrays',
        content: `Objects and arrays are complex data types that allow you to store and organize multiple values.

**Objects:**
Objects are collections of key-value pairs, similar to dictionaries or hash maps in other languages.

Creating objects:
const person = {
    name: "John",
    age: 30,
    city: "New York"
};

Accessing properties:
- Dot notation: person.name
- Bracket notation: person["name"]
- Useful when property names contain spaces or special characters

Adding and modifying properties:
person.email = "john@example.com";
person.age = 31;

**Arrays:**
Arrays are ordered lists of values, indexed starting from 0.

Creating arrays:
const fruits = ["apple", "banana", "orange"];
const numbers = [1, 2, 3, 4, 5];

Common array methods:
- push(): Add elements to the end
- pop(): Remove the last element
- shift(): Remove the first element
- unshift(): Add elements to the beginning
- slice(): Extract a portion of the array
- splice(): Add/remove elements at any position
- indexOf(): Find the index of an element
- includes(): Check if an element exists

**Iteration:**
- for loop: Traditional iteration
- for...of: Iterate over values
- for...in: Iterate over keys/indices
- forEach(): Execute a function for each element
- map(): Create a new array with transformed elements
- filter(): Create a new array with filtered elements

**Destructuring:**
Extract values from objects and arrays:
const { name, age } = person;
const [first, second] = fruits;`
      },
      {
        id: 'js-dom',
        title: 'DOM Manipulation',
        content: `The Document Object Model (DOM) represents the structure of an HTML document as a tree of objects. JavaScript can interact with the DOM to create dynamic web pages.

**Selecting Elements:**
- getElementById(): Select by ID attribute
- getElementsByClassName(): Select by class name
- getElementsByTagName(): Select by tag name
- querySelector(): Select using CSS selectors (returns first match)
- querySelectorAll(): Select using CSS selectors (returns all matches)

**Modifying Elements:**
- innerHTML: Get or set the HTML content inside an element
- textContent: Get or set the text content (without HTML)
- setAttribute(): Set attribute values
- style property: Modify CSS styles directly

**Creating and Removing Elements:**
- createElement(): Create new elements
- appendChild(): Add elements as children
- removeChild(): Remove child elements
- cloneNode(): Create copies of elements

**Event Handling:**
Events allow you to respond to user interactions:

addEventListener() method:
button.addEventListener('click', function() {
    alert('Button clicked!');
});

Common events:
- click: Mouse click
- mouseover/mouseout: Mouse hover
- keydown/keyup: Keyboard input
- submit: Form submission
- load: Page finished loading

**Event Object:**
Event handlers receive an event object with information about the event:
button.addEventListener('click', function(event) {
    console.log(event.target); // Element that triggered the event
    event.preventDefault(); // Prevent default behavior
});

**Best Practices:**
- Wait for DOM to load before manipulating elements
- Use event delegation for dynamic content
- Separate JavaScript from HTML (avoid inline event handlers)
- Cache DOM queries for better performance`
      },
      {
        id: 'js-async',
        title: 'Asynchronous JavaScript',
        content: `Asynchronous programming allows JavaScript to perform tasks without blocking the main thread, enabling better user experience and performance.

**Callbacks:**
Functions passed as arguments to other functions:

function fetchData(callback) {
    setTimeout(() => {
        callback("Data received");
    }, 1000);
}

fetchData((data) => {
    console.log(data);
});

**Promises:**
Objects representing eventual completion of asynchronous operations:

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Success!");
    }, 1000);
});

promise
    .then(result => console.log(result))
    .catch(error => console.error(error));

**Async/Await:**
Syntactic sugar for working with promises:

async function fetchUserData() {
    try {
        const response = await fetch('/api/user');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}

**Common Async Patterns:**
- API calls with fetch()
- File operations
- Database queries
- Timer functions

**Error Handling:**
Always handle errors in async operations to prevent crashes and provide user feedback.`
      },
      {
        id: 'js-modules',
        title: 'Modules and ES6+ Features',
        content: `Modern JavaScript includes powerful features that make code more organized and easier to maintain.

**ES6 Modules:**
Organize code into reusable modules:

// math.js
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;
export default function subtract(a, b) {
    return a - b;
}

// main.js
import subtract, { add, multiply } from './math.js';

**Destructuring:**
Extract values from arrays and objects:

// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];

// Object destructuring
const { name, age, city = 'Unknown' } = person;

**Template Literals:**
String interpolation with backticks:

const message = \`Hello, \\${name}! You are \\${age} years old.\`;

**Arrow Functions:**
Concise function syntax:

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);

**Spread Operator:**
Expand arrays and objects:

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }

**Classes:**
Object-oriented programming syntax:

class Animal {
    constructor(name) {
        this.name = name;
    }
    
    speak() {
        console.log(\`\\${this.name} makes a sound\`);
    }
}

class Dog extends Animal {
    speak() {
        console.log(\`\\${this.name} barks\`);
    }
}`
      }
    ]
  },
  react: {
    id: 'react',
    title: 'React Basics',
    description: 'Introduction to React library for building user interfaces',
    lessons: [
      {
        id: 'react-intro',
        title: 'What is React?',
        content: \`React is a popular JavaScript library for building user interfaces, particularly web applications. Created by Facebook in 2013, React has revolutionized how developers approach frontend development.

**Key Concepts:**
React is based on several fundamental concepts:

1. **Component-Based Architecture:**
   Applications are built as a tree of components, each responsible for a specific part of the UI.

2. **Virtual DOM:**
   React uses a virtual representation of the DOM for efficient updates and rendering.

3. **Unidirectional Data Flow:**
   Data flows down from parent to child components, making applications more predictable.

4. **Declarative Programming:**
   You describe what the UI should look like for any given state, rather than how to manipulate the DOM.

**Why Use React?**
- **Reusable Components:** Write once, use anywhere
- **Large Ecosystem:** Extensive library of third-party packages
- **Strong Community:** Large community support and resources
- **Performance:** Virtual DOM and reconciliation algorithm optimize updates
- **Developer Tools:** Excellent debugging and development tools
- **Backed by Meta:** Continuous development and maintenance

**Prerequisites:**
Before learning React, you should be comfortable with:
- JavaScript fundamentals (ES6+ features)
- HTML and CSS
- Basic understanding of DOM manipulation
- Package managers (npm or yarn)

**Development Environment:**
Modern React development typically involves:
- Node.js and npm/yarn
- Build tools (Create React App, Vite, or Webpack)
- Code editor with JSX support
- Browser developer tools and React DevTools extension`
      },
      {
        id: 'react-jsx',
        title: 'JSX and Components',
        content: `JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like code within JavaScript. It's the standard way to define UI elements in React.

**JSX Basics:**
JSX looks like HTML but has some important differences:

const element = <h1>Hello, World!</h1>;

**JSX Rules:**
1. **Single Parent Element:** JSX expressions must have one parent element
   // Wrong:
   return (
     <h1>Title</h1>
     <p>Content</p>
   );
   
   // Correct:
   return (
     <div>
       <h1>Title</h1>
       <p>Content</p>
     </div>
   );

2. **Use React Fragments for grouping without extra DOM nodes:**
   return (
     <>
       <h1>Title</h1>
       <p>Content</p>
     </>
   );

3. **JavaScript expressions in JSX use curly braces:**
   const name = "John";
   const element = <h1>Hello, {name}!</h1>;

**Components:**
Components are the building blocks of React applications. There are two main types:

**Function Components (Recommended):**
const Welcome = (props) => {
  return <h1>Hello, {props.name}</h1>;
};

**Class Components (Legacy):**
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}

**Component Naming:**
- Always start component names with a capital letter
- Use PascalCase for component names
- Be descriptive and specific

**Props:**
Props (properties) are how data is passed from parent to child components:

const App = () => {
  return <Welcome name="Alice" age={25} />;
};

Props are read-only and should never be modified by the child component.`
      },
      {
        id: 'react-state',
        title: 'State and Hooks',
        content: `State is data that can change over time in a React component. When state changes, React re-renders the component to reflect the new state.

**useState Hook:**
The useState hook allows functional components to have state:

import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

**State Rules:**
1. **Never mutate state directly:** Always use the setter function
2. **State updates are asynchronous:** Don't rely on immediate updates
3. **State updates may be batched:** Multiple updates might be grouped together

**useEffect Hook:**
useEffect handles side effects in functional components (similar to lifecycle methods in class components):

import React, { useState, useEffect } from 'react';

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    
    // Cleanup function
    return () => clearInterval(interval);
  }, []); // Empty dependency array means effect runs once
  
  return <p>Timer: {seconds}s</p>;
};

**useEffect Dependency Array:**
- No array: Effect runs after every render
- Empty array []: Effect runs once after initial render
- With values [count]: Effect runs when dependencies change

**Other Common Hooks:**
- **useContext:** Access context values
- **useReducer:** Manage complex state logic
- **useMemo:** Memoize expensive calculations
- **useCallback:** Memoize functions
- **useRef:** Access DOM elements or persist values

**Custom Hooks:**
You can create custom hooks to reuse stateful logic:

const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
};`
      },
      {
        id: 'react-events',
        title: 'Event Handling',
        content: `React uses SyntheticEvents, which are wrappers around native DOM events that provide consistent behavior across different browsers.

**Event Handling Basics:**
Event handlers in React are passed as props to JSX elements:

const Button = () => {
  const handleClick = (event) => {
    console.log('Button clicked!');
    console.log(event.target); // The button element
  };
  
  return (
    <button onClick={handleClick}>
      Click me!
    </button>
  );
};

**Common Events:**
- **onClick:** Mouse clicks
- **onChange:** Input value changes
- **onSubmit:** Form submissions
- **onMouseOver/onMouseOut:** Mouse hover
- **onKeyDown/onKeyUp:** Keyboard events
- **onFocus/onBlur:** Focus events

**Event Object Properties:**
React's SyntheticEvent provides useful properties:
- event.target: The element that triggered the event
- event.currentTarget: The element the event handler is attached to
- event.preventDefault(): Prevent default browser behavior
- event.stopPropagation(): Stop event bubbling

**Form Handling:**
Controlled components are the React way to handle form inputs:

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Login:', { email, password });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
};

**Passing Arguments to Event Handlers:**
Use arrow functions or bind to pass additional arguments:

const TodoList = ({ todos, onDelete }) => {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => onDelete(todo.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

**Performance Considerations:**
- Avoid creating functions inside render methods when possible
- Use useCallback for expensive event handlers
- Consider event delegation for large lists`
      },
      {
        id: 'react-lifecycle',
        title: 'Component Lifecycle',
        content: `Component lifecycle refers to the phases a React component goes through from creation to destruction. Understanding lifecycle helps you perform actions at the right time.

**Functional Components with Hooks:**
Modern React uses hooks to handle lifecycle-like behavior:

**Mounting (Component Creation):**
useEffect with empty dependency array runs after component mounts:

useEffect(() => {
  console.log('Component mounted');
  // Fetch initial data
  fetchUserData();
}, []); // Runs once after mount

**Updating (Re-rendering):**
useEffect without dependency array runs after every render:

useEffect(() => {
  console.log('Component updated');
}); // Runs after every render

useEffect with dependencies runs when dependencies change:

useEffect(() => {
  console.log('Count changed');
}, [count]); // Runs when count changes

**Unmounting (Component Removal):**
Return a cleanup function from useEffect:

useEffect(() => {
  const timer = setInterval(() => {
    console.log('Timer tick');
  }, 1000);
  
  // Cleanup function (like componentWillUnmount)
  return () => {
    clearInterval(timer);
    console.log('Component unmounting');
  };
}, []);

**Class Component Lifecycle (Legacy):**
For understanding legacy code:

**Mounting:**
- constructor(): Initialize state and bind methods
- render(): Return JSX
- componentDidMount(): After component is inserted into DOM

**Updating:**
- render(): Re-render with new props/state
- componentDidUpdate(): After component updates

**Unmounting:**
- componentWillUnmount(): Before component is removed

**Common Patterns:**
1. **Data Fetching:** Use useEffect with empty dependency array
2. **Subscriptions:** Set up in useEffect, clean up in return function
3. **Timers:** Create in useEffect, clear in cleanup function
4. **Event Listeners:** Add in useEffect, remove in cleanup

**Best Practices:**
- Always clean up subscriptions and timers
- Use dependency arrays correctly to avoid infinite loops
- Keep effects focused and specific
- Consider using custom hooks for complex lifecycle logic

**Performance Optimization:**
- Use useMemo for expensive calculations
- Use useCallback for stable function references
- Use React.memo for component memoization
- Split components to minimize re-renders`
      },
      {
        id: 'react-routing',
        title: 'React Router and Navigation',
        content: `React Router enables navigation between different views in single-page applications.

**Installation:**
npm install react-router-dom

**Basic Setup:**
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

**Dynamic Routes:**
<Route path="/user/:id" element={<UserProfile />} />

// Access parameters in component
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id } = useParams();
  return <div>User ID: {id}</div>;
}

**Navigation Hooks:**
- useNavigate(): Programmatic navigation
- useLocation(): Current location info
- useParams(): Route parameters

const navigate = useNavigate();
const handleLogin = () => {
  // After successful login
  navigate('/dashboard');
};

**Protected Routes:**
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

**Nested Routes:**
<Route path="/dashboard" element={<Dashboard />}>
  <Route path="profile" element={<Profile />} />
  <Route path="settings" element={<Settings />} />
</Route>`
      },
      {
        id: 'react-context',
        title: 'Context API and State Management',
        content: `React Context provides a way to share data across components without prop drilling.

**Creating Context:**
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

**Context Provider:**
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

**Using Context:**
function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <header className={theme}>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
    </header>
  );
}

**App Setup:**
function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
    </ThemeProvider>
  );
}

**useReducer for Complex State:**
const initialState = { count: 0, user: null };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + 1 };
    case 'setUser':
      return { ...state, user: action.payload };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>
        Increment
      </button>
    </div>
  );
}

**Best Practices:**
- Use Context for truly global state
- Keep contexts focused and specific
- Consider performance implications
- Use multiple contexts for different concerns`
      }
    ]
  },
  python: {
    id: 'python',
    title: 'Python Programming',
    description: 'Learn Python programming from basics to advanced concepts',
    lessons: [
      {
        id: 'python-intro',
        title: 'Introduction to Python',
        content: `Python is a high-level, interpreted programming language known for its simplicity and readability. Created by Guido van Rossum in 1991, Python has become one of the most popular programming languages in the world.

**Why Python?**
Python's philosophy emphasizes code readability and simplicity, making it an excellent choice for beginners and experienced developers alike.

**Key Features:**
1. **Easy to Learn:** Simple, clear syntax that resembles natural language
2. **Interpreted:** No need to compile code before running
3. **Cross-platform:** Runs on Windows, macOS, Linux, and more
4. **Large Standard Library:** "Batteries included" - extensive built-in modules
5. **Dynamic Typing:** Variables don't need explicit type declarations
6. **Object-Oriented:** Supports OOP principles
7. **Open Source:** Free to use and modify

**Applications:**
- **Web Development:** Django, Flask frameworks
- **Data Science:** NumPy, Pandas, Matplotlib
- **Machine Learning:** TensorFlow, PyTorch, Scikit-learn
- **Automation:** Scripts for repetitive tasks
- **Desktop Applications:** Tkinter, PyQt
- **Game Development:** Pygame
- **Scientific Computing:** SciPy ecosystem

**Python Philosophy (The Zen of Python):**
- Beautiful is better than ugly
- Explicit is better than implicit
- Simple is better than complex
- Readability counts
- There should be one obvious way to do it

**Getting Started:**
1. Install Python from python.org
2. Use IDLE or any text editor/IDE
3. Start with simple print statements
4. Practice with interactive Python shell

**Your First Program:**
print("Hello, World!")

This simple line demonstrates Python's straightforward syntax - no semicolons, no complex setup, just clear, readable code.`
      },
      {
        id: 'python-variables',
        title: 'Variables and Data Types',
        content: `Variables in Python are containers that store data values. Unlike many other languages, Python has dynamic typing, meaning you don't need to declare variable types explicitly.

**Variable Assignment:**
Variables are created when you assign a value:

name = "Alice"
age = 25
height = 5.6
is_student = True

**Variable Naming Rules:**
- Must start with a letter or underscore
- Can contain letters, numbers, and underscores
- Case-sensitive (age and Age are different)
- Cannot use Python keywords (if, for, while, etc.)
- Use descriptive names (good: user_name, bad: x)

**Data Types:**

**1. Numeric Types:**
- int: Whole numbers (42, -17, 0)
- float: Decimal numbers (3.14, -0.5, 2.0)
- complex: Complex numbers (3+4j)

**2. Text Type:**
- str: Strings (text data)
  single_quotes = 'Hello'
  double_quotes = "World"
  multi_line = """This is a
  multi-line string"""

**3. Boolean Type:**
- bool: True or False values
  is_active = True
  is_complete = False

**4. Sequence Types:**
- list: Ordered, changeable collection [1, 2, 3]
- tuple: Ordered, unchangeable collection (1, 2, 3)
- range: Sequence of numbers range(0, 10)

**5. Mapping Type:**
- dict: Key-value pairs {"name": "Alice", "age": 25}

**6. Set Types:**
- set: Unordered collection of unique items {1, 2, 3}

**Type Checking:**
Use type() function to check variable types:
print(type(name))  # <class 'str'>
print(type(age))   # <class 'int'>

**Type Conversion:**
Convert between types when needed:
age_str = str(age)        # Convert int to string
age_float = float(age)    # Convert int to float
price = int("100")        # Convert string to int

**Constants:**
Python doesn't have true constants, but convention uses ALL_CAPS:
PI = 3.14159
MAX_SIZE = 100

**Multiple Assignment:**
x, y, z = 1, 2, 3
a = b = c = 10`
      },
      {
        id: 'python-control',
        title: 'Control Structures',
        content: `Control structures determine the flow of program execution. Python provides several ways to control how your code runs.

**Conditional Statements (if/elif/else):**
Make decisions in your code:

age = 18

if age >= 18:
    print("You are an adult")
elif age >= 13:
    print("You are a teenager")
else:
    print("You are a child")

**Comparison Operators:**
- == : Equal to
- != : Not equal to
- < : Less than
- > : Greater than
- <= : Less than or equal to
- >= : Greater than or equal to

**Logical Operators:**
- and : Both conditions must be True
- or : At least one condition must be True
- not : Reverse the boolean value

Example:
if age >= 18 and has_license:
    print("You can drive")

**Loops:**

**For Loops:**
Iterate over sequences (lists, strings, ranges):

# Iterate over a list
fruits = ["apple", "banana", "orange"]
for fruit in fruits:
    print(fruit)

# Iterate over a range
for i in range(5):  # 0, 1, 2, 3, 4
    print(i)

# Iterate over a string
for letter in "Python":
    print(letter)

**While Loops:**
Repeat while a condition is True:

count = 0
while count < 5:
    print(f"Count is {count}")
    count += 1

**Loop Control:**
- break: Exit the loop completely
- continue: Skip to the next iteration

for i in range(10):
    if i == 3:
        continue  # Skip 3
    if i == 7:
        break     # Stop at 7
    print(i)

**Nested Structures:**
You can nest loops and conditions:

for i in range(3):
    for j in range(3):
        print(f"({i}, {j})")

**List Comprehensions:**
Create lists with concise syntax:

squares = [x**2 for x in range(10)]
even_numbers = [x for x in range(20) if x % 2 == 0]

**Match Statement (Python 3.10+):**
Similar to switch statements in other languages:

def handle_grade(grade):
    match grade:
        case "A":
            return "Excellent"
        case "B":
            return "Good"
        case "C":
            return "Average"
        case _:  # Default case
            return "Invalid grade"`
      },
      {
        id: 'python-functions',
        title: 'Functions',
        content: `Functions are reusable blocks of code that perform specific tasks. They help organize code and avoid repetition.

**Function Definition:**
def greet(name):
    """This function greets someone"""
    return f"Hello, {name}!"

# Call the function
message = greet("Alice")
print(message)  # Output: Hello, Alice!

**Function Components:**
1. **def keyword:** Starts function definition
2. **Function name:** Should be descriptive and follow naming conventions
3. **Parameters:** Input values in parentheses
4. **Docstring:** Optional description of what the function does
5. **Function body:** The code that runs when function is called
6. **Return statement:** Optional, returns a value to the caller

**Parameters and Arguments:**

**Positional Arguments:**
def add(x, y):
    return x + y

result = add(5, 3)  # x=5, y=3

**Keyword Arguments:**
result = add(y=3, x=5)  # Same result, order doesn't matter

**Default Parameters:**
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Bob"))              # Uses default: "Hello, Bob!"
print(greet("Bob", "Hi"))        # Custom greeting: "Hi, Bob!"

**Variable-Length Arguments:**

**\*args (arbitrary positional arguments):**
def sum_all(*numbers):
    return sum(numbers)

print(sum_all(1, 2, 3, 4))  # Output: 10

**\*\*kwargs (arbitrary keyword arguments):**
def print_info(**info):
    for key, value in info.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=25, city="New York")

**Scope:**
Variables have different scopes:

global_var = "I'm global"

def my_function():
    local_var = "I'm local"
    global global_var
    global_var = "Modified global"
    print(local_var)

**Lambda Functions:**
Small, anonymous functions:

square = lambda x: x**2
print(square(5))  # Output: 25

# Used with map, filter, etc.
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))

**Higher-Order Functions:**
Functions that work with other functions:

def apply_operation(numbers, operation):
    return [operation(x) for x in numbers]

def double(x):
    return x * 2

result = apply_operation([1, 2, 3], double)  # [2, 4, 6]

**Recursion:**
Functions can call themselves:

def factorial(n):
    if n <= 1:
        return 1
    else:
        return n * factorial(n - 1)

print(factorial(5))  # Output: 120`
      },
      {
        id: 'python-oop',
        title: 'Object-Oriented Programming',
        content: `Object-Oriented Programming (OOP) is a programming paradigm that organizes code into classes and objects, making it easier to model real-world entities and relationships.

**Classes and Objects:**
A class is a blueprint for creating objects:

class Dog:
    # Class attribute
    species = "Canis familiaris"
    
    def __init__(self, name, age):
        # Instance attributes
        self.name = name
        self.age = age
    
    def bark(self):
        return f"{self.name} says Woof!"
    
    def get_info(self):
        return f"{self.name} is {self.age} years old"

# Create objects (instances)
dog1 = Dog("Buddy", 3)
dog2 = Dog("Charlie", 5)

print(dog1.bark())      # Output: Buddy says Woof!
print(dog2.get_info())  # Output: Charlie is 5 years old

**Key OOP Concepts:**

**1. Encapsulation:**
Bundling data and methods that work on that data within a single unit:

class BankAccount:
    def __init__(self, balance=0):
        self._balance = balance  # Protected attribute
    
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
    
    def get_balance(self):
        return self._balance

**2. Inheritance:**
Create new classes based on existing ones:

class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        pass

class Dog(Animal):  # Dog inherits from Animal
    def speak(self):
        return f"{self.name} barks"

class Cat(Animal):  # Cat inherits from Animal
    def speak(self):
        return f"{self.name} meows"

**3. Polymorphism:**
Objects of different classes can be treated uniformly:

animals = [Dog("Buddy"), Cat("Whiskers")]
for animal in animals:
    print(animal.speak())  # Each calls their own speak method

**Special Methods (Magic Methods):**
Methods with double underscores that provide special functionality:

class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author
    
    def __str__(self):
        return f"{self.title} by {self.author}"
    
    def __len__(self):
        return len(self.title)
    
    def __eq__(self, other):
        return self.title == other.title

book = Book("1984", "George Orwell")
print(str(book))    # Calls __str__
print(len(book))    # Calls __len__

**Properties:**
Control access to attributes:

class Circle:
    def __init__(self, radius):
        self._radius = radius
    
    @property
    def radius(self):
        return self._radius
    
    @radius.setter
    def radius(self, value):
        if value < 0:
            raise ValueError("Radius cannot be negative")
        self._radius = value
    
    @property
    def area(self):
        return 3.14159 * self._radius ** 2

**Class vs Instance Attributes:**
- Class attributes are shared by all instances
- Instance attributes are unique to each object

**Best Practices:**
- Use meaningful class and method names
- Keep classes focused on a single responsibility
- Use inheritance when there's a clear "is-a" relationship
- Prefer composition over inheritance when possible
- Document your classes and methods`
      },
      {
        id: 'python-modules',
        title: 'Modules and Packages',
        content: `Modules help organize Python code into reusable files and packages.

**Creating Modules:**
A module is simply a Python file with functions, classes, and variables.

# math_utils.py
def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

PI = 3.14159

**Importing Modules:**
# Import entire module
import math_utils
result = math_utils.add(5, 3)

# Import specific functions
from math_utils import add, PI
result = add(5, 3)

# Import with alias
import math_utils as math
result = math.add(5, 3)

**Built-in Modules:**
Python comes with many useful modules:

# datetime module
from datetime import datetime, date
now = datetime.now()
today = date.today()

# random module
import random
random_number = random.randint(1, 100)
random_choice = random.choice(['apple', 'banana', 'orange'])

# os module
import os
current_dir = os.getcwd()
os.mkdir('new_folder')

**Packages:**
Packages are directories containing multiple modules.

# Directory structure:
# my_package/
#   __init__.py
#   module1.py
#   module2.py
#   subpackage/
#     __init__.py
#     module3.py

# Import from package
from my_package import module1
from my_package.subpackage import module3

**The __name__ Variable:**
if __name__ == "__main__":
    # Code here runs only when script is executed directly
    print("This script is being run directly")

**Popular Third-Party Packages:**
- requests: HTTP library
- numpy: Numerical computing
- pandas: Data analysis
- matplotlib: Plotting
- flask/django: Web frameworks`
      },
      {
        id: 'python-files',
        title: 'File Handling and I/O',
        content: `Python provides powerful tools for reading from and writing to files.

**Opening Files:**
# Basic file opening
file = open('example.txt', 'r')  # 'r' for read mode
content = file.read()
file.close()

**File Modes:**
- 'r': Read (default)
- 'w': Write (overwrites existing content)
- 'a': Append
- 'x': Create (fails if file exists)
- 'b': Binary mode (e.g., 'rb', 'wb')
- 't': Text mode (default)

**Using Context Managers (Recommended):**
with open('example.txt', 'r') as file:
    content = file.read()
# File automatically closed when exiting the 'with' block

**Reading Files:**
# Read entire file
with open('data.txt', 'r') as file:
    content = file.read()

# Read line by line
with open('data.txt', 'r') as file:
    for line in file:
        print(line.strip())  # strip() removes newline characters

# Read all lines into a list
with open('data.txt', 'r') as file:
    lines = file.readlines()

**Writing Files:**
# Write to file (overwrites existing content)
with open('output.txt', 'w') as file:
    file.write('Hello, World!\n')
    file.write('This is a new line.')

# Append to file
with open('output.txt', 'a') as file:
    file.write('\nThis line is appended.')

**Working with CSV Files:**
import csv

# Reading CSV
with open('data.csv', 'r') as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)

# Writing CSV
data = [['Name', 'Age'], ['Alice', 25], ['Bob', 30]]
with open('output.csv', 'w', newline='') as file:
    writer = csv.writer(file)
    writer.writerows(data)

**Working with JSON:**
import json

# Reading JSON
with open('data.json', 'r') as file:
    data = json.load(file)

# Writing JSON
data = {'name': 'Alice', 'age': 25}
with open('output.json', 'w') as file:
    json.dump(data, file, indent=2)

**Error Handling:**
try:
    with open('nonexistent.txt', 'r') as file:
        content = file.read()
except FileNotFoundError:
    print('File not found!')
except PermissionError:
    print('Permission denied!')`
      },
      {
        id: 'python-error-handling',
        title: 'Error Handling and Debugging',
        content: `Proper error handling makes your Python programs more robust and user-friendly.

**Types of Errors:**
1. **Syntax Errors:** Code doesn't follow Python syntax rules
2. **Runtime Errors:** Errors that occur during execution
3. **Logic Errors:** Code runs but produces incorrect results

**Common Exceptions:**
- ValueError: Invalid value for operation
- TypeError: Wrong data type
- IndexError: List index out of range
- KeyError: Dictionary key doesn't exist
- FileNotFoundError: File doesn't exist
- ZeroDivisionError: Division by zero

**Try-Except Blocks:**
try:
    number = int(input('Enter a number: '))
    result = 10 / number
    print(f'Result: {result}')
except ValueError:
    print('Please enter a valid number')
except ZeroDivisionError:
    print('Cannot divide by zero')

**Multiple Exceptions:**
try:
    # risky code
    pass
except (ValueError, TypeError) as e:
    print(f'Error occurred: {e}')

**Catch All Exceptions:**
try:
    # risky code
    pass
except Exception as e:
    print(f'An error occurred: {e}')

**Finally Block:**
try:
    file = open('data.txt', 'r')
    # process file
except FileNotFoundError:
    print('File not found')
finally:
    # This always executes
    print('Cleanup completed')

**Raising Exceptions:**
def divide(a, b):
    if b == 0:
        raise ValueError('Cannot divide by zero')
    return a / b

**Custom Exceptions:**
class CustomError(Exception):
    def __init__(self, message):
        self.message = message
        super().__init__(self.message)

def validate_age(age):
    if age < 0:
        raise CustomError('Age cannot be negative')
    if age > 150:
        raise CustomError('Age seems unrealistic')

**Debugging Techniques:**
1. **Print Statements:** Simple but effective
2. **Python Debugger (pdb):**
   import pdb
   pdb.set_trace()  # Sets a breakpoint

3. **Logging:**
   import logging
   logging.basicConfig(level=logging.DEBUG)
   logging.debug('Debug message')
   logging.info('Info message')
   logging.warning('Warning message')
   logging.error('Error message')

**Best Practices:**
- Be specific with exception handling
- Don't ignore exceptions silently
- Use logging instead of print for debugging
- Write defensive code that anticipates errors
- Test edge cases and error conditions`
      }
    ]
  },
  mathematics: {
    id: 'mathematics',
    title: 'Mathematics Fundamentals',
    description: 'Essential mathematical concepts for students',
    lessons: [
      {
        id: 'math-algebra',
        title: 'Algebra Basics',
        content: `Algebra is a branch of mathematics that uses letters and symbols to represent numbers and quantities in formulas and equations.

**Variables and Constants:**
- Variables: Letters that represent unknown or changing values (x, y, a, b)
- Constants: Fixed numbers that don't change (5, -3, π, e)

**Algebraic Expressions:**
An algebraic expression is a combination of variables, constants, and operations:
- 3x + 5
- 2y - 7x + 10
- x² + 4x - 3

**Terms, Coefficients, and Like Terms:**
- Term: A single part of an expression (3x, -7, 5y²)
- Coefficient: The number part of a term (in 3x, the coefficient is 3)
- Like terms: Terms with the same variable and power (3x and 7x are like terms)

**Combining Like Terms:**
Add or subtract coefficients of like terms:
3x + 5x = 8x
7y - 2y = 5y
4x + 3y + 2x - y = 6x + 2y

**The Distributive Property:**
a(b + c) = ab + ac

Examples:
3(x + 4) = 3x + 12
-2(y - 5) = -2y + 10
(x + 3)(x + 2) = x² + 2x + 3x + 6 = x² + 5x + 6

**Solving Linear Equations:**
An equation states that two expressions are equal.

Steps to solve:
1. Simplify both sides
2. Get variables on one side, constants on the other
3. Isolate the variable

Example: 3x + 7 = 22
3x = 22 - 7    (subtract 7 from both sides)
3x = 15
x = 5          (divide both sides by 3)

**Word Problems:**
Translate real-world situations into algebraic expressions:

"A number increased by 8 equals 15"
Let x = the number
x + 8 = 15
x = 7

**Inequalities:**
Similar to equations but use <, >, ≤, ≥ instead of =
When multiplying or dividing by a negative number, flip the inequality sign.

Example: -2x + 6 > 10
-2x > 4
x < -2    (flipped the sign when dividing by -2)`
      },
      {
        id: 'math-geometry',
        title: 'Geometry Fundamentals',
        content: `Geometry is the study of shapes, sizes, positions, and properties of space. It deals with points, lines, angles, surfaces, and solids.

**Basic Elements:**

**Points, Lines, and Planes:**
- Point: A location in space, no size (represented by a dot)
- Line: Extends infinitely in both directions, no thickness
- Line segment: Part of a line with two endpoints
- Ray: Part of a line with one endpoint, extends infinitely in one direction
- Plane: Flat surface extending infinitely in all directions

**Angles:**
An angle is formed by two rays sharing a common endpoint (vertex).

**Types of Angles:**
- Acute angle: Less than 90°
- Right angle: Exactly 90°
- Obtuse angle: Greater than 90° but less than 180°
- Straight angle: Exactly 180°
- Reflex angle: Greater than 180° but less than 360°

**Angle Relationships:**
- Complementary angles: Two angles that sum to 90°
- Supplementary angles: Two angles that sum to 180°
- Vertical angles: Opposite angles formed by intersecting lines (always equal)

**Triangles:**
A polygon with three sides and three angles.

**Classification by Sides:**
- Equilateral: All sides equal
- Isosceles: Two sides equal
- Scalene: All sides different

**Classification by Angles:**
- Acute: All angles less than 90°
- Right: One angle equals 90°
- Obtuse: One angle greater than 90°

**Triangle Properties:**
- Sum of interior angles = 180°
- Exterior angle equals sum of two non-adjacent interior angles
- Triangle inequality: Sum of any two sides > third side

**Quadrilaterals:**
Four-sided polygons.

**Types:**
- Square: All sides equal, all angles 90°
- Rectangle: Opposite sides equal, all angles 90°
- Rhombus: All sides equal, opposite angles equal
- Parallelogram: Opposite sides parallel and equal
- Trapezoid: One pair of parallel sides

**Circles:**
- Radius: Distance from center to any point on circle
- Diameter: Distance across circle through center (2 × radius)
- Circumference: Distance around the circle = 2πr
- Area: Space inside the circle = πr²

**Perimeter and Area Formulas:**
- Rectangle: P = 2(l + w), A = l × w
- Triangle: A = ½ × base × height
- Circle: C = 2πr, A = πr²
- Square: P = 4s, A = s²

**Coordinate Geometry:**
- Points plotted using (x, y) coordinates
- Distance formula: d = √[(x₂-x₁)² + (y₂-y₁)²]
- Midpoint formula: M = ((x₁+x₂)/2, (y₁+y₂)/2)`
      },
      {
        id: 'math-statistics',
        title: 'Statistics and Probability',
        content: `Statistics is the science of collecting, organizing, analyzing, and interpreting data. Probability measures the likelihood of events occurring.

**Statistics:**

**Types of Data:**
- Qualitative (Categorical): Non-numerical data (colors, names, categories)
- Quantitative (Numerical): Numerical data that can be measured
  - Discrete: Countable values (number of students)
  - Continuous: Any value within a range (height, weight)

**Measures of Central Tendency:**

**Mean (Average):**
Sum of all values divided by the number of values
Mean = (x₁ + x₂ + ... + xₙ) / n

Example: Test scores: 85, 92, 78, 90, 88
Mean = (85 + 92 + 78 + 90 + 88) / 5 = 433 / 5 = 86.6

**Median:**
The middle value when data is arranged in order
For odd number of values: the middle value
For even number of values: average of two middle values

Example: 78, 85, 88, 90, 92 → Median = 88

**Mode:**
The value that appears most frequently
Data can have one mode, multiple modes, or no mode

**Measures of Spread:**

**Range:**
Difference between highest and lowest values
Range = Maximum - Minimum

**Standard Deviation:**
Measures how spread out data is from the mean
- Small standard deviation: data clustered around mean
- Large standard deviation: data spread out

**Data Visualization:**
- Bar graphs: Compare categories
- Histograms: Show distribution of continuous data
- Line graphs: Show trends over time
- Pie charts: Show parts of a whole
- Scatter plots: Show relationships between variables

**Probability:**

**Basic Concepts:**
- Experiment: An action with uncertain outcomes
- Sample space: All possible outcomes
- Event: One or more outcomes
- Probability: Measure of likelihood (0 to 1, or 0% to 100%)

**Probability Formula:**
P(Event) = Number of favorable outcomes / Total number of possible outcomes

**Example:** Rolling a die
- Sample space: {1, 2, 3, 4, 5, 6}
- P(rolling a 3) = 1/6
- P(rolling an even number) = 3/6 = 1/2

**Types of Events:**
- Independent: One event doesn't affect the other
- Dependent: One event affects the probability of another
- Mutually exclusive: Events cannot happen at the same time

**Probability Rules:**
- P(A or B) = P(A) + P(B) - P(A and B)
- P(A and B) = P(A) × P(B) [if independent]
- P(not A) = 1 - P(A)

**Applications:**
Statistics and probability are used in:
- Scientific research
- Business decision making
- Quality control
- Sports analysis
- Weather forecasting
- Medical research`
      },
      {
        id: 'math-calculus',
        title: 'Introduction to Calculus',
        content: `Calculus is the mathematical study of change and motion. It has two main branches: differential calculus (derivatives) and integral calculus (integrals).

**Limits:**
The foundation of calculus. A limit describes the behavior of a function as it approaches a particular point.

**Notation:** lim[x→a] f(x) = L
This reads: "The limit of f(x) as x approaches a equals L"

**Intuitive Understanding:**
What value does the function approach (not necessarily reach) as x gets closer to a specific value?

**Example:**
f(x) = (x² - 1)/(x - 1)
As x approaches 1, the function approaches 2, even though it's undefined at x = 1.

**Derivatives:**
The derivative measures the rate of change or slope of a function at any point.

**Geometric Interpretation:**
The derivative at a point is the slope of the tangent line to the curve at that point.

**Notation:** f'(x) or df/dx or dy/dx

**Basic Derivative Rules:**
- Constant rule: If f(x) = c, then f'(x) = 0
- Power rule: If f(x) = xⁿ, then f'(x) = nxⁿ⁻¹
- Sum rule: (f + g)' = f' + g'
- Product rule: (fg)' = f'g + fg'
- Chain rule: (f(g(x)))' = f'(g(x)) × g'(x)

**Examples:**
- f(x) = x³ → f'(x) = 3x²
- f(x) = 5x² + 3x - 7 → f'(x) = 10x + 3
- f(x) = sin(x) → f'(x) = cos(x)

**Applications of Derivatives:**
- Finding maximum and minimum values
- Optimization problems
- Rates of change in physics
- Economics (marginal cost, revenue)
- Biology (population growth rates)

**Critical Points:**
Points where f'(x) = 0 or f'(x) is undefined
These points often correspond to peaks, valleys, or inflection points

**Integrals:**
Integration is the reverse process of differentiation. It finds the area under a curve or the total accumulated change.

**Indefinite Integrals:**
∫ f(x) dx = F(x) + C
Where F'(x) = f(x) and C is the constant of integration

**Basic Integration Rules:**
- ∫ xⁿ dx = (xⁿ⁺¹)/(n+1) + C (n ≠ -1)
- ∫ 1 dx = x + C
- ∫ sin(x) dx = -cos(x) + C
- ∫ cos(x) dx = sin(x) + C

**Definite Integrals:**
∫[a to b] f(x) dx
Represents the exact area under the curve from x = a to x = b

**Fundamental Theorem of Calculus:**
Links derivatives and integrals:
∫[a to b] f(x) dx = F(b) - F(a)
Where F'(x) = f(x)

**Applications of Integration:**
- Finding areas under curves
- Volume calculations
- Distance from velocity
- Total accumulated quantities
- Physics (work, center of mass)

**Real-World Applications:**
- Physics: velocity, acceleration, motion
- Economics: profit maximization, cost minimization
- Biology: population models, drug concentration
- Engineering: optimization of designs
- Statistics: probability distributions

**Connection Between Derivatives and Integrals:**
They are inverse operations - differentiation and integration "undo" each other, similar to how addition and subtraction are inverse operations.`
      },
      {
        id: 'math-trigonometry',
        title: 'Trigonometry',
        content: `Trigonometry is the study of triangles and the relationships between their angles and sides. It has extensive applications in physics, engineering, and many other fields.

**Right Triangle Trigonometry:**

**The Trigonometric Ratios:**
In a right triangle with angle θ:

**SOH CAH TOA:**
- **Sine (sin):** Opposite / Hypotenuse
- **Cosine (cos):** Adjacent / Hypotenuse  
- **Tangent (tan):** Opposite / Adjacent

**Reciprocal Functions:**
- **Cosecant (csc):** 1/sin = Hypotenuse/Opposite
- **Secant (sec):** 1/cos = Hypotenuse/Adjacent
- **Cotangent (cot):** 1/tan = Adjacent/Opposite

**Special Right Triangles:**

**45-45-90 Triangle:**
Sides in ratio 1 : 1 : √2
- sin(45°) = cos(45°) = √2/2
- tan(45°) = 1

**30-60-90 Triangle:**
Sides in ratio 1 : √3 : 2
- sin(30°) = 1/2, cos(30°) = √3/2, tan(30°) = √3/3
- sin(60°) = √3/2, cos(60°) = 1/2, tan(60°) = √3

**Unit Circle:**
A circle with radius 1 centered at the origin. 
- Any point on the unit circle can be written as (cos θ, sin θ)
- Extends trigonometry beyond right triangles to all angles

**Radian Measure:**
An alternative to degrees for measuring angles.
- 180° = π radians
- 360° = 2π radians
- 1 radian ≈ 57.3°

**Common Angles in Degrees and Radians:**
- 0° = 0 rad
- 30° = π/6 rad
- 45° = π/4 rad
- 60° = π/3 rad
- 90° = π/2 rad
- 180° = π rad

**Trigonometric Functions of Common Angles:**
θ     | sin θ | cos θ | tan θ
------|-------|-------|---------
0°    | 0     | 1     | 0
30°   | 1/2   | √3/2  | √3/3
45°   | √2/2  | √2/2  | 1
60°   | √3/2  | 1/2   | √3
90°   | 1     | 0     | undefined

**Trigonometric Identities:**
Fundamental identities that are always true:

**Pythagorean Identities:**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = csc²θ

**Sum and Difference Formulas:**
- sin(A ± B) = sinA cosB ± cosA sinB
- cos(A ± B) = cosA cosB ∓ sinA sinB
- tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB)

**Applications:**
- Physics: Wave motion, oscillations
- Engineering: Signal processing, construction
- Navigation: GPS, surveying
- Computer graphics: Rotations, animations`
      },
      {
        id: 'math-functions',
        title: 'Functions and Graphs',
        content: `Functions are mathematical relationships that assign exactly one output to each input.

**Function Notation:**
f(x) = 2x + 3
- f is the function name
- x is the input (independent variable)
- f(x) is the output (dependent variable)

**Domain and Range:**
- **Domain:** Set of all possible input values
- **Range:** Set of all possible output values

Example: f(x) = √x
- Domain: x ≥ 0 (can't take square root of negative numbers)
- Range: f(x) ≥ 0 (square roots are non-negative)

**Types of Functions:**

**Linear Functions:**
f(x) = mx + b
- m is the slope (rate of change)
- b is the y-intercept
- Graph is a straight line

**Quadratic Functions:**
f(x) = ax² + bx + c
- Graph is a parabola
- Opens upward if a > 0, downward if a < 0
- Vertex at x = -b/(2a)

**Exponential Functions:**
f(x) = aˣ (a > 0, a ≠ 1)
- Rapid growth or decay
- Always positive
- Passes through (0, 1)

**Logarithmic Functions:**
f(x) = log_a(x)
- Inverse of exponential functions
- Domain: x > 0
- Passes through (1, 0)

**Function Transformations:**
- f(x) + k: Vertical shift up k units
- f(x) - k: Vertical shift down k units
- f(x + h): Horizontal shift left h units
- f(x - h): Horizontal shift right h units
- af(x): Vertical stretch by factor a
- f(ax): Horizontal compression by factor 1/a
- -f(x): Reflection over x-axis
- f(-x): Reflection over y-axis

**Composite Functions:**
(f ∘ g)(x) = f(g(x))
Apply g first, then apply f to the result

**Inverse Functions:**
If f(a) = b, then f⁻¹(b) = a
- Graphs are reflections over y = x
- Only one-to-one functions have inverses

**Graphing Tips:**
1. Find key points (intercepts, vertex, asymptotes)
2. Determine domain and range
3. Check for symmetry
4. Identify transformations from parent function`
      },
      {
        id: 'math-sequences',
        title: 'Sequences and Series',
        content: `Sequences are ordered lists of numbers, while series are the sums of sequence terms.

**Sequences:**
A sequence is a function whose domain is the positive integers.

**Arithmetic Sequences:**
Each term differs from the previous by a constant amount (common difference d).

General term: aₙ = a₁ + (n-1)d
- a₁ = first term
- d = common difference
- n = term number

Example: 3, 7, 11, 15, 19, ...
- a₁ = 3, d = 4
- aₙ = 3 + (n-1)4 = 4n - 1

**Geometric Sequences:**
Each term is found by multiplying the previous term by a constant (common ratio r).

General term: aₙ = a₁ × r^(n-1)

Example: 2, 6, 18, 54, 162, ...
- a₁ = 2, r = 3
- aₙ = 2 × 3^(n-1)

**Series:**
The sum of the terms of a sequence.

**Arithmetic Series:**
Sum of first n terms: Sₙ = n/2[2a₁ + (n-1)d]
Or: Sₙ = n/2(a₁ + aₙ)

Example: Sum of first 10 terms of 3, 7, 11, 15, ...
S₁₀ = 10/2[2(3) + (10-1)4] = 5[6 + 36] = 210

**Geometric Series:**
Sum of first n terms: Sₙ = a₁(1-rⁿ)/(1-r) when r ≠ 1

**Infinite Geometric Series:**
If |r| < 1, the infinite sum exists:
S∞ = a₁/(1-r)

Example: 1 + 1/2 + 1/4 + 1/8 + ...
- a₁ = 1, r = 1/2
- S∞ = 1/(1-1/2) = 2

**Fibonacci Sequence:**
Each term is the sum of the two preceding terms:
1, 1, 2, 3, 5, 8, 13, 21, 34, ...

**Applications:**
- Finance: Compound interest, annuities
- Computer Science: Algorithm analysis
- Biology: Population growth models
- Physics: Wave interference patterns\`

**Pythagorean Identities:**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ  
- 1 + cot²θ = csc²θ

**Angle Addition Formulas:**
- sin(A + B) = sin A cos B + cos A sin B
- cos(A + B) = cos A cos B - sin A sin B
- tan(A + B) = (tan A + tan B)/(1 - tan A tan B)

**Double Angle Formulas:**
- sin(2θ) = 2 sin θ cos θ
- cos(2θ) = cos²θ - sin²θ = 2cos²θ - 1 = 1 - 2sin²θ
- tan(2θ) = 2tan θ/(1 - tan²θ)

**Law of Sines:**
For any triangle with sides a, b, c opposite to angles A, B, C:
a/sin A = b/sin B = c/sin C

**Law of Cosines:**
For any triangle:
c² = a² + b² - 2ab cos C

**Applications:**
- Navigation and GPS systems
- Engineering and construction
- Physics (waves, oscillations)
- Computer graphics and animation
- Astronomy and satellite tracking
- Music and sound analysis
- Architecture and design

**Graphing Trigonometric Functions:**
- sin x and cos x have period 2π, amplitude 1
- tan x has period π, vertical asymptotes
- Transformations: y = A sin(Bx + C) + D
  - A: amplitude
  - B: frequency (period = 2π/B)
  - C: phase shift
  - D: vertical shift`
      }
    ]
  }
};