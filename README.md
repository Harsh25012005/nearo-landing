# Nearo landing page

Angular build of the Figma page "Landing page" (Nearo, savings app file).

## Run it

    npm start        opens on http://localhost:4200
    npm test         runs the tests
    npm run build    makes plain HTML, CSS and JS in dist/nearo-landing/browser

The build is static: any host can serve the `browser` folder.

## Where things are

- `src/styles/tokens.css`: every colour, radius and space from the design
- `src/app/home`: one file for each part of the page, in page order in `home.ts`
- `src/app/shared`: the phone, rulers, the dial's geometry, icons, the logo, numbers that count up
- `src/app/core/links.ts`: menu links and the prototype address
- `src/app/pages`: the full screen prototype (`/app`) and the "not found" page
