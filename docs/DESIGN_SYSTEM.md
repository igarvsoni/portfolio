# Design system

The opening sunset and moonlit contact section frame a warm paper reading surface. Keep the project examples prominent. Use an illustration for personal context when no approved photo is available.

- Edit both palettes in frontend/src/styles/tokens.css. Body text uses --body, headings use --ink, actions use --wine, and the scene uses --peach on a dark scrim. Test contrast in both themes over the actual sky and water.
- Cormorant Garamond (Lake) handles display type. Plus Jakarta Sans (Jakarta) handles reading and controls. Use native monospace for dates and technical labels. The variable Latin fonts come from local Fontsource packages.
- .wrap caps content at 1190px. Adjust --gutter, --space, --gap, --radius, --shadow, --bar and --fast together. 980px switches navigation. At 899px the lake moves below the introduction and the project and biography columns collapse. Smaller rules handle compact controls.
- Global focus, typography and navigation live in index.css. scene.css controls hero and contact. projects.css handles spreads, cases and previews. story.css handles the biography, skills, timeline, gallery and calendar.
- Use the native pointer. Provide a keyboard state for each hover action. Preserve level-two section headings and label controls independently of icon shape.
