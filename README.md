# Insight AI – SaaS Analytics Dashboard

Insight AI is an AI-powered SaaS analytics dashboard designed to help users monitor customer information, visualize activity data, and interact with an AI assistant through a clean and responsive interface.

## Live Demo

**Live Application:** (https://insight-ai-nbabbhhv5-insight-ai5.vercel.app/login)

**GitHub Repository:** https://github.com/tapasibahinipaty/insight-ai

## Features

- **User Authentication:** Secure user login, signup, and logout using Supabase Authentication.
- **Dashboard:** A centralized dashboard with analytics and customer information.
- **Activity Chart:** Visual representation of weekly user activity using Recharts.
- **Customer Management:** Display customer records retrieved from Supabase.
- **Customer Search:** Search and filter customer records.
- **AI Assistant:** AI-powered responses using the Google Gemini API.
- **Protected Routes:** Restrict dashboard and API access to authenticated users.
- **Responsive Interface:** Built with Tailwind CSS.
- **Testing:** Unit tests using Vitest and React Testing Library, and end-to-end tests using Playwright.
- **CI Pipeline:** Automated linting and unit testing through GitHub Actions.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase | Authentication and database |
| Google Gemini API | AI assistant |
| Recharts | Data visualization |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Playwright | End-to-end testing |
| Git & GitHub | Version control |
| GitHub Actions | Continuous Integration |
| Vercel | Deployment |

## Project Structure

```text
insight-ai/
├── .github/
│   └── workflows/
│       └── ci.yml
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts
│   │   ├── components/
│   │   ├── lib/
│   │   ├── login/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── proxy.ts
│   └── test/
├── tests/
├── .env.local
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/tapasibahinipaty/insight-ai.git
```

### 2. Navigate to the project directory

```bash
cd insight-ai
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and configure the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
GEMINI_API_KEY=your_gemini_api_key
```

Use your own credentials. Never commit `.env.local` or expose your Gemini API key.

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Testing

### Run unit tests

```bash
npm test -- --run
```

Unit and component tests are implemented using Vitest and React Testing Library.

### Run end-to-end tests

```bash
npx playwright test
```

End-to-end tests cover authentication, protected dashboard access, login, and logout.

Configure the following local environment variables to run authentication tests:

```env
PLAYWRIGHT_TEST_EMAIL=your_test_email
PLAYWRIGHT_TEST_PASSWORD=your_test_password
```

These credentials should remain private and must never be committed.

## Continuous Integration

GitHub Actions automatically runs the following checks when code is pushed to the main branch or a pull request is created:

1. Install project dependencies.
2. Run ESLint.
3. Execute unit tests.

## Deployment

The application is deployed using Vercel.

Push changes to the connected GitHub repository to trigger a new deployment.

## Security

- Supabase Row Level Security policies protect customer data.
- Authentication is required for protected dashboard and API access.
- Gemini API credentials are stored in server-side environment variables.
- Sensitive environment files are excluded from Git.

## Future Improvements

- Advanced analytics and reporting.
- Customer data export.
- More interactive dashboard visualizations.
- Additional AI-powered insights.

## Author

**Tapasi Bahinipaty**

GitHub: https://github.com/tapasibahinipaty
