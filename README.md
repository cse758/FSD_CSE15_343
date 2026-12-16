# FSD_CSE15_343 — Full Stack Development

Repository containing Node.js, Express, and JavaScript coursework, lab experiments, assignments, and practical files for **FSD CSE 15 (343) — Full Stack Development**.

## Repository Structure

```text
FSD_CSE15_343/
├── Assignment/         # Practice scripts (async/sync, promises, fs, OS, HTTP, Express)
├── ClassWork/          # JavaScript & Node.js practical classwork files
├── Experiment-1/       # Node.js Events and Event Loop
├── Experiment-2/       # File System (fs) CRUD Operations
├── Experiment-3/       # Basic HTTP Server
├── Experiment-4/       # Basic GraphQL API with Express
├── Experiment-5/       # HTTP Routes (GET, POST, PUT, DELETE) with Express
├── server.js           # Express + Mongoose server setup
└── students.js         # Express router for /students endpoints
```

## Directories Overview

### `ClassWork/`
Contains practical JavaScript and Node.js classwork files:
- `Event.js` — Process `exit` listener and `EventEmitter` usage
- `code1.js` — Basic Node.js `http` server logging request methods
- `fs.js` — File system (`fs`) module practice
- `import.js` & `maths.js` — CommonJS module import/export practice
- `index.html` — HTML page with inline browser console/alert script
- `index.js` — Node.js basics and global/math/module examples
- `index2.js` — Node.js `http` server with `/` and `/about` routing
- `package.json` & `package-lock.json` — Node.js package manifest and lockfile

### `Assignment/`
Contains 18 JavaScript practice exercises covering Node.js core modules (`os`, `fs`, `http`, `events`), synchronous vs. asynchronous execution, promises, and Express.

### `Experiment-1/` – `Experiment-5/`
Structured lab experiments, each with its own `README.md`:
1. **Experiment 1:** Node.js `EventEmitter` and event loop callbacks
2. **Experiment 2:** File System (`fs`) CRUD operations
3. **Experiment 3:** Basic Node.js HTTP server
4. **Experiment 4:** Basic GraphQL API using Express and `express-graphql`
5. **Experiment 5:** REST-style HTTP routes (`GET`, `POST`, `PUT`, `DELETE`) in Express

### Root Files
- `server.js` — Express application connecting to MongoDB via Mongoose and mounting `/students`
- `students.js` — Express router implementing CRUD operations for student records
