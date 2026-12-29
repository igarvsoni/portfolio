# Garv Soni · Portfolio

I’m a Computer Science and AI student at IIIT Bhopal. I build Java backends and browser tools. My portfolio opens on an illustrated version of Bhopal’s Upper Lake, drawn in real time with the Canvas 2D API.

**[Visit the live portfolio](https://igarvsoni.github.io/portfolio/)** · [Projects](https://igarvsoni.github.io/portfolio/#projects) · [GitHub activity](https://igarvsoni.github.io/portfolio/#activity) · [LinkedIn](https://www.linkedin.com/in/igarvsoni/) · [Email](mailto:garvsoni.soni13071@gmail.com)

[![Sunset over Upper Lake with the Bhopal skyline, a sailboat and its reflection](docs/upper-lake.jpg)](https://igarvsoni.github.io/portfolio/)

## Explore the lake

- Move your pointer to shift the skyline, or tap the water to send ripples across the lake.
- Switch to dark mode for moonlight and stars. The site remembers your theme.
- Choose **Play music** to hear *Father Stretch My Hands Pt. 1*. Audio starts only on request and loops until paused.
- Choose **Pause motion** to freeze the scene. The animation respects reduced-motion preferences and stops rendering when the lake is out of view.

## Featured projects

| Project | What to explore | Built with |
| --- | --- | --- |
| [NeuroSlice MRI](https://github.com/igarvsoni/NeuroSlice-MRI) | [Compare tumour masks](https://igarvsoni.github.io/NeuroSlice-MRI/viewer.html#compare) on a synthetic brain scan. | Python, Flask, NumPy, PyTorch, MONAI |
| [InboxPilot](https://github.com/igarvsoni/InboxPilot) | Draft Gmail replies and turn meeting details into calendar events. | Java, Spring Boot, React, OAuth 2.0 |
| [ASCII Camera](https://github.com/igarvsoni/ascii-camera) | [Turn webcam frames into text](https://igarvsoni.github.io/ascii-camera/) in the browser. | JavaScript, Canvas |
| [Train Booking](https://github.com/igarvsoni/ticketBooking) | Search trains and select seats from a terminal. | Java, Gradle |

## Run locally

Use Node.js 22 and npm. The React frontend runs independently of the Java service.

```sh
git clone https://github.com/igarvsoni/portfolio.git
cd portfolio/frontend
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). To preview a production build, run `npm run build` followed by `npm run preview` from `frontend/`.

### Optional contact API

The development form sends requests to `http://localhost:8080/api/contact`. With Java 17 and Maven installed, open a second terminal at the repository root and run these commands.

```sh
cd backend
mvn spring-boot:run
```

Email delivery requires `SPRING_MAIL_HOST`, `SPRING_MAIL_USERNAME` and `SPRING_MAIL_PASSWORD` in the backend environment. Without mail configuration, the service logs the sender and subject locally. The public GitHub Pages build uses direct contact links. To enable the form in another deployment, set `VITE_API_BASE_URL` at build time and allow the frontend origin in the [backend configuration](backend/src/main/resources/application.properties).

## How it works

- [Lake.jsx](frontend/src/components/Lake.jsx) draws the skyline once per viewpoint and reuses thin strips of that image to animate the reflection.
- [Sound.jsx](frontend/src/components/Sound.jsx) controls playback. The audio file is separate from the initial page load.
- [Project data](frontend/src/data/projects.js) defines the featured repositories. The [activity feed](frontend/src/data/experience.js) checks GitHub for their latest pushes and falls back to saved commit dates if the request fails.
- [GitHub Actions](.github/workflows/deploy-pages.yml) builds the frontend with `GITHUB_PAGES=true` on pushes to `main` and publishes `frontend/dist` under `/portfolio/`.
