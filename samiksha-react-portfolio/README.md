# Samiksha Natarajan — Portfolio

A responsive React + Vite portfolio website with a downloadable resume. The education section reflects current undergraduate study at The University of Texas at Dallas on a pre-medical track, while retaining Forney High School as previous education.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build
Run `npm run build`. The production site is generated in `dist/`.

## Free public hosting (Vercel)
1. Create a free account at https://vercel.com/.
2. Create a GitHub repository and upload this project folder.
3. In Vercel, choose **Add New → Project** and import the repository.
4. Vercel should detect Vite automatically. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
5. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL.
6. Every future push to the connected GitHub repository can automatically redeploy the site.

## Alternative: Netlify
Import the GitHub repository at https://www.netlify.com/ and use `npm run build` as the build command and `dist` as the publish directory.

## Personal information
This public portfolio intentionally does not publish a residential street address or phone number. Review the contact email before deploying. You can edit all content in `src/main.jsx` and styles in `src/styles.css`.
