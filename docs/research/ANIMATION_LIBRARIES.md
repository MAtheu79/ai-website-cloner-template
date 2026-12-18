# Animation libraries — quick reference

Remotion agent skills are installed in `.claude/skills/remotion-*`
(vendored from https://github.com/remotion-dev/skills, commit 5aa7ec5, v4.0.550).
Ask Claude Code e.g. "make a 15s promo video with Remotion" and the
`remotion-best-practices` router skill takes over. Remotion is free for
individuals and organizations of up to 3 people (see `remotion-license`).

| # | Repo | Use it for |
|---|---|---|
| 1 | [remotion-dev/skills](https://github.com/remotion-dev/skills) | Agent skills for programmatic videos in React (installed) |
| 2 | [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas) | Explainer videos in TypeScript with a live editor |
| 3 | [motiondivision/motion](https://github.com/motiondivision/motion) | UI animation in React / vanilla JS (formerly Framer Motion) |
| 4 | [franciscop/ola](https://github.com/franciscop/ola) | Tiny smooth number interpolation |
| 5 | [juliangarnier/anime](https://github.com/juliangarnier/anime) | Anime.js, lightweight JS animation engine |
| 6 | [ManimCommunity/manim](https://github.com/ManimCommunity/manim) | Math animations in Python (3Blue1Brown style) |
| 7 | [jeremyckahn/shifty](https://github.com/jeremyckahn/shifty) | Low-level tweening engine |
| 8 | [jonobr1/two.js](https://github.com/jonobr1/two.js) | 2D drawing on SVG / Canvas / WebGL |
| 9 | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | Play After Effects animations (JSON) on the web |
| 10 | [CreateJS/TweenJS](https://github.com/CreateJS/TweenJS) | Classic tweening library |
| 11 | [lume/lume](https://github.com/lume/lume) | 3D with HTML elements, built on Three.js |
| 12 | [mattdesl/gifenc](https://github.com/mattdesl/gifenc) | Fast GIF encoder in JS |
| 13 | [konvajs/konva](https://github.com/konvajs/konva) | Interactive 2D canvas graphics (React bindings) |

**Rule of thumb:** videos → Remotion (or Motion Canvas); math explainers → Manim;
web/app UI → Motion or Anime.js; designer-made animations → Lottie.
