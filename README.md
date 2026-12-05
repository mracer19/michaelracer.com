# michaelracer.com

Personal site built with Jekyll and hosted free on GitHub Pages.

## Editing (all doable in the GitHub web editor)
| To change | Edit |
|---|---|
| Name, headline, email, LinkedIn/GitHub links | `_config.yml` |
| Home page jobs (first 3 shown) | `_data/experience.yml` |
| Home page intro | `index.html` (background photo URL is in `.home-hero` in `assets/css/style.css`) |
| Résumé | jobs in `_data/experience.yml`; summary, education, skills in `_data/resume.yml` (add `assets/resume.pdf` to show a Download button) |
| Portfolio | one Markdown file per project in `_projects/` |
| Blog | one file per post in `_posts/`, named `YYYY-MM-DD-title.md` |
| Photo | replace `assets/img/headshot.jpg` |
| Colors / fonts | `assets/css/style.css` |

Commits to `main` publish automatically in 1–2 minutes.

## Preview locally (optional)
```
bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000.

## Contact form (optional)
Email link works out of the box. For a form, create a free form at formspree.io and paste its ID into `formspree_id` in `_config.yml`.

See `SETUP-GODADDY-GITHUB.md` for domain setup.
