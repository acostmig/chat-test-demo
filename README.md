# AI Chat Demo - Playwright Testing Project

A Next.js web application that demonstrates AI-powered chat functionality with comprehensive automated testing using Playwright.

## 📋 What This Project Does

This is a simple chat application where users can:
1. Type a question into a text box
2. Click "Ask Question" to submit
3. Receive an AI-generated response with rich formatting (code, lists, links, etc.)

The project includes **automated visual tests** that verify the application works correctly without manual testing.

---

## 🎯 Project Overview

### For QA Teams

This project demonstrates:
- **Automated UI Testing** - Tests run automatically in a browser
- **Visual Regression Testing** - Screenshots verify the UI looks correct
- **API Mocking** - Tests don't require a real API key or network connection
- **Fixture-Based Testing** - Reusable test data in JSON files

### For IT Leadership

**Business Value:**
- Reduces manual testing time from hours to minutes
- Catches UI bugs before they reach main(master) branch
- Tests run automatically on every Pull/Merge request 
- Visual snapshots document expected behavior and enables for anyone to view exactly what their code change
- Visual snaphsots can also be updated just as easy once changes are accepted by the dev

**Technical Stack:**
- **Next.js** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Playwright** - Industry-standard browser automation
- **OpenAI API** - AI-powered responses

---

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (version 20+) - [Download here](https://nodejs.org/)
2. **pnpm** package manager - Install with: `npm install -g pnpm`
3. **OpenAI API Key** (only for running the actual app, not for tests)

### Installation

```bash
# 1. Install dependencies
pnpm install

# 2. Install Playwright browsers
pnpm exec playwright install chromium

# 3. Set up your API key (create .env.local file)
# Copy .env.local and replace with your actual OpenAI API key
```

### Running the Application

```bash
# Start the development server
pnpm dev

# Open http://localhost:3000 in your browser
```

---

## 🧪 Running Tests

### Quick Start

```bash
# Run all tests (headless mode)
pnpm test

# Run tests with visible browser (watch tests run)
pnpm test:headed

# Run tests in interactive UI mode (recommended for development)
pnpm test:ui
```

### Test Commands Explained

| Command | What It Does | When to Use |
|---------|-------------|-------------|
| `pnpm test` | Runs all tests in the background | CI/CD pipelines, quick verification |
| `pnpm test:headed` | Shows browser while tests run | Debugging, demonstrations |
| `pnpm test:ui` | Opens interactive test interface | Development, exploring test results |
| `pnpm test:snap:update` | Updates visual snapshots | After intentional UI changes |

---

## 📁 Project Structure

```
chat-test-demo/
├── app/                          # Application code
│   ├── api/chat/route.ts         # API endpoint (calls OpenAI)
│   ├── components/               # Reusable UI components
│   │   └── ResponseDisplay.tsx   # Renders markdown responses
│   └── page.tsx                  # Main chat page
│
├── tests/                        # All test files
│   ├── chat.spec.ts              # Main test file
│   ├── fixtures/                 # Test data (JSON files)
│   │   ├── code-block-response.json
│   │   ├── complex-markdown-response.json
│   │   ├── headings-response.json
│   │   └── ... (11 total fixtures)
│   └── snapshots/                # Visual baseline images
│       └── chat.spec.ts-snapshots/
│           ├── code-block-response.png
│           ├── complex-markdown-response.png
│           └── ... (11 total snapshots)
│
├── output/                       # Test results (gitignored)
│   ├── test-artifacts/           # Videos, traces, screenshots
│   └── html-report/              # Interactive test report
│
├── .env.local                    # API key (gitignored)
├── playwright.config.ts          # Test configuration
└── package.json                  # Project dependencies
```

---

## 🧩 How Testing Works

### 1. Fixtures (Test Data)

Located in `tests/fixtures/`, these JSON files contain pre-defined AI responses:

```json
{
  "answer": "Here's a JavaScript example:\n\n```javascript\nconst x = 42;\n```"
}
```

**Why use fixtures?**
- Tests run without calling the real OpenAI API (faster, cheaper)
- Results are predictable and consistent
- No expensive LLM calls are needed for testing (this exponentially adds up)
- Can test edge cases (errors, long responses, etc.)

### 2. Snapshot Tests

Located in `tests/chat.spec.ts`, these tests:

1. Load a fixture (mock AI response)
2. Display it in the browser
3. Take a screenshot
4. Compare with the saved baseline image
5. **Fail if anything changed unexpectedly**

**Example:**
```typescript
test(`should match snapshot for code-block-response`, async ({ page }) => {
  // Loads fixture, renders response, compares screenshot
});
```

### 3. Test Execution Flow

```
┌─────────────┐
│ Start Test  │
└──────┬──────┘
       │
       ▼
┌─────────────────────┐
│ Start Dev Server    │
│ (http://localhost)  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Open Browser        │
│ Navigate to Page    │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Mock API Response   │
│ (use fixture data)  │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ User Types Question │
│ Clicks Submit       │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Response Displays   │
│ Take Screenshot     │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ Compare with        │
│ Baseline Snapshot   │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│ ✅ Pass or ❌ Fail  │
└─────────────────────┘
```

---

## 🔄 Updating Visual Baselines

When you **intentionally change the UI** (new design, updated styling), snapshots will fail. This is expected!

### Steps to Update Snapshots:

1. **Review the changes** - Make sure they're intentional
2. **Update baselines**:
   ```bash
   pnpm test:snap:update
   ```
3. **Verify updates** - Check the new snapshots look correct
4. **Commit new snapshots** to git

⚠️ **Important:** Only update snapshots when UI changes are intentional. Unexpected changes might indicate a bug!

---

## 🛠️ Troubleshooting

### Tests Are Failing

**Check:**
1. Is the dev server running? (Playwright auto-starts it)
2. Are you on the correct git branch?
3. Did someone change the UI without updating snapshots?

**Debug Steps:**
```bash
# Run with visible browser
pnpm test:headed

# Run in UI mode for detailed inspection
pnpm test:ui
```

### API Key Issues

Tests **don't need** an API key (they use fixtures).

For running the actual app:
1. Get API key from [OpenAI Platform](https://platform.openai.com/)
2. Create `.env.local` file:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

### Port 3000 Already in Use

```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

---

## 📝 Summary for Stakeholders

### What We Built
A chat application with AI responses, fully tested using automated browser tests.

### Why It Matters
- **Faster QA** - Tests run in minutes, not hours
- **Consistent Quality** - Every change is automatically verified
- **Visual Proof** - Screenshots document expected behavior
- **Cost Savings** - Catches bugs before production

### Technical Highlights
- 11 comprehensive test fixtures covering various response types
- Visual regression testing with snapshot comparison
- Full trace capture for debugging failures
- CI/CD ready for automated testing pipelines

### Success Metrics
- **Test Coverage**: UI interactions, API responses, markdown rendering
- **Test Speed**: ~30 seconds for full suite
- **Maintenance**: Minimal - update snapshots only when UI changes
- **Reliability**: Deterministic results (no flaky tests)
