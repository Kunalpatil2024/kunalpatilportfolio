# Kunal Patil: Video Editor Portfolio

React + Vite + Tailwind + Framer Motion + Lucide.

## Run
```
npm install
cp .env.example .env     # set your admin password
npm run dev              # http://localhost:5173
npm run build            # production build in /dist
```

## Things to personalise (all in plain files)
| What | Where |
|---|---|
| Email, social links, showreel, skills | `src/data/site.js` |
| Projects | `public/projects.json` |
| Profile photo | put `public/profile.jpg`, then swap the placeholder in `src/App.jsx` (comment shows the line) |
| SEO title/description | `index.html` |

## ADD NEW PROJECT (2 minutes)
1. Open `public/projects.json` and copy one block `{ ... }`. Add a comma between blocks.
2. Fill in:
   - `title`, `description`
   - `category`: exactly one of Podcast Editing, Creator-Led Content, D2C Advertisements, UGC Advertisements, Cinematic Product Videos, Social Media Reels
   - `videoUrl`: any of
     - YouTube: `https://www.youtube.com/watch?v=ID` (or youtu.be / shorts link)
     - Vimeo: `https://vimeo.com/123456789`
     - Direct MP4: `https://example.com/video.mp4`
     - Local MP4: save to `public/videos/my-edit.mp4`, use `"/videos/my-edit.mp4"`
   - `thumbnail`: `"/videos/thumbnails/my-edit.jpg"` (file in `public/videos/thumbnails/`). Leave `""` for YouTube and the thumbnail is fetched automatically.
   - `software`: `["DaVinci Resolve", "After Effects"]`
   - `featured`: `true` or `false`
3. Save. The site updates instantly in dev; redeploy for production.

## Admin dashboard (optional)
Visit `/#/admin` and sign in with `VITE_ADMIN_PASSWORD`. Add, edit and delete projects with a form, then press **Download projects.json** and replace `public/projects.json`.
Honest limits: this is a static site with no server, so the password is only a convenience gate (it is bundled into the site code) and dashboard edits are saved only in your own browser until you download and replace the file. Never reuse a real password.

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New, Project**, import the repo. Vercel detects Vite (build `npm run build`, output `dist`).
3. Under **Environment Variables** add `VITE_ADMIN_PASSWORD`.
4. Click **Deploy**. Every `git push` that changes `projects.json` redeploys automatically.
