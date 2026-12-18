
# AI Integration Documentation

## 1. Overview

Insight AI includes an AI Assistant that allows authenticated users to ask questions and receive AI-generated responses.

The application uses Google's Gemini API to generate responses.

## 2. Technologies Used

- Next.js API Routes
- Google Gemini API
- TypeScript
- Supabase Authentication

## 3. How It Works

The AI request follows these steps:

1. The user enters a question in the AI Assistant.
2. The frontend sends the message to the backend API.
3. The backend checks whether the user is authenticated using Supabase.
4. The backend validates the message.
5. The message is sent to the Gemini API.
6. Gemini generates a response.
7. The backend returns the response to the frontend.
8. The response is displayed in the AI Assistant.

## 4. API Endpoint

**Endpoint:** `/api/chat`

**Method:** POST

**Request format:**

```json
{
  "message": "Explain customer analytics"
}
```

**Response:**

The API returns the AI-generated response to the frontend.

## 5. Authentication and Validation

- Only authenticated users can access the AI API.
- Empty messages are rejected.
- Messages longer than 2000 characters are rejected.
- Unauthenticated requests receive a 401 Unauthorized response.

## 6. API Key Security

The Gemini API key is stored in the `.env.local` file during local development.

The key is accessed only by the backend using the environment variable:

`GEMINI_API_KEY`

It is not exposed to the browser.

The `.env.local` file is excluded from Git using `.gitignore`.

## 7. Error Handling

The backend handles:
- Missing API key configuration.
- Unauthorized requests.
- Invalid messages.
- Gemini API failures.

Errors are logged on the server, while the frontend receives a safe error response.

## 8. Future Improvements

- Store previous AI conversations.
- Add conversation history.
- Support suggested questions.
- Improve response formatting.
- Add streaming AI responses.
