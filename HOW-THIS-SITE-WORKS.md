# How this site works

My portfolio at andychoo.com. It's built with React (Create React App) and Material UI, and hosted on GitHub Pages.

## Where things are

```text
client/
├── public/assets/          Pictures and videos (project previews are in previews/)
└── src/
    ├── App.js              Puts the sections on the page in order
    ├── App.css             Site colors, fonts and a few shared styles
    ├── styles/styles.jsx   Material UI theme (fonts, screen-size breakpoints)
    ├── data/projects.js    ← Every project's text, links, pictures and write-up
    └── components/         One .jsx file per section, with its .css file next to it
        ├── Navbar          Top bar
        ├── About           Intro, photo, credential popups
        ├── Projects        Projects section: the grid of cards and which popup is open
        ├── ProjectCard     One project card (picture/video, title, buttons)
        ├── ProjectPopup    The Details popup
        ├── Skills          Skills section (the skill list is at the top of the file)
        ├── Contact         Contact form (EmailJS)
        └── Footer          Bottom bar
```

To restyle something, find its `className` in the `.jsx` file, then look in the `.css` file with the same name.

## Common changes

**Edit a project:** change its text in `data/projects.js`.

**Add a project:** copy a project block in `data/projects.js` and change it. Put its picture and video in `public/assets/previews/`.

**Hide a project:** add `hidden: true` to it.

**Hide a button:** set `demoUrl` or `sourceUrl` to `""`. A project with empty `sections` has no Details button.

**Change colors:** edit the `--color-...` values at the top of `App.css`.

**Phone layout:** each CSS file has its phone and tablet rules at the bottom, inside `@media (...)` blocks. `max-width: 569px` means phones.

## How the preview videos work

On cards with a `previewUrl`, the video's `poster` is the project picture, so the picture shows until the video plays. `ProjectCard.jsx` plays it on hover on a computer. On a phone, it plays while the card is on screen, using the `useInView` hook from the `react-intersection-observer` package. Stopping calls `load()`, which puts the picture back.

## Run locally

```bash
cd client
npm install
npm start
```

The contact form needs the EmailJS keys in `client/.env`, which stays on my computer.

## Publish

```bash
cd client
npm run deploy
```

This builds the site and pushes it to the `gh-pages` branch, which serves andychoo.com. Then commit and push the source to `main`.
