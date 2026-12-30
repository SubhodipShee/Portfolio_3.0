# Portfolio 3.0

My developer portfolio, built with plain HTML, CSS and JavaScript. There is nothing to install: open `index.html` in a browser.

**Live site:** https://subhodipshee.github.io/Portfolio_3.0/

## Which file do I edit?

| I want to change | Open |
|---|---|
| A project (add, edit, remove, reorder) | `projects.js` |
| Opening text, about, skills, experience, contact | `index.html` |
| Colours | the top of `style.css` |
| Photos and screenshots | the `images` folder |

`project.html` (the case study page) and `script.js` fill themselves from `projects.js`, so they rarely need editing.

## Add a project

1. Put the screenshot in `images`, for example `images/myproject.jpg`. About 1600px wide and under 300 KB is best.
2. In `projects.js`, copy this block and paste it after another project's `},`

```js
  {
    id: "myproject",
    name: "My Project",
    featured: false,
    headline: "One line about what it does",
    summary: "Two or three sentences about it.",
    image: "images/myproject.jpg",
    tech: ["React", "Node.js"],
    demo: "https://example.com",
    demoNote: "",
    github: "https://github.com/SubhodipShee/myproject",
    caseStudy: null
  },
```

3. Save and refresh the page.

Set `featured: true` for a large row. For a detailed page, copy a `caseStudy` block from FinoSpark.

If all projects disappear after an edit, a quote `"` or comma `,` is probably missing in `projects.js`.

## Change a photo

Save the new photo with the same name, for example `images/profile.png`, and replace the old one. If the name is different, change it in the code too.

## Contact form

Messages are sent through [Formspree](https://formspree.io).
