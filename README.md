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

The configured Vite base path is `/ghalibkamal/`.

## GitHub Pages deployment

1. Push the repository to GitHub on the `main` branch.
2. Open **Settings > Pages** in the GitHub repository.
3. Under **Build and deployment**, select **GitHub Actions**.
4. Use **Actions** to run or confirm the `Deploy portfolio` workflow.

The workflow in `.github/workflows/deploy.yml` builds and deploys `dist` to GitHub Pages.
