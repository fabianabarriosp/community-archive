# Adding photos, videos and music

## Who does which decade
| Decade | Person | Your content file |
|---|---|---|
| 1950s, 1960s | Sami | `data/memories-sami.json` |
| 1970s, 1980s | Coralie | `data/memories-coralie.json` |
| 1990s, 2000s | Fabiana | `data/memories-fabiana.json` |
| 2010s | Quinn | `data/memories-quinn.json` |

Only edit **your own** JSON file and **your own** decade folders. Then nobody gets in each other's way.

## Where the files go
```
public/memories/
  1950s/   1960s/          ← Sami
  1970s/   1980s/          ← Coralie
  1990s/   2000s/          ← Fabiana
  2010s/                   ← Quinn
```

## File names
- small letters, no spaces, no accents: `collection-number.ext`
- photo: `gabber-01.jpg`
- video: `gabber-03.mp4` + a still image `gabber-03.jpg`
- music: `gabber-02.mp3` + a cover image `gabber-02-cover.jpg`

## Sizes (so the site stays fast and GitHub accepts it)
- Photos: **.jpg**, max **2000 px** wide, under **1 MB**
- Video: **.mp4**, **10–30 seconds**, under **20 MB**, no sound needed (or add `subtitles`)
- Music: **.mp3**, **30–60 seconds**, under **3 MB**

## Add one memory (2 steps)
1. Drag the file into your decade folder, e.g. `public/memories/1990s/gabber-04.jpg`.
2. In your JSON file, copy one memory block, paste it below the last one (mind the comma between blocks) and change the text:
```json
{ "id": "gabber-04", "collectionId": "gabber-raves", "type": "photo",
  "title": "Short title", "decade": "1990s", "place": "Strijp",
  "sharedBy": "Name", "story": "2–4 sentences, first person.",
  "src": "/memories/1990s/gabber-04.jpg" }
```
- `type` is `photo`, `video`, `audio` or `story`
- the `src` path starts with `/memories/…` (without `public`)
- video and audio also need `cover` (the image) and `duration` (e.g. `"0:20"`)

## New collection
Add one line to `collections` in your JSON file, then use its `id` in your memories:
```json
{ "id": "match-day", "title": "Match day", "theme": "Football", "decade": "1990s", "place": "Stratum" }
```

## Then save and share
```
git checkout main
git pull
git checkout -b yourname/content
git add .
git commit -m "Content: 1990s gabber photos"
git push -u origin yourname/content
```
On GitHub: **Compare & pull request → Create → Merge**.
