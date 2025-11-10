require('dotenv').config();
const { exec } = require('child_process');
const path = require('path');

// Get the GITHUB_TOKEN from loaded environment variables
const githubToken = process.env.GITHUB_TOKEN;

if (!githubToken) {
  console.error('Error: GITHUB_TOKEN not found in .env file');
  process.exit(1);
}

console.log('GITHUB_TOKEN loaded from .env file');

// Execute the electron-forge publish command with the environment variable
const command = 'npx electron-forge publish';

// Set the environment for the child process
const env = { ...process.env, GITHUB_TOKEN: githubToken };

const child = exec(command, { env }, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Stderr: ${stderr}`);
    return;
  }
  console.log(`Stdout: ${stdout}`);
});

// Pipe the child process output to the parent
child.stdout.pipe(process.stdout);
child.stderr.pipe(process.stderr);
