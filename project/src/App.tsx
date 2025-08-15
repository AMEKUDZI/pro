import React, { useState, useEffect } from 'react';
import { BookOpen, X, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { auth, db } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { QuizResult } from './components/QuizResult';

interface User {
  id: string;
  name: string;
  email: string;
  completedLessons?: string[];
  quizScores?: {[key: string]: number[]};
}

const courses = {
  javascript: { 
    title: 'JavaScript Basics', 
    lessons: [
      {
        title: 'Variables and Data Types',
        content: `Variables are containers that store data values. In JavaScript, you can declare variables using var, let, or const.

**Variable Declaration:**
• var: Function-scoped, can be redeclared
• let: Block-scoped, can be updated
• const: Block-scoped, cannot be updated

**Data Types:**
• Number: 42, 3.14
• String: "Hello World"
• Boolean: true, false
• Array: [1, 2, 3]
• Object: {name: "John", age: 30}

**Examples:**
let name = "Alice";
const age = 25;
var isStudent = true;`
      },
      {
        title: 'Functions',
        content: `Functions are reusable blocks of code that perform specific tasks.

**Function Declaration:**
function greet(name) {
    return "Hello, " + name + "!";
}

**Arrow Functions:**
const greet = (name) => {
    return \`Hello, \${name}!\`;
};

**Function Parameters:**
• Parameters are variables in function definition
• Arguments are values passed when calling function
• Default parameters: function greet(name = "World")

**Return Statement:**
• Functions return undefined by default
• Use return to send value back to caller`
      },
      {
        title: 'Objects and Arrays',
        content: `Objects and arrays are complex data types for storing multiple values.

**Objects:**
const person = {
    name: "John",
    age: 30,
    city: "New York"
};

**Accessing Properties:**
• Dot notation: person.name
• Bracket notation: person["name"]

**Arrays:**
const fruits = ["apple", "banana", "orange"];

**Array Methods:**
• push(): Add to end
• pop(): Remove from end
• length: Get array size
• indexOf(): Find element position`
      },
      {
        title: 'DOM Manipulation',
        content: `The DOM represents HTML structure as objects that JavaScript can manipulate.

**Selecting Elements:**
• getElementById(): Select by ID
• querySelector(): Select using CSS selectors
• getElementsByClassName(): Select by class

**Modifying Elements:**
• innerHTML: Change HTML content
• textContent: Change text content
• style: Modify CSS properties

**Event Handling:**
button.addEventListener('click', function() {
    alert('Button clicked!');
});

**Common Events:**
• click: Mouse click
• change: Input value change
• submit: Form submission`
      },
      {
        title: 'Loops and Conditions',
        content: `Loops and conditions control the flow of your JavaScript programs.

**If Statements:**
if (age >= 18) {
    console.log("You are an adult");
} else {
    console.log("You are a minor");
}

**For Loops:**
for (let i = 0; i < 5; i++) {
    console.log(i);
}

**While Loops:**
let count = 0;
while (count < 3) {
    console.log(count);
    count++;
}

**Switch Statements:**
switch (day) {
    case 'Monday':
        console.log('Start of work week');
        break;
    case 'Friday':
        console.log('TGIF!');
        break;
    default:
        console.log('Regular day');
}`
      },
      {
        title: 'Basic Events',
        content: `Events make web pages interactive by responding to user actions.

**Click Events:**
button.onclick = function() {
    alert('Button was clicked!');
};

**Form Events:**
form.onsubmit = function() {
    console.log('Form submitted');
};

**Mouse Events:**
• onclick: When element is clicked
• onmouseover: When mouse enters element
• onmouseout: When mouse leaves element

**Keyboard Events:**
• onkeydown: When key is pressed
• onkeyup: When key is released

**Simple Example:**
document.getElementById('myButton').onclick = function() {
    document.getElementById('message').innerHTML = 'Hello World!';
};`
      }
    ]
  },
  react: { 
    title: 'React Basics', 
    lessons: [
      {
        title: 'Components',
        content: `Components are the building blocks of React applications. They are reusable pieces of UI.

**Function Components:**
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

**JSX Rules:**
• Must have one parent element
• Use className instead of class
• Close all tags
• Use {} for JavaScript expressions

**Component Benefits:**
• Reusable code
• Easier to maintain
• Better organization
• Testable units`
      },
      {
        title: 'State and Props',
        content: `State and props are fundamental concepts for managing data in React.

**State with useState:**
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

**Props:**
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

**Props Characteristics:**
• Read-only (immutable)
• Passed from parent to child
• Can be any data type`
      },
      {
        title: 'useEffect Hook',
        content: `useEffect handles side effects in functional components.

**Basic Usage:**
import { useEffect, useState } from 'react';

function Timer() {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return <p>Timer: {seconds}s</p>;
}

**Dependency Array:**
• [] - runs once after mount
• [value] - runs when value changes
• No array - runs after every render`
      },
      {
        title: 'Handling Events',
        content: `Events in React allow components to respond to user interactions.

**Button Click:**
function Button() {
  const handleClick = () => {
    alert('Button clicked!');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

**Form Input:**
function TextInput() {
  const [text, setText] = useState('');
  
  return (
    <input 
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Type here"
    />
  );
}

**Form Submit:**
function Form() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}`
      },
      {
        title: 'Lists and Keys',
        content: `Rendering lists of data is common in React applications.

**Basic List:**
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Orange'];
  
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}

**List with Objects:**
function UserList() {
  const users = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ];
  
  return (
    <div>
      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
        </div>
      ))}
    </div>
  );
}

**Key Rules:**
• Always provide a key prop
• Keys should be unique
• Use stable IDs when possible`
      }
    ]
  },
  python: { 
    title: 'Python Basics', 
    lessons: [
      {
        title: 'Python Syntax',
        content: `Python uses indentation to define code blocks and has simple, readable syntax.

**Basic Syntax:**
# This is a comment
print("Hello, World!")

**Variables:**
name = "Alice"
age = 25
height = 5.6
is_student = True

**Indentation:**
if age >= 18:
    print("Adult")
else:
    print("Minor")

**Key Features:**
• Case-sensitive
• No semicolons needed
• Indentation matters
• Dynamic typing`
      },
      {
        title: 'Data Types',
        content: `Python has several built-in data types for different kinds of data.

**Numeric Types:**
• int: 42, -17
• float: 3.14, -0.5
• complex: 3+4j

**Text Type:**
• str: "Hello", 'World'

**Boolean Type:**
• bool: True, False

**Collection Types:**
• list: [1, 2, 3]
• tuple: (1, 2, 3)
• dict: {"name": "Alice", "age": 25}
• set: {1, 2, 3}

**Type Checking:**
print(type(42))  # <class 'int'>
print(type("Hello"))  # <class 'str'>`
      },
      {
        title: 'Control Structures',
        content: `Control structures determine the flow of program execution.

**For Loops:**
for i in range(5):
    print(i)

for fruit in ["apple", "banana"]:
    print(fruit)

**While Loops:**
count = 0
while count < 5:
    print(count)
    count += 1

**Conditional Statements:**
if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")

**Loop Control:**
• break: Exit loop
• continue: Skip iteration`
      },
      {
        title: 'Functions',
        content: `Functions are reusable blocks of code that perform specific tasks.

**Function Definition:**
def greet(name):
    return f"Hello, {name}!"

**Calling Functions:**
message = greet("Alice")
print(message)

**Parameters:**
• Positional: greet("Alice")
• Keyword: greet(name="Alice")
• Default: def greet(name="World")

**Variable Arguments:**
def sum_all(*numbers):
    return sum(numbers)

result = sum_all(1, 2, 3, 4)

**Lambda Functions:**
square = lambda x: x**2
print(square(5))  # 25`
      }
    ]
  },
  math: { 
    title: 'Math Basics', 
    lessons: [
      {
        title: 'Algebra Basics',
        content: `Algebra uses letters and symbols to represent numbers and quantities in formulas and equations.

**Variables and Constants:**
• Variables: x, y, a, b (unknown values)
• Constants: 5, -3, π (fixed values)

**Algebraic Expressions:**
• 3x + 5
• 2y - 7x + 10
• x² + 4x - 3

**Solving Linear Equations:**
Example: 3x + 7 = 22
1. Subtract 7: 3x = 15
2. Divide by 3: x = 5

**The Distributive Property:**
a(b + c) = ab + ac

Example: 3(x + 4) = 3x + 12`
      },
      {
        title: 'Geometry',
        content: `Geometry studies shapes, sizes, positions, and properties of space.

**Basic Elements:**
• Point: Location in space (no size)
• Line: Extends infinitely in both directions
• Plane: Flat surface extending infinitely

**Angles:**
• Acute: Less than 90°
• Right: Exactly 90°
• Obtuse: Greater than 90°
• Straight: Exactly 180°

**Triangles:**
• Equilateral: All sides equal
• Isosceles: Two sides equal
• Scalene: All sides different

**Area Formulas:**
• Rectangle: length × width
• Triangle: ½ × base × height
• Circle: πr²`
      },
      {
        title: 'Statistics',
        content: `Statistics involves collecting, organizing, analyzing, and interpreting data.

**Measures of Central Tendency:**

**Mean (Average):**
Sum of all values ÷ number of values
Example: (85 + 92 + 78 + 90 + 88) ÷ 5 = 86.6

**Median:**
Middle value when data is ordered
Example: 78, 85, 88, 90, 92 → Median = 88

**Mode:**
Most frequently occurring value

**Range:**
Difference between highest and lowest values
Range = Maximum - Minimum

**Data Visualization:**
• Bar graphs: Compare categories
• Line graphs: Show trends over time
• Pie charts: Show parts of a whole`
      }
    ]
  }
};

const quizzes = {
  javascript: { 
    title: 'JavaScript Quiz', 
    questions: [
      {
        question: 'What keyword is used to declare a block-scoped variable?',
        options: ['var', 'let', 'const', 'function'],
        correct: 1
      },
      {
        question: 'Which method adds an element to the end of an array?',
        options: ['pop()', 'push()', 'shift()', 'unshift()'],
        correct: 1
      },
      {
        question: 'What does DOM stand for?',
        options: ['Document Object Model', 'Data Object Management', 'Dynamic Object Method', 'Document Oriented Model'],
        correct: 0
      },
      {
        question: 'Which operator is used for strict equality?',
        options: ['==', '===', '=', '!='],
        correct: 1
      },
      {
        question: 'What does the spread operator (...) do?',
        options: ['Creates arrays', 'Expands arrays/objects', 'Deletes elements', 'Sorts arrays'],
        correct: 1
      },
      {
        question: 'Which loop runs a specific number of times?',
        options: ['while loop', 'for loop', 'do-while loop', 'foreach loop'],
        correct: 1
      },
      {
        question: 'What does the onclick event do?',
        options: ['Runs when page loads', 'Runs when element is clicked', 'Runs when form submits', 'Runs when page closes'],
        correct: 1
      },
      {
        question: 'Which statement is used for decision making?',
        options: ['for', 'while', 'if', 'function'],
        correct: 2
      }
    ]
  },
  react: { 
    title: 'React Quiz', 
    questions: [
      {
        question: 'What is JSX?',
        options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'],
        correct: 0
      },
      {
        question: 'Which hook is used to manage state in functional components?',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correct: 1
      },
      {
        question: 'What is the Virtual DOM?',
        options: ['Real DOM element', 'JavaScript representation of DOM', 'CSS framework', 'Database'],
        correct: 1
      },
      {
        question: 'What does useEffect do?',
        options: ['Manages state', 'Handles side effects', 'Creates components', 'Styles elements'],
        correct: 1
      },
      {
        question: 'How do you handle a button click in React?',
        options: ['onclick', 'onClick', 'onPress', 'onTap'],
        correct: 1
      },
      {
        question: 'What prop is required when rendering lists?',
        options: ['id', 'key', 'index', 'value'],
        correct: 1
      },
      {
        question: 'How do you prevent form default submission?',
        options: ['e.stop()', 'e.preventDefault()', 'e.cancel()', 'e.block()'],
        correct: 1
      }
    ]
  },
  python: { 
    title: 'Python Quiz', 
    questions: [
      {
        question: 'Which of these is NOT a valid Python data type?',
        options: ['int', 'float', 'char', 'bool'],
        correct: 2
      },
      {
        question: 'How do you create a list in Python?',
        options: ['list = (1, 2, 3)', 'list = [1, 2, 3]', 'list = {1, 2, 3}', 'list = <1, 2, 3>'],
        correct: 1
      },
      {
        question: 'Which operator is used for floor division?',
        options: ['/', '//', '%', '**'],
        correct: 1
      },
      {
        question: 'What does len() function return?',
        options: ['Last element', 'Number of elements', 'First element', 'Sum of elements'],
        correct: 1
      }
    ]
  },
  math: { 
    title: 'Math Quiz', 
    questions: [
      {
        question: 'What is 5! (5 factorial)?',
        options: ['25', '120', '15', '100'],
        correct: 1
      },
      {
        question: 'What is the area of a triangle with base 6 and height 8?',
        options: ['48', '24', '14', '32'],
        correct: 1
      },
      {
        question: 'What is the formula for the area of a circle?',
        options: ['2πr', 'πr²', 'πd', '2πr²'],
        correct: 1
      },
      {
        question: 'What is the mean of: 2, 4, 6, 8, 10?',
        options: ['5', '6', '7', '8'],
        correct: 1
      }
    ]
  }
};

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authModal, setAuthModal] = useState<'login' | 'signup' | 'forgot' | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [currentView, setCurrentView] = useState<'dashboard' | 'course' | 'quiz' | 'quiz-result'>(() => {
    return (localStorage.getItem('currentView') as 'dashboard' | 'course' | 'quiz' | 'quiz-result') || 'dashboard';
  });
  const [selectedCourse, setSelectedCourse] = useState<string>(() => {
    return localStorage.getItem('selectedCourse') || '';
  });
  const [selectedQuiz, setSelectedQuiz] = useState<string>(() => {
    return localStorage.getItem('selectedQuiz') || '';
  });
  const [quizAnswers, setQuizAnswers] = useState<{[key: number]: number}>({});
  const [quizResult, setQuizResult] = useState<{score: number, total: number, passed: boolean} | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<{[key: string]: number[]}>({});
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string>('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
      setLoading(false);
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          name: firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email || '',
          completedLessons: [],
          quizScores: {}
        });
        // Load user data in background
        getDoc(doc(db, 'users', firebaseUser.uid)).then(userDoc => {
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setCompletedLessons(userData.completedLessons || []);
            setQuizScores(userData.quizScores || {});
            console.log('Loaded user data:', userData);
          } else {
            console.log('No user document found');
          }
        }).catch(error => {
          console.error('Error loading user data:', error);
        });
      } else {
        setUser(null);
        setCompletedLessons([]);
        setQuizScores({});
      }
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    
    // Basic validation
    if (!formData.email.trim()) {
      setAuthError('Please enter your email address.');
      setAuthLoading(false);
      return;
    }
    
    if (authModal !== 'forgot' && !formData.password.trim()) {
      setAuthError('Please enter your password.');
      setAuthLoading(false);
      return;
    }
    
    if (authModal !== 'forgot' && formData.password.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      setAuthLoading(false);
      return;
    }
    
    try {
      if (authModal === 'forgot') {
        await sendPasswordResetEmail(auth, formData.email);
        setAuthError('');
        alert('Password reset email sent! Check your inbox.');
        setAuthModal('login');
        setFormData({ name: '', email: formData.email, password: '' });
        setAuthLoading(false);
        return;
      }
      
      if (authModal === 'signup') {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await setDoc(doc(db, 'users', userCredential.user.uid), {
          name: formData.name || formData.email.split('@')[0],
          email: formData.email,
          completedLessons: [],
          quizScores: {},
          createdAt: new Date().toISOString()
        });
      } else {
        await signInWithEmailAndPassword(auth, formData.email, formData.password);
      }
      
      setAuthModal(null);
      setFormData({ name: '', email: '', password: '' });
      setAuthError('');
    } catch (error: any) {
      let errorMessage = '';
      
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found. Please sign up first.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Try again or reset password.';
          break;
        case 'auth/invalid-credential':
          errorMessage = 'Invalid email or password. Please check and try again.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Please enter a valid email address.';
          break;
        case 'auth/email-already-in-use':
          errorMessage = 'Account exists. Please sign in instead.';
          setAuthModal('login');
          break;
        case 'auth/weak-password':
          errorMessage = 'Password too weak. Use at least 6 characters.';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Check connection and try again.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many attempts. Wait a few minutes.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'Account disabled. Contact support.';
          break;
        default:
          errorMessage = `Error: ${error.message}`;
          break;
      }
      
      setAuthError(errorMessage);
    }
    
    setAuthLoading(false);
  };

  const markLessonComplete = async (courseId: string, lessonIndex: number) => {
    const lessonId = `${courseId}-${lessonIndex}`;
    if (!completedLessons.includes(lessonId) && user) {
      const newCompletedLessons = [...completedLessons, lessonId];
      setCompletedLessons(newCompletedLessons);
      try {
        await updateDoc(doc(db, 'users', user.id), {
          completedLessons: newCompletedLessons
        });
      } catch (error) {
        console.error('Failed to save progress:', error);
        alert('Failed to save progress. Please try again.');
      }
    }
  };

  const submitQuiz = () => {
    const quiz = quizzes[selectedQuiz as keyof typeof quizzes];
    if (!quiz) {
      alert('Quiz not found!');
      return;
    }
    
    let correct = 0;
    quiz.questions.forEach((q, index) => {
      if (quizAnswers[index] === q.correct) {
        correct++;
      }
    });
    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= 70;
    
    setQuizResult({ score, total: quiz.questions.length, passed });
    setCurrentView('quiz-result');
  };



  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizAnswers({
      ...quizAnswers,
      [questionIndex]: answerIndex
    });
  };

  const openCourse = (courseId: string) => {
    setSelectedCourse(courseId);
    setCurrentView('course');
    localStorage.setItem('selectedCourse', courseId);
    localStorage.setItem('currentView', 'course');
  };

  const openQuiz = (quizId: string) => {
    setSelectedQuiz(quizId);
    setCurrentView('quiz');
    setQuizAnswers({});
    localStorage.setItem('selectedQuiz', quizId);
    localStorage.setItem('currentView', 'quiz');
  };

  if (user) {
    if (currentView === 'course') {
      const course = courses[selectedCourse as keyof typeof courses];
      return (
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <button onClick={() => {
                  setCurrentView('dashboard');
                  localStorage.setItem('currentView', 'dashboard');
                }} className="flex items-center text-blue-600">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </button>
                <h1 className="text-xl font-bold">{course.title}</h1>
              </div>
              <button onClick={async () => {
                await signOut(auth);
                setCurrentView('dashboard');
              }} className="px-4 py-2 bg-red-600 text-white rounded">
                Logout
              </button>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold mb-6">Course Lessons</h2>
              <div className="space-y-6">
                {course.lessons.map((lesson, index) => {
                  const lessonId = `${selectedCourse}-${index}`;
                  const isCompleted = completedLessons.includes(lessonId);
                  return (
                    <div key={index} className={`p-6 border rounded-lg ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-blue-600">Lesson {index + 1}: {lesson.title}</h3>
                        {isCompleted ? (
                          <span className="px-3 py-1 bg-green-600 text-white rounded-full text-sm">✓ Completed</span>
                        ) : (
                          <button 
                            onClick={() => markLessonComplete(selectedCourse, index)}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            Mark Complete
                          </button>
                        )}
                      </div>
                      <div className="prose max-w-none">
                        {lesson.content.split('\n').map((line, lineIndex) => {
                          if (line.startsWith('**') && line.endsWith('**')) {
                            return <h4 key={lineIndex} className="font-bold text-lg mt-4 mb-2 text-gray-800">{line.slice(2, -2)}</h4>;
                          }
                          if (line.startsWith('•')) {
                            return <li key={lineIndex} className="ml-4 text-gray-700">{line.slice(2)}</li>;
                          }
                          if (line.trim() === '') {
                            return <br key={lineIndex} />;
                          }
                          if (line.includes('function') || line.includes('const') || line.includes('=') || line.includes('{')) {
                            return <code key={lineIndex} className="block bg-gray-800 text-green-400 p-2 rounded text-sm font-mono my-2">{line}</code>;
                          }
                          return <p key={lineIndex} className="text-gray-700 leading-relaxed">{line}</p>;
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      );
    }

    if (currentView === 'quiz') {
      const quiz = quizzes[selectedQuiz as keyof typeof quizzes];
      if (!quiz) {
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <p className="text-xl text-gray-600 mb-4">Quiz not found</p>
              <button 
                onClick={() => {
                  setCurrentView('dashboard');
                  localStorage.setItem('currentView', 'dashboard');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        );
      }
      return (
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <button onClick={() => {
                  setCurrentView('dashboard');
                  localStorage.setItem('currentView', 'dashboard');
                }} className="flex items-center text-blue-600">
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Back
                </button>
                <h1 className="text-xl font-bold">{quiz.title}</h1>
              </div>
              <button onClick={async () => {
                await signOut(auth);
                setCurrentView('dashboard');
              }} className="px-4 py-2 bg-red-600 text-white rounded">
                Logout
              </button>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-2xl font-bold mb-6">Quiz Questions</h2>
              <div className="space-y-6">
                {quiz.questions.map((question, index) => (
                  <div key={index} className="p-6 border rounded-lg bg-gray-50">
                    <h3 className="font-bold text-lg mb-3 text-blue-600">Question {index + 1}</h3>
                    <p className="text-gray-800 mb-4 text-lg">{question.question}</p>
                    <div className="space-y-3">
                      {question.options.map((option, optionIndex) => (
                        <label key={optionIndex} className="flex items-center p-3 border rounded-lg hover:bg-blue-50 cursor-pointer">
                          <input 
                            type="radio" 
                            name={`q${index}`} 
                            value={optionIndex}
                            onChange={() => handleQuizAnswer(index, optionIndex)}
                            className="mr-3 w-4 h-4" 
                          />
                          <span className="text-gray-700">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600 mb-3">
                  Answered: {Object.keys(quizAnswers).length} / {quiz.questions.length}
                </p>
                <button 
                  onClick={submitQuiz}
                  disabled={Object.keys(quizAnswers).length < quiz.questions.length}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-lg"
                >
                  {Object.keys(quizAnswers).length < quiz.questions.length 
                    ? `Answer ${quiz.questions.length - Object.keys(quizAnswers).length} more questions` 
                    : 'Submit Quiz'}
                </button>
              </div>
            </div>
          </main>
        </div>
      );
    }

    if (currentView === 'quiz-result' && quizResult) {
      const quiz = quizzes[selectedQuiz as keyof typeof quizzes];
      return (
        <QuizResult
          score={quizResult.score}
          total={quizResult.total}
          passed={quizResult.passed}
          quiz={quiz}
          userAnswers={quizAnswers}
          onRetake={() => {
            setCurrentView('quiz');
            setQuizAnswers({});
            setQuizResult(null);
            localStorage.setItem('currentView', 'quiz');
          }}
          onBackToDashboard={() => {
            if (quizResult && user) {
              const newQuizScores = {
                ...quizScores,
                [selectedQuiz]: [...(quizScores[selectedQuiz] || []), quizResult.score]
              };
              setQuizScores(newQuizScores);
              
              // Save to Firebase in background
              updateDoc(doc(db, 'users', user.id), {
                quizScores: newQuizScores
              }).catch(console.error);
            }
            
            setCurrentView('dashboard');
            setQuizAnswers({});
            setQuizResult(null);
            localStorage.setItem('currentView', 'dashboard');
          }}
        />
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-blue-50 to-teal-50 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-pink-400/10"></div>
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
        <header className="bg-white/20 backdrop-blur-xl shadow-2xl border-b border-white/30 relative z-10">
          <div className="container mx-auto px-6 py-5">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 via-purple-800 to-blue-800 bg-clip-text text-transparent">
                    AimStudy Dashboard
                  </h1>
                  <p className="text-sm text-gray-500">Your learning journey starts here</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-sm text-gray-500">Welcome back,</p>
                  <p className="font-semibold text-gray-900">{user.name}! 👋</p>
                </div>
                <button 
                  onClick={async () => {
                    await signOut(auth);
                    setCurrentView('dashboard');
                    localStorage.removeItem('currentView');
                    localStorage.removeItem('selectedCourse');
                    localStorage.removeItem('selectedQuiz');
                  }} 
                  className="px-6 py-2.5 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 text-white rounded-2xl hover:from-red-600 hover:to-pink-600 transition-all duration-150 shadow-lg hover:shadow-2xl transform hover:scale-105"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-10 relative z-10">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-10">
            <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 p-3 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-2xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-xs md:text-sm font-medium">Lessons Completed</p>
                  <p className="text-xl md:text-3xl font-bold">{completedLessons.length}</p>
                </div>
                <div className="w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-lg md:rounded-xl flex items-center justify-center">
                  <span className="text-lg md:text-2xl">📚</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-500 via-green-600 to-teal-600 p-3 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-2xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-xs md:text-sm font-medium">Quizzes Taken</p>
                  <p className="text-xl md:text-3xl font-bold">{Object.keys(quizScores).length}</p>
                </div>
                <div className="w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-lg md:rounded-xl flex items-center justify-center">
                  <span className="text-lg md:text-2xl">🧠</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 p-3 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-2xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-xs md:text-sm font-medium">Average Score</p>
                  <p className="text-xl md:text-3xl font-bold">
                    {Object.values(quizScores).flat().length > 0 
                      ? Math.round(Object.values(quizScores).flat().reduce((a, b) => a + b, 0) / Object.values(quizScores).flat().length)
                      : 0}%
                  </p>
                </div>
                <div className="w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-lg md:rounded-xl flex items-center justify-center">
                  <span className="text-lg md:text-2xl">🏆</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-500 p-3 md:p-6 rounded-2xl md:rounded-3xl text-white shadow-2xl backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-xs md:text-sm font-medium">Learning Streak</p>
                  <p className="text-xl md:text-3xl font-bold">{completedLessons.length > 0 ? Math.min(7, completedLessons.length) : 0}</p>
                </div>
                <div className="w-8 h-8 md:w-12 md:h-12 bg-white/20 rounded-lg md:rounded-xl flex items-center justify-center">
                  <span className="text-lg md:text-2xl">🔥</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
            {/* Courses Section */}
            <div className="bg-white/30 backdrop-blur-xl p-4 md:p-8 rounded-3xl md:rounded-[2rem] shadow-2xl border border-white/40 hover:bg-white/40 transition-all duration-150">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">📖 Available Courses</h2>
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {Object.keys(courses).length} courses
                </span>
              </div>
              <div className="space-y-4">
                {Object.entries(courses).map(([id, course]) => {
                  const completedCount = course.lessons.filter((_, index) => 
                    completedLessons.includes(`${id}-${index}`)
                  ).length;
                  const progress = (completedCount / course.lessons.length) * 100;
                  return (
                    <div 
                      key={id}
                      onClick={() => openCourse(id)}
                      className="group p-4 md:p-6 bg-white/40 backdrop-blur-lg rounded-2xl md:rounded-3xl border border-white/30 hover:border-blue-400/50 hover:shadow-2xl cursor-pointer transition-all duration-150 hover:-translate-y-1 hover:bg-white/50"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-bold text-base md:text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-xs md:text-sm text-gray-600 mt-1">
                            {completedCount}/{course.lessons.length} lessons completed
                          </p>
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:from-blue-500 group-hover:to-blue-700 transition-all duration-150 shadow-lg">
                          <span className="text-sm md:text-lg">
                            {id === 'javascript' && '⚡'}
                            {id === 'react' && '⚛️'}
                            {id === 'python' && '🐍'}
                            {id === 'math' && '📐'}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-white/30 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-white/20">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 rounded-full transition-all duration-200 ease-out shadow-sm"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <p className="text-right text-xs md:text-sm font-medium text-gray-700 mt-2">{Math.round(progress)}%</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quizzes Section */}
            <div className="bg-white/30 backdrop-blur-xl p-4 md:p-8 rounded-3xl md:rounded-[2rem] shadow-2xl border border-white/40 hover:bg-white/40 transition-all duration-150">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">🧩 Practice Quizzes</h2>
                <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  {Object.keys(quizzes).length} quizzes
                </span>
              </div>
              <div className="space-y-4">
                {Object.entries(quizzes).map(([id, quiz]) => {
                  const scores = quizScores[id] || [];
                  const bestScore = scores.length > 0 ? Math.max(...scores) : null;
                  return (
                    <div 
                      key={id}
                      onClick={() => openQuiz(id)}
                      className="group p-4 md:p-6 bg-white/40 backdrop-blur-lg rounded-2xl md:rounded-3xl border border-white/30 hover:border-emerald-400/50 hover:shadow-2xl cursor-pointer transition-all duration-150 hover:-translate-y-1 hover:bg-white/50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-bold text-base md:text-lg text-gray-900 group-hover:text-green-600 transition-colors">
                            {quiz.title}
                          </h3>
                          <p className="text-xs md:text-sm text-gray-600 mt-1">
                            {quiz.questions.length} questions
                          </p>
                          {bestScore && (
                            <div className="flex items-center mt-2 space-x-2">
                              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                                Best: {bestScore}%
                              </span>
                              <span className="text-xs text-gray-500">
                                {scores.length} attempts
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-xl md:rounded-2xl flex items-center justify-center group-hover:from-emerald-500 group-hover:to-green-700 transition-all duration-150 shadow-lg">
                          <span className="text-sm md:text-lg">🎯</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400/5 via-purple-400/5 to-pink-400/5"></div>
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      <header className="bg-white/20 backdrop-blur-xl border-b border-white/30 relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 via-purple-800 to-blue-800 bg-clip-text text-transparent">AimStudy</h1>
                <p className="text-sm text-gray-500">Learn. Practice. Excel.</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setAuthModal('login')}
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => setAuthModal('signup')}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Master Any Subject with
            <span className="text-blue-600 block">AimStudy</span>
          </h1>
          <p className="text-base md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto px-4">
            Access comprehensive course notes, take interactive quizzes, and track your progress 
            all in one powerful learning platform designed for academic success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setAuthModal('signup')}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-150 text-base md:text-lg font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-105"
            >
              Get Started Free
            </button>
            <button
              onClick={() => setAuthModal('login')}
              className="px-6 md:px-8 py-3 md:py-4 bg-white/20 backdrop-blur-lg text-gray-800 border border-white/30 rounded-2xl hover:bg-white/30 transition-all duration-150 text-base md:text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              AimStudy aims to democratize quality education by providing free, accessible, and comprehensive learning resources to students worldwide. We believe that everyone deserves access to excellent educational content, regardless of their background or financial situation.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Focused Learning</h3>
                <p className="text-gray-600">Structured courses designed to help you master concepts step by step</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌍</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Access</h3>
                <p className="text-gray-600">Available 24/7 from anywhere in the world, breaking down educational barriers</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
                <p className="text-gray-600">Monitor your learning journey with detailed analytics and achievements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {authModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {authModal === 'login' && 'Welcome Back'}
                {authModal === 'signup' && 'Create Account'}
                {authModal === 'forgot' && 'Reset Password'}
              </h2>
              <button onClick={() => setAuthModal(null)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {authModal === 'forgot' && (
              <p className="text-sm text-gray-600 mb-4">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            )}
            {authError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                {authError}
              </div>
            )}
            
            <form onSubmit={handleAuth} className="space-y-4">
              {authModal === 'signup' && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value.trim().toLowerCase()})}
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              {authModal !== 'forgot' && (
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full px-4 py-3 pr-12 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              )}
              {authModal === 'login' && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setAuthModal('forgot')}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Forgot your password?
                  </button>
                </div>
              )}
              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {authLoading ? 'Please wait...' : (
                  authModal === 'login' ? 'Sign In' :
                  authModal === 'signup' ? 'Create Account' :
                  'Send Reset Link'
                )}
              </button>
            </form>
            
            {authModal !== 'forgot' && (
              <p className="text-center mt-4 text-sm text-gray-600">
                {authModal === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setAuthModal(authModal === 'login' ? 'signup' : 'login')}
                  className="text-blue-600 hover:underline"
                >
                  {authModal === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            )}
            {authModal === 'forgot' && (
              <p className="text-center mt-4 text-sm text-gray-600">
                Remember your password?
                <button
                  onClick={() => setAuthModal('login')}
                  className="text-blue-600 hover:underline ml-1"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;