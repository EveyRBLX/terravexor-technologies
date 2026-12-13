# Terravexor Technologies

Modern public website for Terravexor Technologies. Control Center and Endpoint are marked as early access and the other three products as planned. The Endpoint page links to the latest signed Windows release in the public EveyRBLX/terravexor-endpoint-releases repo. Home page capabilities carry Preview or Planned labels that match the evaluation page. The site makes no claims about customers, company history or certifications, and the home page console is an illustration with sample data, labelled as such.

## Development

Run `npm run build` to generate the static website into `dist/`, then `npm test` to check links, product status, forms and employee access boundaries. Node 22 or later is required. There are no runtime dependencies.

`modern-build.mjs`, `public/modern.css` and `public/modern.js` contain the current website. Earlier retro source files are not part of the modern deployment.

## Branding

The build copies `public/images/tvx_logo.png` and `public/images/terravexor_t_icon.png` unchanged. Keep these original brand assets in place. The favicon is the original PNG; the logo is not redrawn or recolored.

## Hosting and forms

Netlify builds the main branch using `npm run build` and publishes only `dist/`. The contact and support forms retain the existing `terravexor-contact` and `terravexor-support` identities and fields. Netlify form detection must remain enabled. Notification recipients are configured in Netlify, not in public source code.

## Employee access

Employee access links to official Microsoft 365, My Apps and Intune Company Portal websites. It does not collect credentials, proxy authentication or expose internal legacy servers. Future authenticated Terravexor products require a separate security design.

## Scope

This modern site targets maintained browsers and responsive screen sizes. The former Internet Explorer 8/9 compatibility goal no longer applies. No analytics or advertising scripts are included.
