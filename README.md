# 2ndyear3rdsemFSD

Full Stack Development (2nd Year, 3rd Semester) lab files, Node.js experiments, Express/Mongoose practice, and HTML/CSS exercises.

## Folder Structure

- `assessment1/` - Event loop and EventEmitter assessment tasks
- `dist/` - Output and file server assessment scripts
- `if/` - JavaScript control flow, functions, arrays, and DOM exercises
- `src/` - Express + Mongoose student registration app

## Getting Started

```bash
npm install
npm start
```

## File Index

### JavaScript & Node.js Fundamentals
- `Basics.js` - Equality operators (`==` vs `===`), string coercion, and logical checks
- `Modern.js` - ES6 spread/rest operators and array reduction
- `if/Defaultparameters.js` - Default parameter syntax
- `if/else.js` - Conditional grading logic
- `if/find.js` - Array `map`, `filter`, and `reduce` examples
- `if/forloop.js` - `for` and `while` loop exercises
- `if/function.js` - Function declarations and expressions
- `jewellery.js` - ESM script creating output directories
- `script.js` - Browser heading click listener

### EventEmitter & Event Loop
- `domLikeEvents.js` - Simulated DOM events via `EventEmitter`
- `eventLoop.js` - Sync vs `setTimeout` vs `setImmediate` execution order
- `exp1.1.js` - Basic `EventEmitter` greeting listener
- `exp1.2.js` - Button click event emitter
- `exp1.3.js` - Timer scheduling comparison
- `experiment1.js` - `greet` and `exit` custom events
- `experiment2.js` - `Button` subclass extending `EventEmitter`
- `program.js` - Microtask, macrotask, and I/O callback ordering
- `question1.js` - `SessionManager` command event dispatcher
- `assessment1/console.js` - Event loop ordering (`setTimeout` vs `setImmediate`)
- `assessment1/question1.js` - `SessionManager` EventEmitter class
- `assessment1/question2.js` - Hierarchical `Element` event bubbling
- `assessment1/question3.js` - Script execution and timer phase order

### File System (fs)
- `exp2.js` - Async `fs.writeFile` and `fs.readFile`
- `fileCRUD.js` - Sync create, read, append, and delete operations
- `data.txt` - Sample text file used by server/fs demos

### HTTP & Express Servers
- `Basicserver.js` - Minimal HTTP plain-text server
- `connected.js` - HTTP server with `url.parse` routing
- `connectedServer.js` - HTTP server with custom headers and POST body handling
- `createserver.js` - HTTP server with routing and JSON responses
- `experiment3.js` - Routing server using the WHATWG `URL` API
- `exp4.js` - JSON items API server
- `revision.js` - Basic HTTP root route server
- `server.js` - Combined EventEmitter, `fs` CRUD, HTTP API, and timer demo server
- `server1.js` - Placeholder for server experiments
- `dist/assessment2.js` - HTTP file storage assessment server
- `src/studentServer.js` - Express + Mongoose student registration server

### HTML & CSS Pages
- `index.html` - College website demo page
- `index2.html` - Styled HTML page with external CSS and JS
- `style.css` - Base page typography and layout styles
- `index3.html` - Interactive Node.js FSD Activity frontend
- `indexserver.html` - Frontend UI for Node.js FSD server activity
- `Registration.html` - Student registration form
- `text.html` - Complex HTML form with fieldset elements
- `src/form.html` - Student Registration System frontend
- `javascriptrevision.html` - JavaScript fundamentals practice page
- `practiceforexam.html` - Online Shopping Company practice layout
- `if/DOM.html` - DOM button click manipulation demo
- `if/MiniProject.html` - Interactive To-Do List mini project

## Dependencies

- `express` (`^5.3.0`)
- `mongoose` (`^9.13.2`)

## Prerequisites

- Node.js v18+ recommended
- MongoDB instance (for `src/studentServer.js`)
