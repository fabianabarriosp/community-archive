# Memories of Eindhoven — community archive prototype

Royal Library / Amexio · Coralie & Fabiana · Next.js

## Run it
```
npm install      # only the first time
npm run dev      # then open http://localhost:3000
```
Open a wall screen (e.g. /wall/adding) in a second browser window: the phone and iPad screens talk to it.

## Who owns what
| Folder | Owner |
|---|---|
| `app/ipad/`, `components/ipad/` | Coralie |
| `app/wall/overview`, `preview`, `sound` | Coralie |
| `app/wall/video`, `app/wall/adding`, `components/wall/` | Fabiana |
| `app/phone/`, `components/phone/` | Fabiana |
| `data/memories-coralie.json` | Coralie (1950s–1970s) |
| `data/memories-fabiana.json` | Fabiana (1980s–2010s) |
| `components/ui/`, `lib/`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx` | **SHARED — change only together** |

Photos, videos and sounds go in `public/memories/` (e.g. `public/memories/punks-1.jpg`) and are linked from the JSON files.

## Every day
```
git checkout main
git pull
git checkout -b yourname/what-you-build     # e.g. fabiana/phone-upload
# … work …
git add .
git commit -m "Phone: upload form"
git push -u origin yourname/what-you-build
```
Then on GitHub: **Compare & pull request → Create → the other one checks → Merge**.
Never code directly on `main`. Before changing a SHARED file, send the other a message first.
