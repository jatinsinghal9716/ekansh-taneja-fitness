# Ekansh Taneja Fitness: website redesign

React, Tailwind CSS and Framer Motion.

    npm install
    npm run dev      # work on it
    npm test         # check the calorie maths
    npm run build    # make the final files in dist/

The live site is the contents of `dist/`, on the `gh-pages` branch.

Moving to its own domain: change `base` in `vite.config.ts` to `/`, and remove the `noindex` line and fix the `og:image` address in `index.html`.
