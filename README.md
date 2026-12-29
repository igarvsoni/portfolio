# From Bhopal, With Code

I’m Garv Soni, a B.Tech student in Computer Science and Engineering with AI at IIIT Bhopal. I build Java backends and interactive tools for the web. My portfolio opens at sunset over Upper Lake and ends on the same shore at night.

[Published website](https://igarvsoni.github.io/portfolio/) · [Photography](https://drive.google.com/drive/folders/1bRK71oTd9dA878709d2gePIWPptWeNpo) · [GitHub](https://github.com/igarvsoni) · [Codolio](https://codolio.com/profile/Garvvv) · [LinkedIn](https://www.linkedin.com/in/igarvsoni/) · [Email](mailto:garvsoni.soni13071@gmail.com)

![Garv Soni and an illustrated sunset over Bhopal](frontend/public/images/upper-lake.jpg)

## Explore the work

| Project | In the portfolio | Live demo |
| --- | --- | --- |
| [InboxPilot](https://github.com/igarvsoni/InboxPilot) | Turn a sample meeting request into a draft and a simulated calendar event. | Local simulation |
| [NeuroSlice MRI](https://github.com/igarvsoni/NeuroSlice-MRI) | Slide between two contrasts, change the slice and toggle a synthetic mask. | [Compare masks](https://igarvsoni.github.io/NeuroSlice-MRI/viewer.html#compare) |
| [ASCII Camera](https://github.com/igarvsoni/ascii-camera) | See how character density changes a shaded sphere without camera access. | [Camera app](https://igarvsoni.github.io/ascii-camera/) |
| [Train Booking](https://github.com/igarvsoni/ticketBooking) | Choose a free seat, confirm the selection and reset the simulation. | Local simulation |

Tap the lake for ripples. The moon button switches themes. Motion controls pause the landscape and scroll effects. Music is opt-in and loads only after interaction. The project activity feed requests public GitHub data and falls back to saved dates. The contribution calendar is a separate dated snapshot.

## Run the existing checkout

Use Node.js 22.12+ and npm. Run these commands from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [the development site](http://localhost:5173/). For production parity, stop the dev server or use a second terminal in `frontend`.

```sh
npm run lint
GITHUB_PAGES=true npm run build
npx playwright install chromium
npm test
GITHUB_PAGES=true npm run preview
```

Visit [the Pages preview](http://localhost:4173/portfolio/). Playwright starts its own preview when port 4173 is free. If another preview is running, ensure it points to this build.

## Contact service

Pages provides email, clipboard, LinkedIn and GitHub actions. For the optional development form, run `cd backend && mvn spring-boot:run` from the repo root with Java 17 and Maven. The API accepts JSON at `http://localhost:8080/api/contact`. A 202 response confirms acceptance only. Without mail configuration the service logs the sender and subject.

Set backend environment variables `SPRING_MAIL_HOST`, `SPRING_MAIL_USERNAME` and `SPRING_MAIL_PASSWORD` privately for delivery. An external deployment needs `VITE_API_BASE_URL` at frontend build time and the frontend origin in the [backend settings](backend/src/main/resources/application.properties). Never put secrets in Vite variables.

## Maintenance and deployment

[Audit](docs/PORTFOLIO_AUDIT.md) · [Plan](docs/REDESIGN_PLAN.md) · [Design system](docs/DESIGN_SYSTEM.md) · [Animation guide](docs/ANIMATION_GUIDE.md) · [Content guide](docs/CONTENT_GUIDE.md) · [Performance](docs/PERFORMANCE_REPORT.md) · [Tests](docs/TEST_REPORT.md) · [Status](docs/IMPLEMENTATION_STATUS.md)

The [existing workflow](.github/workflows/deploy-pages.yml) uses Node 22, installs the lockfile, builds with `GITHUB_PAGES=true` and publishes `frontend/dist`. After owner approval, review the diff, commit the intended changes and push to main. Confirm both workflow jobs, then check the published site, social image, deep links and audio. Until then, use the local preview for unpushed changes.
