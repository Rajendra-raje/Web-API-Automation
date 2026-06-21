# Playwright TypeScript Hybrid Automation Framework

A comprehensive test automation framework combining **UI** and **API** testing using Playwright and TypeScript.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Reports](#test-reports)
- [Environment Variables](#environment-variables)
- [Framework Architecture](#framework-architecture)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## 📖 Project Overview

This is a **hybrid test automation framework** built with Playwright and TypeScript that enables seamless automation of both **UI interactions** and **API operations**. The framework is designed to test the OrangeHRM system with a focus on employee management features and booking APIs.

**Key Capabilities:**
- End-to-end UI testing with the Page Object Model (POM) pattern
- API testing with authenticated and unauthenticated clients
- Test data generation using Faker.js
- Parallel test execution with detailed reporting
- Screenshot and video recording on failures
- Cross-browser support (Chromium, Firefox, WebKit)

---

## ✨ Features

- ✅ **Hybrid Testing** - Both UI and API tests in a single framework
- ✅ **Page Object Model** - Maintainable UI test structure
- ✅ **Reusable API Clients** - Authenticated and custom HTTP clients
- ✅ **Test Data Generation** - Dynamic test data using Faker.js
- ✅ **Global Setup** - Pre-test environment setup and authentication
- ✅ **Rich Reporting** - HTML reports with screenshots and videos
- ✅ **Parallel Execution** - Run tests concurrently for faster feedback
- ✅ **TypeScript Support** - Full type safety and IntelliSense
- ✅ **CI/CD Ready** - Environment-aware configuration

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

| Requirement | Version | Download |
|-------------|---------|----------|
| **Node.js** | 16.x or higher | [nodejs.org](https://nodejs.org/) |
| **npm** | 8.x or higher | Comes with Node.js |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |

### System Requirements
- **OS**: Windows, macOS, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB for dependencies

---

## 📥 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Web_API_Automation
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Playwright Browsers
```bash
npx playwright install
```

### 4. Verify Installation
```bash
npx playwright --version
npm test -- --version
```

---

## 📁 Project Structure

```
Web_API_Automation/
├── src/
│   ├── api/
│   │   ├── clients/
│   │   │   ├── authedClient.ts          # HTTP client for authenticated API calls
│   │   │   └── bookingClient.ts         # Booking API specific client
│   │   └── [API test utilities]
│   │
│   ├── ui/
│   │   └── pages/
│   │       ├── BasePage.ts              # Base page class with common methods
│   │       ├── LoginPage.ts             # Login page objects & methods
│   │       ├── EmployeeListPage.ts      # Employee list page objects & methods
│   │       ├── AddEmployeePage.ts       # Add employee form objects & methods
│   │       └── EditEmployeePage.ts      # Edit employee form objects & methods
│   │
│   └── utils/
│       ├── config.ts                    # Configuration and environment variables
│       └── dataGenerator.ts             # Test data generation utilities
│
├── tests/
│   ├── global-setup.ts                  # Pre-test setup (login, session management)
│   ├── api/
│   │   ├── apiFixtures.ts               # API test fixtures and setup
│   │   └── booking.spec.ts              # API test cases for booking endpoints
│   │
│   ├── ui/
│   │   └── employee.spec.ts             # UI test cases for employee management
│   │
│   └── .auth/
│       └── session.json                 # Stored session/authentication data
│
├── playwright-report/                   # Generated HTML test reports
├── test-results/                        # Test execution results
├── playwright.config.ts                 # Playwright configuration
├── package.json                         # Project dependencies & scripts
├── tsconfig.json                        # TypeScript configuration
└── README.md                            # This file
```

### Directory Details

| Directory | Purpose |
|-----------|---------|
| `src/api/clients/` | Reusable HTTP clients for API interactions |
| `src/ui/pages/` | Page Object Model classes for UI elements |
| `src/utils/` | Shared utilities, config, and data generation |
| `tests/` | Test specifications and fixtures |
| `playwright-report/` | Generated HTML reports from test runs |
| `test-results/` | Raw test results and artifacts |

---

## ⚙️ Configuration

### Playwright Configuration (`playwright.config.ts`)

Key settings:
- **Base URL**: `https://opensource-demo.orangehrmlive.com`
- **Test Directory**: `./tests`
- **Global Setup**: `./tests/global-setup.ts`
- **Reporters**: HTML and List reporters
- **Retries**: 0 retries locally, 2 in CI/CD
- **Artifacts**: Screenshots and videos on failure

### Custom Configuration (`src/utils/config.ts`)

Customize your test environment:
```typescript
// Example configuration
export const config = {
  baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  username: process.env.TEST_USERNAME || 'your-username',
  password: process.env.TEST_PASSWORD || 'your-password',
  timeout: 30000,
};
```

---

## 🧪 Running Tests

### Run All Tests
```bash
npm run test:all
```

### Run Only UI Tests
```bash
npm run test:ui
```

### Run Only API Tests
```bash
npm run test:api
```

### Run Specific Test File
```bash
npx playwright test tests/ui/employee.spec.ts
```

### Run Tests in Debug Mode
```bash
npx playwright test --debug
```

### Run Tests in Headed Mode (see browser)
```bash
npx playwright test --headed
```

### Run Tests with Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Tests in Serial (Sequential)
```bash
npx playwright test --workers=1
```

### Run Tests with a Specific Tag
```bash
npx playwright test --grep @smoke
```

---

## 📊 Test Reports

### View HTML Report
After test execution, view the interactive HTML report:
```bash
npx playwright show-report
```

The report includes:
- Test execution timeline
- Pass/fail status
- Error messages and stack traces
- Screenshots for failed tests
- Video recordings of failed tests
- Detailed test logs

### Report Location
- **Default**: `./playwright-report/index.html`
- **Custom results**: `./test-results/`

---

## 🔐 Environment Variables

Create a `.env` file (or configure your CI/CD) with:

```bash
# Application URLs
BASE_URL=https://opensource-demo.orangehrmlive.com

# Test Credentials
TEST_USERNAME=Admin
TEST_PASSWORD=admin123

# Browser Settings
BROWSER=chromium
HEADLESS=true

# CI Environment Flag
CI=false
```

### Using Environment Variables in Tests
```typescript
const baseUrl = process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com';
const username = process.env.TEST_USERNAME || 'Admin';
```

---

## 🏗️ Framework Architecture

### Page Object Model (POM)
All UI tests follow the **Page Object Model** pattern:

```typescript
// pages/LoginPage.ts
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string) {
    await this.page.fill('#login-username', username);
    await this.page.fill('#login-password', password);
    await this.page.click('button[type="submit"]');
  }
}
```

### API Client Pattern
API tests use reusable client classes:

```typescript
// api/clients/authedClient.ts
export class AuthedClient {
  constructor(baseURL: string, sessionToken: string) {
    // Initialize authenticated HTTP client
  }

  async getEmployees() {
    // API call logic
  }
}
```

### Global Setup
`tests/global-setup.ts` runs before all tests:
- Authenticates with the application
- Stores session data
- Initializes shared test data

---

## 🤝 Contributing

### Guidelines
1. **Branch Naming**: Use `feature/`, `bugfix/`, or `test/` prefixes
   ```bash
   git checkout -b feature/new-test-case
   ```

2. **Commit Messages**: Use clear, descriptive messages
   ```bash
   git commit -m "feat: add test for employee deletion workflow"
   ```

3. **Code Style**: Follow TypeScript and Playwright best practices
   - Use meaningful variable names
   - Add comments for complex logic
   - Keep tests focused and isolated

4. **Testing Your Changes**
   ```bash
   npm run test:all
   ```

5. **Pull Request Process**
   - Ensure all tests pass
   - Add descriptions of changes
   - Reference related issues

---

## 🐛 Troubleshooting

### Issue: Tests Timeout
**Solution**: Increase timeout in playwright.config.ts or specific test:
```typescript
test.setTimeout(60000); // 60 seconds
```

### Issue: Authentication Fails
**Solution**: 
- Verify credentials in `.env` or `config.ts`
- Check if session.json is valid
- Run global-setup.ts in isolation

### Issue: Browser Not Found
**Solution**:
```bash
npx playwright install chromium
```

### Issue: Port Already in Use
**Solution**: Kill the process or change the test server port in config.ts

### Issue: Tests Pass Locally but Fail in CI
**Solution**:
- Check environment variables in CI configuration
- Verify CI-specific settings in playwright.config.ts
- Check for timing issues in CI environment

### Getting More Debug Info
```bash
npx playwright test --debug
DEBUG=pw:api npx playwright test
```

---

## 📝 License

This project is licensed under the **ISC License** - see the [package.json](package.json) file for details.

---

## 📞 Support & Contact

For issues, questions, or suggestions:
1. Check the [Troubleshooting](#troubleshooting) section
2. Review [Playwright Documentation](https://playwright.dev/)
3. Open an issue on your repository

---

## 🔗 Useful Resources

- [Playwright Official Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Faker.js Documentation](https://fakerjs.dev/)
- [OrangeHRM Demo](https://opensource-demo.orangehrmlive.com/)
- [npm Documentation](https://docs.npmjs.com/)

---

**Last Updated**: 2024  
**Framework Version**: 1.0.0  
**Playwright Version**: ^1.61.0  
**Node.js Version**: 16.x or higher
