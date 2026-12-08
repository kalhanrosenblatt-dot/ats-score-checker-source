# Free ATS Score Check

A free browser-only resume text checker from [Resumes ATS](https://resumesats.com/).

**[Try the live tool](https://resumesats.com/free-ats-resume-checker/)**

Paste plain resume text for an estimate of text readability and structure. Optionally list skills from a specific job posting to see exact phrase matches separately.

## Run it locally

Open `index.html` in a browser, or serve this folder with any static file server. There are no dependencies, build steps, API keys, or account requirements.

## What the score means

- Recognizable section headings: 30 points
- Contact and date patterns: 20 points
- Scannable bullets: 25 points
- Plain-text readability: 25 points

The optional keyword check does not change the readability score. The app processes the text in your browser and does not upload or persist it. It does not open files, test an employer's actual ATS, or predict interview results.

## Project files

- `index.html`: accessible form and result layout
- `style.css`: responsive visual design
- `score.js`: scoring and exact phrase matching
- `app.js`: sample input, validation, and rendering

See the [ATS resume formatting guide](https://resumesats.com/ats-resume-format-guide/) for related guidance.

Use the [résumé export and reading-order worksheet](docs/reading-order-check.md) to compare an exported file with the original and reproduce common warnings with fictional text.
