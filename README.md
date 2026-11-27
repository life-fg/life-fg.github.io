# LIFE-FG 2027 website

Website of **LIFE-FG: 1st Workshop on Lifelong Face and Gesture Models — Updating Deployed Systems**, held with IEEE FG 2027 (Marrakesh, Morocco, April 2027).

Plain static site, no build step:

| File | Tab |
|---|---|
| `index.html` | Home: overview, topics at a glance, key dates, speakers |
| `call-for-papers.html` | Topics, important dates, submission format, review |
| `program.html` | Schedule and invited speakers |
| `organizers.html` | Organizers, Program Committee, contact |
| `assets/css/style.css` | Styles |
| `assets/js/main.js` | Scroll motion (reveal, hero card tilt, program timeline) |
| `assets/img/` | Favicon and organizer photos |

The header and footer are repeated in each HTML file: when you change a nav link or the footer, change it in all four.

Preview locally with `python3 -m http.server` and open <http://localhost:8000>.

Every push to `main` deploys the site with GitHub Actions (`.github/workflows/deploy.yml`). In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Common edits

- **Submission link**: in `call-for-papers.html`, section `#submission`, point the button to the CMT URL.
- **Speaker photos**: put a square image in `assets/img/` and replace the initials inside `.avatar` with `<img src="assets/img/name.jpg" alt="Name">`.
- **Program Committee**: replace the text in the `.pc` block of `organizers.html` with the names.
- **Motion**: elements with `data-reveal` fade in on scroll; children of `data-stagger` fade in one after the other. Visitors with "reduce motion" turned on see no animation.
