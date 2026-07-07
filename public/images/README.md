# Main page — image assets

Drop your photos here using the **exact filenames** below. They appear
automatically (Vite hot-reloads). Until a file exists, that slot keeps showing
the original CSS placeholder art — nothing breaks.

## Hero (profile photo)

| File | Used for |
| ---- | -------- |
| `hero.jpg` | Round profile photo in the Hero section |
| `about-portrait.jpg` | Portrait in the "a little about myself" polaroid (4:5 works best) |

## About Me carousel — `about/`

| File | Card label |
| ---- | ---------- |
| `about/personal.jpg`      | Personal photo |
| `about/travel.jpg`        | Travel |
| `about/work.jpg`          | Work moment |
| `about/life.jpg`          | Life moment |
| `about/side-projects.jpg` | Side projects |

## Beyond Work polaroids — `beyond/`

| File | Caption |
| ---- | ------- |
| `beyond/fieldtrip.jpg` | Field Trip Days |
| `beyond/snow.jpg`      | Snow in the Himalayas |
| `beyond/gang.jpg`      | The Whole Gang |
| `beyond/suited.jpg`    | Suited Up |
| `beyond/trek.jpg`      | Trek with the Boys |
| `beyond/crew.jpg`      | Good Company |
| `beyond/candid.jpg`    | Candid Nights |

## Tips
- `.jpg` is assumed. To use `.png`/`.webp`, change the matching `src` in the
  component (Hero → `src/components/Hero.jsx`, carousel → `src/components/About.jsx`,
  polaroids → `src/components/BeyondWork.jsx`).
- Polaroids/carousel crop to fill (`object-cover`), so roughly square or portrait
  photos look best. The hero is a square crop.
- Keep large photos as WebP/JPG (not PNG) to keep the page fast.
