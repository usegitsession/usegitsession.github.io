# gitsession

Project site for OpoloMeji, served at https://opolomeji.github.io/gitsession/.

```sh
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
The base path comes from the repo's Pages settings, so adding a custom domain
later (Settings → Pages → Custom domain) needs no code change.
