# Debanjan Sinha — M.Des Portfolio

A responsive, editorial-style React + Tailwind CSS portfolio starter for a Visual Communication designer at IIT Hyderabad.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Personalise before publishing

- Replace LinkedIn and Behance URLs with your profile URLs.
- Edit the `projects` array near the top of `src/main.jsx`: title, year, category, description, cover and pdf.
- Put each project's cover image in `public/covers/` using the file names listed in `public/covers/README.txt`.
- Put each project's PDF in `public/papers/` (Dhatu uses `public/dhatu-brand-design.pdf`).
- After adding or replacing a cover or PDF, run `npm run optimize` and commit the result. It creates the small images the site loads (`npm run optimize 10-aranya` redoes just one file). Without it the site still works, but that project loads the full-size file.
- The profile photo goes in `public/profile.jpg`.
- Update the education dates if needed.
- Add your actual CV and a resume link when ready.

Project cards open a case-study modal with editable placeholder copy. Filters work by project category. Layout adapts for mobile, tablet and desktop.