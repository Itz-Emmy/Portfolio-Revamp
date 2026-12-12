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

Project previews and the portrait are served from `public/img/`. Visitors contact the portfolio owner through the form; the owner's email address and phone number are not rendered on the site.

## Contact form deployment

The contact form uses Netlify Forms with Netlify-provided reCAPTCHA 2 and a hidden honeypot. Submissions use a native HTML POST; Netlify validates the CAPTCHA server-side before accepting a message and redirecting to `/contact/thanks/`.

1. In the Netlify site's **Forms** settings, enable form detection and deploy the updated site. Confirm the `contact` form is detected.
2. In **Forms → Submission notifications**, add an **Email notification** for the `contact` form addressed to `nereus4luv@gmail.com`. Confirm the recipient using Netlify's confirmation email if prompted; if external recipients are unavailable for your team, the address must belong to an active team member. Email delivery is configured in the dashboard, not in source code.
3. On the deployed site, complete the CAPTCHA and submit a test message. Verify the submission in Netlify, the confirmation page, and the email notification. Also verify a submission without a valid CAPTCHA is rejected.

The CAPTCHA widget and submission handling are injected by Netlify at deploy time and cannot be tested end-to-end using `astro preview`. No CAPTCHA keys are required for Netlify's provided widget. If deploying to another static host, replace the form delivery/CAPTCHA integration first. Visitors are asked to refresh or try again later if the CAPTCHA cannot load.
