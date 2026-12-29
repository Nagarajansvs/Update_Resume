# Nagarajan V — Portfolio (React + Vite + Bootstrap 5)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for hosting
```bash
npm run build      # output in /dist — upload to Netlify, Vercel, GitHub Pages or any host
npm run preview    # test the production build
```

## Edit content
Everything (name, skills, experience, projects, services) is in **`src/data.js`**.
- Add GitHub: set `github` in `profile`.
- Add a project: drop a screenshot into `public/projects/` (e.g. `29.webp`) and add an entry to `projects`.
- Replace resume: overwrite `public/resume/Nagarajan_Resume.pdf`.
- Change colours: edit the variables at the top of `src/styles/global.css` (`--accent` etc.).

## Contact form
The form posts to `api/contact.js`, a Vercel serverless function that sends the
message to your inbox with Nodemailer over SMTP.

1. Turn on 2-Step Verification for the Gmail account, then create an App Password
   at https://myaccount.google.com/apppasswords
2. In Vercel, open Project > Settings > Environment Variables and add `SMTP_USER`
   (Gmail address) and `SMTP_PASS` (App Password). See `.env.example` for the rest.
3. Redeploy.

`npm run dev` does not run the `api` folder. To test the form locally, copy
`.env.example` to `.env`, fill it in and run `npx vercel dev`.
