## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Demo rules

This is a **proposal demo**, not a launched site. Full rules: `D:\Claude HQ\create-demo-webpage\skills\create-demo-webpage\SKILL.md`.

- **Real facts are exact.** Business name, logo, tagline, phone, email, address, socials, services and prices come from PRODUCT.md exactly. Never change or invent them.
- **Contact links are never invented.** Only link contacts that exist in `src/data/site.json`. The fallback order is Messenger → phone → email (`primaryContact()` in `src/lib/site.ts`).
- **Everything else may be sample content**, including about text, descriptions, hours, reviews and stats, so the page feels complete. Log every sample item in the client's `HANDOFF-NOTES.md`.
- **No visible placeholders**, in text or in attributes: no `lorem`, `ipsum`, `placeholder`, `TBD`, `TODO`, `[Something]`, `example.com`, `href="#"` or empty `href`.
- **Logo:** use the file as provided. Never recolor, redraw, crop, stretch or add effects.
- **Photos:** use the client's own if they're usable, otherwise Unsplash stand-ins. Credit every photo in `src/assets/images/CREDITS.md`.
- **Multi-page since Revision 1 (client request), responsive.** Pages are built from `src/data/services.json`, `projects.json` and `articles.json`; the menu from `src/lib/nav.ts`. It must look right at 375px and 1440px with no sideways scrolling. The only form is the mock inquiry form on `/contact`; it has no server and must never say an inquiry was sent.
- **Never modify `_originals/`.**
- **Keep it out of search engines:** leave `"launch": false` in `src/data/site.json`. That keeps the `noindex` meta and makes `robots.txt` block crawling (`src/pages/robots.txt.ts`). Only the seo-launch skill sets it to `true`, after the client says yes.
