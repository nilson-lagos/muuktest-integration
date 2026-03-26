# muuktest-integration

MuukTest integration for Playwright test reporting to ControlHub.

## Setup

### 1. Copy ControlHub Files

Copy the entire `controlHub` folder to your Playwright project root. Your project structure should look like:

```
your-project/
├── controlHub/
│   ├── apiUtils.ts
│   ├── controlHubReporter.ts
│   ├── gitUtils.ts
│   └── videoUtils.ts
├── tests/
│   └── ... your test files
├── playwright.config.ts
├── .env
└── package.json
```

### 2. Create Environment File

Create a `.env` file in your project root with the following variables:

```dotenv
GITHUB_TOKEN=your_github_token_here
CONTROLHUB_KEY=your_controlhub_key_here
```

#### How to obtain the keys:

- **CONTROLHUB_KEY**: Obtain from ControlHub application under your account settings or API keys section.
- **GITHUB_TOKEN**: Generate a personal access token from your GitHub account:
  1. Go to GitHub → Settings → Developer settings → Personal access tokens
  2. Click "Generate new token"
  3. Select the required scopes (repo access)
  4. Copy the generated token

### 3. Configure Playwright

Add the ControlHub reporter to your `playwright.config.ts`:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['./controlHub/controlHubReporter.ts']
  ],
  // ... rest of your config
});
```

### 4. Run Tests

Run your Playwright tests as usual:

```bash
npx playwright test
```

Test results will automatically be reported to ControlHub.
