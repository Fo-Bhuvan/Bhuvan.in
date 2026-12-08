# Bhuvan Jha — Developer portfolio

A personal portfolio for Bhuvan Jha, a computer science diploma student and founder of Zenox Verse. The site uses a Batman-inspired visual theme to present selected projects, skills, and contact links.

## Explore the site

- Toggle the **Bat-Signal** to change the hero lighting.
- Filter project cards by **Web**, **Python & AI**, or **Interactive**.
- Press **/** or choose **Quick navigation** in the footer to jump to a section.
- Try the **Table & Toast** sample menu and watch the rupee total update as you change quantities. It runs entirely in the browser.
- Use the collapsible mobile navigation or check the live India Standard Time clock.

## Run locally

Use Git, Python 3, and a modern browser. The site uses plain HTML, CSS, and JavaScript with no build step.

```bash
git clone https://github.com/Fo-Bhuvan/Bhuvan.in.git
cd Bhuvan.in
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). If your Python command is `python3`, use it in place of `python`. You can also open `index.html` directly.

## Where to edit

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Profile copy, project cards, social links, base layout, clock, mobile navigation, and menu demo |
| [night.css](night.css) | Hero lighting, responsive theme, focus styles, and reduced-motion styling |
| [night.js](night.js) | Bat-Signal toggle, project filters, and keyboard navigation |
| [bat.svg](bat.svg), [metal.webp](metal.webp), [night.webp](night.webp) | Icon, signal artwork, and hero background |

When adding or reordering project cards, update the filter groups in `night.js`. They currently reference the cards by position.

## Smoke check

1. Switch the signal off and on. Check that the hero lighting and button label follow the state.
2. Choose **Interactive** and check that only the menu demo and portfolio cards appear. Select **All** to restore the full grid.
3. Press **/**, follow a section link, then try the mobile navigation at a narrow viewport.
4. Add two iced lattes to the sample menu and check that the total reads ₹320.

[Zenox Verse source](https://github.com/Fo-Bhuvan/Zenox-Verse) · [LinkedIn](https://www.linkedin.com/in/bhuvan-jha-63a163357/)
