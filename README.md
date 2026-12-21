# Rindy Rithysak · IT Support

A React portfolio built with Vite.

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and deploys
`dist/` to GitHub Pages whenever changes are pushed to `main`.

In the repository's **Settings → Pages**, set the build and deployment source
to **GitHub Actions**. The expected site URL is
https://rindyrithysak.github.io/portfolio/.
