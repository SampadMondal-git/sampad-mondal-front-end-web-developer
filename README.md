**Portfolio — Sampad Mondal**

- **Description**: A personal portfolio web site built with React + Vite and styled using Tailwind CSS. It showcases About, Skills, Portfolio, Contact sections and includes a downloadable resume (`src/assets/Sampad Mondal Resume.pdf`).

**Key Features**
- **Responsive Layout**: Mobile-first responsive design using Tailwind utilities.
- **Component-driven**: Sections split into small, focused React components under `src/components`.
- **Accessibility & UX**: Keyboard accessible links, smooth scrolling, and copy-to-clipboard for contact details.
- **Lightweight Tooling**: Powered by Vite for fast dev experience and quick builds.

**Tech Stack**
- **Framework**: `react` (React 19)
- **Bundler / Dev Server**: `vite`
- **Styling**: `tailwindcss` + `@tailwindcss/vite`
- **Language**: `TypeScript` (project configured to compile via `tsc` in the build step)

**Scripts** (from `package.json`)
- **`npm run dev`**: Start Vite development server.
- **`npm run build`**: Run TypeScript build (`tsc -b`) and `vite build` to produce a production bundle.
- **`npm run preview`**: Preview the production build locally (`vite preview`).
- **`npm run lint`**: Run ESLint across the project.

**Quick Start**
Prerequisites: Node.js (recommend v18+), npm (or yarn/pnpm)

1. Install dependencies

```
npm install
```

2. Run development server

```
npm run dev
```

3. Build for production

```
npm run build
```

4. Preview production build

```
npm run preview
```

**Project Structure (important files)**
- **`index.html`**: App entry HTML (mounts `#root` and loads `src/main.tsx`).
- **`src/main.tsx`**: React entry — renders `<App />` and imports `index.css`.
- **`src/App.tsx`**: App composition — includes the main page sections: `hero`, `about`, `skills`, `portfolio`, `contact`, `footer`.
- **`src/components/`**: Component directory
	- **`hero.tsx`**: Header, navigation (desktop + mobile) and hero intro with resume download.
	- **`about.tsx`**: About section with profile image and short bio.
	- **`skills.tsx`**: Skill icons and categorized lists (Using, Learning, Up Next).
	- **`portfolio.tsx`**: Project cards showcasing sample projects and links.
	- **`contact.tsx`**: Contact cards with copy-to-clipboard email/phone and social links.
	- **`footer.tsx`**: Small footer with copyright and author.
- **`src/assets/`**: Images, icons, and `Sampad Mondal Resume.pdf` used across components.
- **`src/index.css`**: Global styles, Google font import, scrollbar styling, and Tailwind import.
- **`vite.config.ts`**: Vite configuration (includes `@vitejs/plugin-react` and `@tailwindcss/vite`).
- **`tsconfig.*.json`**: TypeScript configuration files.

**Styling & Tailwind**
- Styling is implemented primarily with Tailwind utility classes imported via `@tailwindcss/vite` plugin and `@import "tailwindcss"` in `src/index.css` / `src/App.css`.
- There's a small `src/styles/first-page.css` file present (currently empty) for any page-specific styles.

**Assets**
- Profile image: `src/assets/profile.png` (used in `hero.tsx`).
- About image: `src/assets/about.png` (used in `about.tsx`).
- Project thumbnails: `project-one.png`, `project-two.png`, `project-three.png`, `project-four.png`.
- Iconography: several SVGs under `src/assets` used by `skills.tsx`.

**Accessibility & UX notes**
- Contact uses the Clipboard API with a fallback for older browsers — copy icon shows a brief check state on success.
- Mobile navigation toggles with ARIA attributes for `aria-expanded` and accessible labels for buttons.

**Deployment**
- This project builds to static assets with `npm run build` and is suitable for hosting on Vercel, Netlify, GitHub Pages, or any static hosting provider.
- Recommended: Deploy the Vite build (`dist/`) — platforms like Vercel can take the repo directly and will run `npm run build` automatically.

**Development tips & troubleshooting**
- If Tailwind classes don't appear, ensure PostCSS/Tailwind setup is correct and `@import "tailwindcss"` is present in `src/index.css`.
- If TypeScript errors block the build, inspect `tsconfig.app.json` / `tsconfig.node.json` for path or include issues.
- Use `npm run lint` to surface common problems and styling issues.

**Contributing**
- Open an issue or submit a PR. Keep changes scoped to feature/fix and include a short description of what you changed.

**License**
- Add a license file if you want to grant usage rights (e.g., `MIT`). Currently none is included.

**Author / Contact**
- **Name**: Sampad Mondal
- **Email**: `sampadm310@outlook.com` (clickable mailto link exists in `contact.tsx`)
- **GitHub**: `https://github.com/SampadMondal-git`

---

If you'd like, I can:
- add a live-demo badge and screenshots,
- add a CONTRIBUTING.md and ISSUE_TEMPLATE,
- or wire up CI (GitHub Actions) for linting and TypeScript checks before PRs. Tell me which to do next.

