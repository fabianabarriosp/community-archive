# Memories of Eindhoven — community archive prototype

Royal Library / Amexio · Coralie & Fabiana · Next.js

## Run it
```
npm install      # only the first time
npm run dev      # then open http://localhost:3000
```
Open a wall screen (e.g. /wall/adding) in a second browser window: the phone and iPad screens talk to it.

## Use it on the real iPad, phone and wall
1. Laptop, iPad and phone on the **same Wi-Fi**.
2. Run `npm run dev`. The terminal shows two addresses: `Local: http://localhost:3000` and `Network: http://192.168.x.x:3000`.
3. On the **iPad**: open the **Network** address (not localhost!) + a screen, e.g. `http://192.168.x.x:3000/ipad/collection?c=punks-at-the-pub`.
4. On the **laptop / projector**: open the wall screen, e.g. `http://localhost:3000/wall/adding`.
5. On the iPad tap **Save to my phone**, **Add your memory → With my phone** or **Is this you?** — a QR code appears. **Scan it with your phone camera** and the phone screen opens.
6. Everything that changes the wall goes through `/api/wall`, so iPad, phone and wall stay in sync.

## Who owns what
| Folder | Owner |
|---|---|
| `app/ipad/` (intro, discover, year picker, still there?, collections…), `components/ipad/` | Coralie |
| `app/ipad/collection`, `memory`, `add`, `desk`, `components/ipad/fabiana/` | Fabiana |
| `app/wall/overview`, `preview`, `sound` | Coralie |
| `app/wall/video`, `app/wall/adding`, `components/wall/` | Fabiana |
| `app/phone/`, `components/phone/` | Fabiana |
| `data/memories-sami.json`, `public/memories/1950s`, `1960s` | Sami |
| `data/memories-coralie.json`, `public/memories/1970s`, `1980s` | Coralie |
| `data/memories-fabiana.json`, `public/memories/1990s`, `2000s` | Fabiana |
| `data/memories-quinn.json`, `public/memories/2010s` | Quinn |
| `components/ui/`, `lib/`, `app/api/`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx` | **SHARED — change only together** |

Photos, videos and music: see **CONTENT.md**.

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
