# LolSearch

LolSearch is a meme-first chaos search simulator.

It does **not** try to be factual. It generates 5–10 absurd, internet-style responses for any query, with personality-driven tones and a fake Truth Meter.

## Live Demo

- Website: https://ls0.vercel.app
- Repository: https://github.com/cyber-dev0x/lolsearch
- Legacy repo (archived): https://github.com/cyber-dev0x/ls

## Modes

- Reddit Mode
- Conspiracy Mode
- Silicon Valley Mode
- Schizo Mode
- Twitter Mode
- NPC Mode

## Features

- 5–10 short responses per query
- Different internet personas per line
- Increasing chaos level as session continues
- Humorous `Truth Meter` output (`Accuracy` + `Confidence`)
- Fully static deployment (no backend)

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Vercel (hosting)

## Run Locally

```bash
# from repository root
python3 -m http.server 8080
# open http://localhost:8080
```

## Project Structure

```text
.
├── index.html
├── styles.css
├── app.js
├── vercel.json
├── LICENSE
└── README.md
```

## Deployment

```bash
vercel --prod
```

## License

MIT — see [LICENSE](./LICENSE).
