# Developer portfolio
React + Vite, Tailwind CSS, Framer Motion and Lucide React. Apple-inspired visual design, responsive bento skills, career timeline, expandable case studies and persistent light/dark mode.

## Local development
Install Node.js 22, then run `npm install` and `npm run dev`. Use `npm run build` and `npm run preview` to check the production build.

## Personalize before publishing
Edit `src/data/portfolio.js`. Confirm Innovation Love employment end date (the saved CV says Present). Add verified GitHub/LinkedIn URLs. Put your photo in `public/images/` and set `profile.photo`. Put a public-safe PDF in `public/` and set `profile.resume`. These links are hidden until configured. Phone number omitted intentionally. Review public email and professional case studies for confidentiality. The hospital project is explicitly planned. Diagrams are conceptual, not actual screenshots. No metrics were invented.

## GitHub Pages
Create a GitHub repository, commit all files including `.github`, and push to `main`. In Settings > Pages > Build and deployment, select GitHub Actions. Run the Deploy portfolio workflow if needed. The deployment URL appears in the workflow environment. Relative Vite base supports project and user Pages sites. Commit the generated package-lock.json after local installation for reproducibility; optionally change the workflow to npm ci.

## Source organization

- `src/App.jsx`: page composition only.
- `src/sections/`: one component per portfolio section.
- `src/components/`: shared navigation, cards, section wrapper and footer.
- `src/hooks/useTheme.js`: persistent theme state.
- `src/utils/asset.js`: deployment-safe public asset URLs.
- `src/data/portfolio.js`: editable CV and case-study content.
- `src/styles/`: CSS organized by responsibility, imported in cascade order.

Run `npm run format` to apply Prettier or `npm run format:check` to check formatting. EditorConfig and Prettier settings are included.
