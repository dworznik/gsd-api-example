# gsd-api-example

Hono + Effect API deployed on Cloudflare Workers.

## Development

### Local development

Start the local development server with Wrangler:

```bash
npm run dev
```

The API will be available at `http://localhost:8787`.

### Build

Compile TypeScript to JavaScript (for non-Workers usage):

```bash
npm run build
```

### Run tests

```bash
npm test
```

### Lint

```bash
npm run lint
```

### Format

```bash
npm run format
```

## Deployment

Deploy to Cloudflare Workers:

```bash
npm run deploy
```

You must be authenticated with Cloudflare (`wrangler login`) before deploying.

### Post-deploy smoke test

```bash
curl https://gsd-api-example.<your-subdomain>.workers.dev/api/health
```

Expected response:

```json
{"status":"ok","timestamp":"2026-03-19T12:00:00.000Z"}
```

## API Endpoints

| Method | Path          | Description  |
| ------ | ------------- | ------------ |
| GET    | `/api/health` | Health check |
