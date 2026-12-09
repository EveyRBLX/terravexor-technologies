# Terravexor Technologies

A fictional enterprise technology company and educational corporate IT demonstration, styled after 2008–2010 enterprise websites. Copyright 2026.

## Development

`npm run build` generates the public HTML pages, search catalog and downloads. `public/assets.css` and `public/site.js` contain the shared presentation and ES3-compatible enhancements. There are no runtime dependencies.

`npm test` checks navigation targets, search data, downloadable assets, static form definitions and legacy JavaScript syntax. Actual Internet Explorer and Vista TLS compatibility must be tested in the user's VM; it is not guaranteed by a modern browser test.

## Official logo

Upload the unchanged official logo as **`public/images/tvx_logo.png`**. The build preserves that directory. The header shows the company name until the image loads. No logo redesign is included.

The favicon source is **`public/images/terravexor_t_icon.png`** (346 x 275). The original PNG is referenced without altering it. Older Internet Explorer versions may require a separate ICO favicon; actual IE8/IE9 behavior has not been tested.

## Hosting

Netlify builds the `main` branch using `npm run build` and publishes `public/`. `.netlify/` is excluded from version control. Enable Netlify form detection, then redeploy to register `terravexor-contact` and `terravexor-support`. Submissions go to this project's Forms dashboard; email notifications require a separately configured recipient.

## Public/private boundary

The Employee Portal is a public, read-only demonstration with no password fields, authentication, AD, server proxy or private network connection. Do not expose Vista, Server 2008 R2, domain controllers, RDP, SMB or other legacy services to the public internet. A future internal integration needs a separate design and maintained access boundary.

## Photography

`public/images/server-room-2008.jpg`: “HP server racks behind glass - IMG 3670.jpg” by Jemimus, July 5, 2008; Wikimedia Commons, CC BY 2.0. Credit and license links appear on the Legal & Credits page. Displayed with a CSS layout crop.

## Downloads

All Terravexor-branded hardware and service descriptions are fictional. No hardware drivers or firmware binaries are supplied. The downloadable CMD file only displays local network information; it changes no settings and uploads nothing. Documents and templates are real demonstration resources.
