# Pit Cleaning Pros

Next.js site for septic tank pumping, grease trap cleaning, catch basin service, hydrovac and vacuum truck work, and industrial tank cleaning across Canada.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Docker

Build and run with Compose:

```bash
docker compose up --build
```

The container serves the app on `http://localhost:3000`.

Build the image directly:

```bash
docker build -t pitcleaningpros:latest .
docker run --rm -p 3000:3000 pitcleaningpros:latest
```
