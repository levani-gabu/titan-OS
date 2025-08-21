# Titanos.tv E2E Automation Framework

This project is an **end-to-end automation framework**
 built with:

- **Language:** JavaScript (ES6+)
- **Framework:** Playwright Test
- **Pattern:** Page Object Model (POM)
- **Navigation:** Remote-control simulation (arrow keys, OK, long-press, back)
- **Reporting:** Playwright HTML
- **CI/CD:** Github Actions

--- **Need to set Url in playwright.config file - baseURL - parameter**

## Project Structure
├─ pages/ # Page Object Models
├─ tests/ # Test specifications
├─ utils/ # utilities
├─ .github # CI/CD gitflows
├─ package.json
└─ playwright.config.js

---

## Prerequisites

- Node.js v22 or higher  
- npm (comes with Node)

Check:
```bash
node -v
npm -v

## Installation

git clone <https://github.com/levani-gabu/titan-OS.git> titanos-e2e-playwright
cd titanos-e2e-playwright
npm install
npx playwright install --with-deps

##  Running Tests
- **Need to set Url in playwright.config file in - baseURL -  parameter**

npm test              # Run tests headless
npm run test:headed   # Run tests headed
npm run test:ui       # Playwright UI mode
npm run test:debug    # Debug with inspector

## Reporting

npm run report

 #or
 
npm run test:report
