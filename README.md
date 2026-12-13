# Samira Akram - Portfolio Website 🚀

This repository contains the portfolio website of **Samira Akram**, a Computer Science lecturer at John Jay College (CUNY) with an MS in Digital Forensics & Cybersecurity.

- LinkedIn: https://www.linkedin.com/in/samiirah03
- GitHub: https://github.com/sam1ra-ak
- Email: samira.akram@yahoo.com

## Run it 🛠️

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/ (deploy this to Vercel/Netlify)
npm run build:single   # one self-contained file: dist-single/index.html (double-click to open; resume included)
```

Don't open `index.html` in the project folder directly: it only works through `npm run dev` or a build.

All content (hero text, bio, experience, volunteering, courses, projects, education, skills, awards, links) lives in `src/data.ts`. Edit that one file to update the site.
The 3D avatar is built in `src/three/Character.tsx` and placed in the hero by `src/components/Character/index.tsx`; the scroll animations are in `src/components/utils/GsapScroll.ts`; change her hijab, outfit and skin colours in the `LOOK` block at the top. If a visitor's device can't show 3D, the rest of the site still loads.

**Tech stack** - React, TypeScript, Vite, Three.js (React Three Fiber), GSAP + ScrollTrigger, Lenis smooth scroll, Rapier physics

## Credits

Layout, styles and animations adapted from the open-source 3D developer portfolio template by Redoyanul Haque (MIT), the same template family as Rajesh Chityal's portfolio. The 3D avatar is original.

## License

This project is open source and available under the [MIT License](LICENSE).
