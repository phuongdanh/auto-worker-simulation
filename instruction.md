Initialize a Node.js desktop automation project for Windows.

Tech stack:

* Node.js
* Playwright
* nut.js
* node-window-manager
* dotenv
* typescript

Project goal:
Create a desktop workflow automation assistant that can:

* open Chrome using a real user profile
* browse websites naturally
* search random topics
* scroll pages
* switch between applications
* open Discord and Telegram desktop apps
* simulate light desktop activity
* support future task scheduling

Requirements:

* Use TypeScript
* Use clean architecture
* Use async/await
* Add ESLint + Prettier
* Add environment configuration
* Add logging utility
* Add reusable random utility functions
* Add task scheduler system
* Add browser manager service
* Add desktop manager service
* Add config folder
* Add services folder
* Add tasks folder
* Add utils folder

Required features:

1. Browser service

* Launch real Chrome profile using Playwright persistent context
* Open websites
* Search keywords
* Scroll randomly
* Random delays
* Human-like mouse movement

2. Desktop service

* Switch applications
* Open Discord
* Open Telegram
* Move mouse randomly
* Simulate keyboard shortcuts

3. Scheduler

* Run random tasks every few minutes
* Configurable intervals
* Prevent repetitive patterns

4. Config system

* Chrome profile path
* Chrome profile name
* Websites list
* Search keyword list
* Timing configuration

5. Logging

* Console logging
* Timestamped logs
* Error handling

Create:

* package.json
* tsconfig.json
* eslint config
* prettier config
* .env.example
* README.md

Project structure:

src/
browser/
desktop/
scheduler/
services/
tasks/
utils/
config/
types/
logs/

Main entry:
src/index.ts

Add example tasks:

* researchTask
* discordTask
* telegramTask
* idleTask

The project must be modular and production-ready.

Use best practices for Playwright persistent Chrome sessions on Windows.

Do not use Selenium.

Do not use Python.

Use Playwright with channel: "chrome".

Use realistic randomized behavior patterns.

Generate complete runnable code.
