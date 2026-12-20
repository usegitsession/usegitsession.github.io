# Git Session

Website for Git Session, served at https://usegitsession.github.io/.

```sh
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

Brand guidelines and logo files: see [BRAND.md](BRAND.md). If the site moves to a
custom domain, update the absolute `og:url` and `og:image` URLs in `index.html`.
