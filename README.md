# Auto Worker Simulation

A desktop workflow automation assistant built with Node.js, TypeScript, Playwright, and nut.js.

## Features

- **Browser Automation**: Uses a real Chrome profile with Playwright to browse and search.
- **Desktop Automation**: Simulates human activity like app switching, mouse movements, and keyboard shortcuts.
- **Randomized Behavior**: Human-like interaction patterns to avoid detection.
- **Task Scheduler**: Runs tasks at random intervals to simulate light desktop activity.

## Tech Stack

- Node.js
- TypeScript
- Playwright (Chrome channel)
- nut.js (Desktop automation)
- node-window-manager (Window control)
- Winston (Logging)
- Dotenv (Configuration)

## Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Copy `.env.example` to `.env` and configure your Chrome profile path and other settings.
4.  Build the project:
    ```bash
    npm run build
    ```
5.  Start the automation:
    ```bash
    npm start
    ```

## Development

- Run in development mode:
  ```bash
  npm run dev
  ```
- Lint the code:
  ```bash
  npm run lint
  ```
- Format the code:
  ```bash
  npm run format
  ```
