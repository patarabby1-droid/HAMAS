# Mistral Chat

Minimal web app that calls the Mistral API with the official TypeScript SDK (`@mistralai/mistralai`) using the `mistral-small-latest` model. The API key stays on the server; the browser only talks to the local `/api/chat` endpoint.

## Setup

1. Install dependencies:

   ```bash
   cd mistral-chat
   npm install
   ```

2. Get an API key from [console.mistral.ai](https://console.mistral.ai/) and run the server with it:

   ```bash
   MISTRAL_API_KEY=<your-key> npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) and start chatting.

## Production build

```bash
npm run build
MISTRAL_API_KEY=<your-key> npm start
```

## Structure

- `src/server.ts` — Express server, holds the API key, calls Mistral, keeps conversation history in memory.
- `public/index.html` — Single-page chat UI (no build step).
