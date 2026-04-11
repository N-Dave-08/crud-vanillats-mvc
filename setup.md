# 🚀 Vanilla TS MVC Project Setup

This guide documents the setup for a modern TypeScript project that runs directly in the browser using ES Modules (ESM) without a heavy bundler like Vite or Webpack.

---

## 1. Project Initialization

Create the project folder and initialize the Node environment:

````bash
mkdir vanillats-task-app
cd vanillats-task-app
npm init -y
2. Install TypeScript

Install TypeScript as a development dependency:

npm install -D typescript
3. Configure TypeScript (tsconfig.json)

Generate the config:

npx tsc --init

Then replace it with:

{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "Node",
    "rootDir": "./ts",
    "outDir": "./js",
    "strict": true,
    "skipLibCheck": true,
    "sourceMap": true,
    "verbatimModuleSyntax": true
  }
}
Key Settings Explained
rootDir: Where you write your code (./ts)
outDir: Where compiled JavaScript goes (./js)
verbatimModuleSyntax: Forces explicit imports (required for browser ESM)
4. Project Structure

Organize your MVC structure like this:

/vanillats-task-app
├── /ts                # Source code
│   ├── /model         # Data & logic
│   ├── /view          # UI & DOM
│   ├── /controller    # Orchestration
│   └── app.ts         # Entry point
├── /js                # Compiled JS (auto-generated)
├── index.html         # UI shell
├── package.json
└── tsconfig.json
5. The "Secret Sauce" (package.json)

Enable ES Modules by adding "type": "module":

{
  "name": "vanillats-task-app",
  "type": "module",
  "devDependencies": {
    "typescript": "^5.9.3"
  }
}
6. Development Workflow
Step A: Compile TypeScript
# Compile once
npx tsc

# Watch mode (recommended)
npx tsc -w
Step B: Link in HTML

Point to the compiled JavaScript (NOT .ts):

<script type="module" src="./js/app.js"></script>
Step C: Import Rule (Important ⚠️)

Because you're using native ESM (no bundler), always include .js in imports:

// ✅ Correct
import TaskModel from "./model/taskModel.js";

// ❌ Incorrect (will break in browser)
import TaskModel from "./model/taskModel";
7. Running the App

Use the VS Code Live Server extension to run index.html.

This provides a local server that correctly handles ES Module imports.

✅ Summary
No bundler needed (pure ESM)
TypeScript compiles to /js
Always use .js in imports
Use Live Server to run locally

💡 Simple, fast, and perfect for learning MVC with TypeScript in the browser.


---

If you want, I can also:
- add badges (TypeScript, ESM, etc.)
- turn this into a polished README (with screenshots + demo section)
- or align it with your **portfolio/GitHub branding**
provide the whole ready to copy paste .md file pelase

Here’s your clean, ready-to-copy README.md file:

# 🚀 Vanilla TS MVC Project Setup

This guide documents the setup for a modern TypeScript project that runs directly in the browser using ES Modules (ESM) without a heavy bundler like Vite or Webpack.

---

## 1. Project Initialization

Create the project folder and initialize the Node environment:

```bash
mkdir vanillats-task-app
cd vanillats-task-app
npm init -y
2. Install TypeScript

Install TypeScript as a development dependency:

npm install -D typescript
3. Configure TypeScript (tsconfig.json)

Generate the config:

npx tsc --init

Then replace it with:

{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "Node",
    "rootDir": "./ts",
    "outDir": "./js",
    "strict": true,
    "skipLibCheck": true,
    "sourceMap": true,
    "verbatimModuleSyntax": true
  }
}
Key Settings Explained
rootDir: Where you write your code (./ts)
outDir: Where compiled JavaScript goes (./js)
verbatimModuleSyntax: Forces explicit imports (required for browser ESM)
4. Project Structure

Organize your MVC structure like this:

/vanillats-task-app
├── /ts                # Source code
│   ├── /model         # Data & logic
│   ├── /view          # UI & DOM
│   ├── /controller    # Orchestration
│   └── app.ts         # Entry point
├── /js                # Compiled JS (auto-generated)
├── index.html         # UI shell
├── package.json
└── tsconfig.json
5. The "Secret Sauce" (package.json)

Enable ES Modules by adding "type": "module":

{
  "name": "vanillats-task-app",
  "type": "module",
  "devDependencies": {
    "typescript": "^5.9.3"
  }
}
6. Development Workflow
Step A: Compile TypeScript
# Compile once
npx tsc

# Watch mode (recommended)
npx tsc -w
Step B: Link in HTML

Point to the compiled JavaScript (NOT .ts):

<script type="module" src="./js/app.js"></script>
Step C: Import Rule (Important ⚠️)

Because you're using native ESM (no bundler), always include .js in imports:

// ✅ Correct
import TaskModel from "./model/taskModel.js";

// ❌ Incorrect (will break in browser)
import TaskModel from "./model/taskModel";
7. Running the App

Use the VS Code Live Server extension to run index.html.

This provides a local server that correctly handles ES Module imports.
````
