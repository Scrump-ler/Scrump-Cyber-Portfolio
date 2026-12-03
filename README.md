# Sean Crumpler - Cybersecurity Portfolio

A static portfolio website built with HTML, CSS, and a small amount of vanilla JavaScript. It has no build step or package dependencies.

## Project structure

```text
Scrump-Cyber-Portfolio/
|-- index.html                 Main page and portfolio content
|-- css/
|   `-- styles.css             Theme, layout, components, and responsive styles
|-- js/
|   `-- main.js                Mobile navigation, image fallbacks, and footer year
|-- images/
|   |-- headshot.jpg
|   |-- forensic screenshots
|   `-- certificates/          Internship certificate images
`-- certificates/              Certificate PDFs
```

## View the website

Open `index.html` in a browser. You do not need Python, Node.js, React, or a development server to view the portfolio.

To publish it with GitHub Pages, keep `index.html`, `css/`, `js/`, `images/`, and `certificates/` together in the published repository.

## Updating content

- Edit the relevant section in `index.html`.
- Put new styles in `css/styles.css`; responsive rules are grouped near the end of the file.
- Put JavaScript behavior in `js/main.js`.
- Store screenshots and headshots in `images/`, and update their relative paths in `index.html`.
- Store certificate PDFs in `certificates/`.
