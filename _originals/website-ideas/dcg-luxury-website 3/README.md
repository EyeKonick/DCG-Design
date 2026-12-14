# DCG Design Studio — Luxury Website

A responsive, static website redesign based on the existing DCG Design Studio website and brand identity.

## Files
- `index.html` — page content and structure
- `styles.css` — responsive visual design
- `script.js` — mobile navigation, portfolio filters, and enquiry email handoff

## Preview locally
Open `index.html` in a browser. For a local development server, run:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy to Vercel
1. Create a new GitHub repository and upload these three files to its root.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the framework preset as **Other**.
4. Leave the build command and output directory empty/default; the site is static.
5. Deploy.

You can also use Vercel CLI from this folder:
```bash
npm i -g vercel
vercel
```

## Important implementation notes
- The portfolio images currently load from the existing `https://dcg-design-studio.vercel.app/images/dcg/` site so the redesign reuses existing project photography rather than inventing new project imagery.
- The contact form prepares an email in the visitor's email application addressed to `idrdanes11@gmail.com`. It does not store submissions. For database-backed enquiries, connect a form service or backend before launch.
- Replace/add project detail URLs as individual case-study pages become available.
- Confirm all contact details, credentials, portfolio permissions, and project descriptions before public deployment.
- The design uses Google Fonts (Playfair Display and DM Sans); fallback fonts are included.
