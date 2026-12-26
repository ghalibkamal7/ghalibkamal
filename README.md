# Ghalib Kamal Portfolio

A premium dark/light personal developer portfolio built with React, Vite, and TypeScript.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The configured Vite base path is `/`, because this is the username/root Pages
repository. The production site is served at <https://ghalibkamal7.github.io/>.

## GitHub Pages deployment

1. Push changes to the `main` branch.
2. Open **Settings > Pages** in the GitHub repository.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Use **Actions** to run or confirm the `Deploy portfolio` workflow.

The workflow in `.github/workflows/deploy.yml` builds and deploys the root-site
assets in `dist` to GitHub Pages. Routes and static assets use root paths (for
example, `/resume.html` and `/favicon.svg`).
