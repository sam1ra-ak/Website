# Samira Akram - Portfolio Website 🚀

This repository contains the portfolio website of **Samira Akram**, a Computer Science lecturer at John Jay College (CUNY) with an MS in Digital Forensics & Cybersecurity.

- LinkedIn: https://www.linkedin.com/in/samiirah03
- GitHub: https://github.com/sam1ra-ak
- Email: samira.akram@yahoo.com


All content (hero text, bio, experience, volunteering, courses, projects, education, skills, awards, links) lives in `src/data.ts`. Edit that one file to update the site.
The 3D avatar is built in `src/three/Character.tsx` and placed in the hero by `src/components/Character/index.tsx`; the scroll animations are in `src/components/utils/GsapScroll.ts`; change her hijab, outfit and skin colours in the `LOOK` block at the top. If a visitor's device can't show 3D, the rest of the site still loads.

**Tech stack** - React, TypeScript, Vite, Three.js (React Three Fiber), GSAP + ScrollTrigger, Lenis smooth scroll, Rapier physics
