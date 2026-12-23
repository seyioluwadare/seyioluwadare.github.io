# Seyi Oluwadare

Academic portfolio for [seyioluwadare.github.io](https://seyioluwadare.github.io/). The site uses static HTML, CSS and JavaScript on GitHub Pages. No build or package installation is required.

## Local development

From the repository root run `python3 -m http.server 3000 --bind 127.0.0.1` and visit the site on port 3000. Use HTTP so the research page can load its JSON data and the pages can load the SVG icons.

## Content

- `index.html` contains the profile, research interests and news.
- `education-experience.html`, `projects.html`, `services.html` and `achievements.html` cover experience, projects, teaching, service and honors.
- `research.html` loads the ordered list in `publications.json`. Each record uses a type of `journal`, `conference`, `technical` or `forthcoming`. Include a year, title, authors and venue. Use `url` for the paper link. For a manuscript figure, set `thumbnail` to the local image path, `figureAlt` to a short description, and `figureCredit` to the source and credit line.
- `CV.pdf` opens in a new browser tab. The adjacent download button saves the same file. Check the contact information before replacing it.

The two ASEE thumbnails are SVG reconstructions of the supplied screenshots. The [blade vortex review](https://doi.org/10.1007/s44369-026-00023-5) uses the publisher’s [Figure 7](https://media.springernature.com/full/springer-static/image/art%3A10.1007%2Fs44369-026-00023-5/MediaObjects/44369_2026_23_Fig7_HTML.png) unchanged. The spacecraft article uses the original Figure 1 from Electronics Cooling. Publication figures retain their respective rights and are separate from the code license.

Each page includes the navigation, profile and footer so they render without JavaScript. Keep the profile in sync with `index.html` and put page-specific content in `main`. Use the profile name as the home page heading and give each interior page its own heading. Shared styles and behavior live in `styles.css` and `scripts.js`.

See [LICENSE](LICENSE) for the MIT license. The locally hosted Inter and Source Serif 4 fonts include their SIL Open Font Licenses in `fonts/`.
