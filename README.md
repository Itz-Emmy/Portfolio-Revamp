# Emmanuel Agbonyeme — portfolio

A statically generated Astro portfolio using TypeScript and Tailwind CSS.

## Development

Use Node.js 22.23.4 or newer and npm 9.6.5 or newer. The `.nvmrc` file selects Node.js 22.23.4 for version managers and compatible deployment platforms; run `nvm use` if you use nvm. If your hosting or agent-runner environment manages Node independently, set its Node version to at least 22.23.4 as well.

```sh
npm install
npm run dev
npm run check
npm run build
```

Deploy the generated `dist` directory to any static host. Set `SITE_URL` to the production origin when building to enable canonical URLs and absolute Open Graph images. For a subpath deployment, also set `BASE_PATH` (for example, `/Portfolio-Revamp/`). These settings are build-time environment variables.

For Netlify, `netlify.toml` configures the build command, publish directory, and Node version. Connect the site to this repository and deploy its main branch; if Node is set separately in Netlify's environment settings, ensure it is at least 22.23.4.

## Updating projects

Add or edit a Markdown file in `src/content/projects/`. The schema in `src/content.config.ts` validates the title, description, image path, image alt text, live URL and display order. Optional `sourceUrl`, `stack`, `problem`, and `outcome` fields appear when provided; the Markdown body appears on the project's detail page. Paths to images refer to files in `public/`.

The original site sources remain at the repository root for reference. The résumé and all original images and icons are preserved under `public/assets/` and `public/img/`. Contact links open the visitor's email or phone app and do not require a hosting-specific form service.
