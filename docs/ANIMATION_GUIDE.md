# Motion

1. App.jsx owns the pause state and follows changes to prefers-reduced-motion. Hero and Contact share the same switch. The default reduced-motion view paints a static landscape and shows content immediately.
2. animations/motion.js runs the masked name, landscape, copy and CTA timeline. Adjust offsets in seconds. The last reveal ends at about 1.13 seconds. ScrollTrigger loads separately after 650 ms. The page is readable without its effects.
3. animations/scroll.js sets the entry threshold, skill stagger, timeline line, print parallax and calendar reveal. Keep cleanup inside the GSAP context. ResizeObserver refreshes positions when details expand.
4. components/Lake.jsx caches the city on an offscreen canvas. The live layer moves clouds, lights, stars, water, birds and the boat. A captured frame blends theme changes. Adjust the mobile horizon separately. The footer sets night explicitly and uses the lower-detail path. Intersection and page visibility stop frames. The cleanup removes input listeners and observers.
5. To disable GSAP site-wide remove the useMotion call and import in App.jsx. For a permanent still scene pass paused to both Lake instances and remove the two motion buttons. For music use profile.music in data/personal.js. Sound.jsx is independent of the animation clock.

Check keyboard navigation, resize, offscreen pause, repeated theme switches and the operating system motion setting after edits.
