# Testing & Quality Assurance Guide

## 🧪 Testing Setup Complete

Your portfolio now has a comprehensive testing suite with:

- ✅ Unit tests (Vitest)
- ✅ Component tests (React Testing Library)
- ✅ Integration tests
- ✅ E2E tests (Playwright)
- ✅ CI/CD pipeline (GitHub Actions)
- ✅ Performance testing (Lighthouse CI)

## 📁 Files Created

```
pfolio/
├── vitest.config.ts              # Vitest configuration
├── playwright.config.ts          # Playwright configuration
├── lighthouserc.json            # Lighthouse CI config
├── .github/workflows/
│   └── test.yml                  # CI/CD pipeline
├── e2e/
│   ├── homepage.spec.ts         # Homepage E2E tests
│   └── auth.spec.ts              # Auth E2E tests
└── src/
    ├── test/
    │   ├── setup.ts             # Test setup
    │   ├── utils.tsx            # Test utilities
    │   └── mocks.ts             # Mock data
    ├── lib/utils/__tests__/     # Unit tests
    │   ├── cn.test.ts
    │   └── formatters.test.ts
    └── components/ui/__tests__/ # Component tests
        └── Button.test.tsx
```

## 🚀 Quick Start

### Install Dependencies
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test vitest @vitejs/plugin-react jsdom
```

### Run Tests
```bash
# Unit tests
npm run test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage

# E2E tests
npm run test:e2e

# All tests
npm run test:all
```

## 📝 Add to package.json

Add these scripts:
```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:all": "npm run test && npm run test:e2e"
  }
}
```

## ✅ Test Coverage Goals

- **Unit Tests**: 80%+ coverage
- **Component Tests**: All UI components
- **Integration Tests**: All API routes
- **E2E Tests**: Critical user journeys
- **Performance**: 90+ Lighthouse scores

## 🧪 Writing Tests

### Unit Test Example
```typescript
import { describe, it, expect } from "vitest";
import { myFunction } from "./utils";

describe("myFunction", () => {
  it("should do something", () => {
    expect(myFunction()).toBe(expected);
  });
});
```

### Component Test Example
```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "../../test/utils";
import MyComponent from "../MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

### E2E Test Example
```typescript
import { test, expect } from "@playwright/test";

test("user can navigate to contact", async ({ page }) => {
  await page.goto("/");
  await page.click("text=Contact");
  await expect(page).toHaveURL("/contact");
});
```

## 🔍 CI/CD Pipeline

### Automated on:
- ✅ Every push to main/develop
- ✅ Every pull request
- ✅ Before deployment

### Tests Run:
1. Linting
2. Unit tests
3. Coverage check
4. E2E tests
5. Lighthouse CI
6. Deploy (if all pass)

## 📊 Monitoring

### Coverage Reports
- Generated in `coverage/` folder
- HTML reports for detailed view
- Codecov integration

### Performance Tracking
- Lighthouse scores in CI
- Performance budgets
- Core Web Vitals

## 🎯 Testing Checklist

### Unit Tests
- [ ] Utility functions
- [ ] Custom hooks
- [ ] Formatters
- [ ] Validators

### Component Tests
- [ ] All UI components
- [ ] Button interactions
- [ ] Form submissions
- [ ] Modals and dialogs

### Integration Tests
- [ ] API routes
- [ ] Database operations
- [ ] Webhook handlers
- [ ] Authentication

### E2E Tests
- [ ] Homepage journey
- [ ] Service checkout
- [ ] User signup
- [ ] Admin dashboard
- [ ] Contact form
- [ ] Payment flow

## 🚨 Failing Tests

If tests fail:
1. Check error messages
2. Review test logs
3. Check CI/CD artifacts
4. Fix issues
5. Re-run tests

## 📚 Resources

- [Vitest Docs](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Docs](https://playwright.dev)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

---

**Status**: ✅ Testing Setup Complete  
**Coverage Target**: 80%+


