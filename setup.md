.

🚀 Vanilla TS MVC Project Setup
This guide documents the setup for a modern TypeScript project that runs directly in the browser using ES Modules (ESM) without a heavy bundler like Vite or Webpack.

1. Project Initialization
   First, create the project folder and initialize the Node environment to manage our TypeScript dependency.

Bash
mkdir vanillats-task-app
cd vanillats-task-app
npm init -y 2. Install TypeScript
Install TypeScript as a development dependency.

Bash
npm install -D typescript 3. Configure TypeScript (tsconfig.json)
The tsconfig.json is the "brain" of the project. It tells the compiler how to transform your .ts files into browser-ready .js files.

Command: npx tsc --init (then replace with the config below)

JSON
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
Key Settings Explained:
rootDir: Where we write our code (./ts).

outDir: Where the computer puts the compiled JavaScript (./js).

verbatimModuleSyntax: Forces us to be explicit with imports, which is necessary for the browser.

4. Project Structure
   To keep the MVC (Model-View-Controller) pattern clean, organize your folders like this:

Plaintext
/vanillats-task-app
├── /ts <-- Your source code
│ ├── /model <-- Data & Logic
│ ├── /view <-- UI & DOM
│ ├── /controller <-- Orchestration
│ └── app.ts <-- Entry point
├── /js <-- Generated JS (Auto-created)
├── index.html <-- Your UI shell
├── package.json
└── tsconfig.json 5. The "Secret Sauce" (Package.json)
To use modern import statements in the browser, you must tell Node that this project is a module. Add this line to your package.json:

JSON
{
"name": "vanillats-task-app",
"type": "module", // <--- CRITICAL: Enables ES Modules
"devDependencies": {
"typescript": "^5.9.3"
}
} 6. Development Workflow
Step A: Compiling
Since browsers don't speak TypeScript, you need to compile your code. Open a terminal and run:

Bash

# To compile once

npx tsc

# To watch for changes (Best for development)

npx tsc -w
Step B: The HTML Link
In your index.html, you point to the compiled JavaScript in the js/ folder, not the .ts file.

HTML

<script type="module" src="./js/app.js"></script>

Step C: The Import Rule
Because we are using Vanilla ESM (no bundler), every time you import a file in your TypeScript code, you must include the .js extension.

TypeScript
// Correct
import TaskModel from "./model/taskModel.js";

// Incorrect (Will 404 in the browser)
import TaskModel from "./model/taskModel"; 7. Running the App
Use the VS Code Live Server extension to launch index.html. This provides a local development server that handles the module requests correctly.
