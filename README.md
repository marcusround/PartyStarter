# PartyKit + p5 Minimal Starter

Very small proof-of-concept starter for a shared drawing canvas using:

- PartyKit for the multiplayer room
- PartySocket for the client connection
- p5.js for the drawing sketch

## What it does

- Serves a plain HTML page
- Opens one shared PartyKit room called `shared-canvas`
- Broadcasts brush strokes to every connected client
- Replays existing strokes to new clients when they connect

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start PartyKit:

```bash
npm run dev
```

3. Open `http://localhost:1999` in two tabs and draw.

## Deploy to a live URL

1. Log in to PartyKit:

```bash
npx partykit login
```

2. Make sure the `name` in `partykit.json` is unique for your account.

3. Deploy:

```bash
npx partykit deploy
```

After deploy, PartyKit will provision a URL like:

```text
https://<project-name>.<your-partykit-user>.partykit.dev
```

## Project structure

- `src/server.js`: minimal PartyKit room server
- `public/index.html`: plain page shell
- `public/app.js`: p5 sketch + PartySocket client
