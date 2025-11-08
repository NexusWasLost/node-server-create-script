#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Get project name from CLI args
const projectName = process.argv[2] || 'my-node-app';
const root = path.join(process.cwd(), projectName);

// Directory structure
const dirs = [
    'src',
    'src/config',
    'src/controllers',
    'src/middlewares',
    'src/models',
    'src/routes',
    'src/utils'
];

// Server File
const server_file = {
    ".env": "PORT=3000\n",

    ".gitignore": "node_modules/\n.env\n",

    "README.md": `# ${ projectName }\n\nGenerated with your setup script! 🚀`,

    "src/server.js":
        `import express from 'express';
        import dotenv from 'dotenv';
        dotenv.config();

        const app = express();

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));

        app.get('/', (req, res) => {
            res.send('Hello from ${ projectName }!');
        });`,
};

// Create folders
dirs.forEach(dir => {
    fs.mkdirSync(path.join(root, dir), { recursive: true });
});

// Create files
// Object.entries creates an array of key value pair from "server_file" object. Each key value is an array itself.
// For example
// obj = {
//  key1: value1,
//  key2: value2
// }
// becomes
// [
//  [key1, value1], [key2, value2]
// ]
// following, for each automatically takes [key, value] from that.

Object.entries(server_file).forEach(([filename, content]) => {
    fs.writeFileSync(path.join(root, filename), content, 'utf8');
});

// Initialize npm project and install Express
execSync('npm init -y', { cwd: root, stdio: 'inherit' });
execSync('npm install express dotenv', { cwd: root, stdio: 'inherit' });

console.log(`\nProject ${projectName} created successfully!`);
console.log(`\ncd ${projectName}`);
console.log('npm start (after adding a start script to package.json)\n');
