
# Testing Documentation

## 1. Overview

Testing was performed to verify the functionality, reliability, and correctness of the Insight AI application.

The project uses Vitest, React Testing Library, and Playwright.

## 2. Testing Tools

- **Vitest:** Runs unit and component tests.
- **React Testing Library:** Tests React components and their rendered output.
- **Playwright:** Performs end-to-end browser testing.
- **GitHub Actions:** Automatically runs code quality checks and unit tests.

## 3. Unit and Component Testing

A total of 6 tests were implemented.

### Activity Chart Tests
1. Verify that the chart heading and description are displayed.
2. Verify that all seven days of the week are displayed.

### Customer Table Tests
1. Verify that customer records are displayed.
2. Verify that customer search works correctly.
3. Verify that error messages are displayed when data fetching fails.
4. Verify the empty state when no customer records are available.

**Last recorded result:** 6 tests passed.

## 4. End-to-End Testing

Playwright was used to test application workflows in Chromium.

A total of 7 tests were implemented:

1. Unauthenticated users are redirected to the login page.
2. Login page displays email and password fields.
3. Login button is visible.
4. Users can switch from login to signup.
5. Signup option is displayed.
6. Existing users can log in.
7. Logged-in users can log out using the confirmation popup.

**Last recorded result:** 7 tests passed.

## 5. Running Tests

Run unit and component tests:

```bash
npm test -- --run
```

Run end-to-end tests:

```bash
npx playwright test
```

Run code quality checks:

```bash
npm run lint
```

## 6. Continuous Integration

GitHub Actions automatically runs the following checks when code is pushed to the main branch or a pull request is created:

- Install project dependencies.
- Check code quality using ESLint.
- Run unit and component tests.

## 7. Conclusion

The implemented tests help verify the main application features, including authentication, customer data display, search functionality, and dashboard components.
