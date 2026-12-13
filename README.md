# Mayur Joshi portfolio

Next.js (App Router) + TypeScript. Plain CSS, Markdown content.

    npm install
    npm run dev      # http://localhost:3000

- Home page content: edit the arrays at the top of `app/page.tsx`.
- Case studies: add `content/case-studies/<slug>.md`; it is served at `/case-studies/<slug>`.
- Replace the placeholder `content/case-studies/erfurt-mobil.md` with the exported case study. Blur personal details in any screenshots first.
- Contact form uses a `mailto:` action; swap in a form service (Formspree, Resend) later.
- Deploy: push to GitHub, import into Vercel.
