# Mano Sai Tej Yenugula: Portfolio

React + TypeScript + Tailwind CSS v4 (Vite). Needs Node 20.19 or newer.

    npm install
    npm run dev      # local preview
    npm run build    # output in dist/

## Customise: `src/data/profile.ts`

- `email`, `github`, `linkedin`, `leetcode`: your links. Empty ones show a "not added yet" message.
- `projects`: add `github` and `demo` URLs. For screenshots, put a file in `public/` and set `image`.
- `skills`: edit the lists.
- `resumeUrl` / `public/resume.pdf`: replace the PDF to update your resume.
- `formEndpoint`: empty opens the visitor's email app. Set a form service URL (e.g. Formspree) to send directly.

## Before publishing

- `public/resume.pdf` contains your phone number and photo. Use a version without them if you don't want them public.
- Check the GitHub URL.

## Deploy

Vercel or Netlify: import the repo, build command `npm run build`, output folder `dist`.
