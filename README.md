# LIFE-FG 2027 website

Website of **LIFE-FG: 1st Workshop on Lifelong Face and Gesture Models — Updating Deployed Systems**, held with IEEE FG 2027 (Marrakesh, Morocco, April 2027).

Plain static site, no build step:

- `index.html` — the whole page
- `assets/css/style.css` — styles
- `assets/img/` — favicon and images

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

Every push to `main` deploys the site with GitHub Actions (`.github/workflows/deploy.yml`). In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Common edits

- **Photos**: put images in `assets/img/` and replace the initials inside `.avatar` (organizers) or `.ph` (speakers) with `<img src="assets/img/name.jpg" alt="">`.
- **Submission link**: in the `#cfp` section, point the primary button to the CMT URL.
- **Program Committee**: replace the text in the `.pc` block with the list of names.
