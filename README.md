# Clinton's Cloud Portfolio

A personal portfolio built with React and Vite, and a practical learning project for graduate DevOps, cloud, platform, and SRE roles. The goal is to develop hands-on skills in building and operating web applications through an understandable implementation that I can explain in interviews.

## From starter template to portfolio

The Vite starter page has been replaced with a responsive single-page website containing an introduction, experience, projects, certifications, and contact sections.

- Experience includes HTX and NUS, with the PSA internship clearly marked as incoming and its anticipated work distinguished from completed experience.
- Projects cover RepnSets, Chest X-ray Abnormalities Detection, and this portfolio.
- Certification and contact sections include CompTIA Security+, email, GitHub, and LinkedIn.
- Experience, project, and certification entries live in arrays in `src/App.jsx`, rendered with `.map()` to keep repeated content consistent.
- Plain CSS provides a green and rust accent palette, responsive card layouts, and mobile navigation wrapping.
- Semantic HTML, labelled sections and navigation, visible keyboard focus, and reduced-motion support are included. Anchor links preserve normal document scrolling.

The project retains the React + Vite setup without added UI or animation libraries. It is a static frontend with no backend or database. ESLint, GitHub Actions CI, Docker packaging, and troubleshooting notes support the engineering learning goals.

## Local development

Install Node.js 22 and npm, using a recent Node.js 22 release compatible with the locked dependencies. CI and the Docker build also use Node.js 22.

From the project root:

```bash
npm ci
npm run dev
```

`npm ci` installs the dependency versions recorded in `package-lock.json`. Open the local URL printed by Vite; the development server updates the page when source files change.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint, including React Hooks and React Refresh rules. |
| `npm run build` | Generate the optimized production website in `dist/`. |
| `npm run preview` | Serve an existing production build locally for inspection. Run the build first. |

Edit source files rather than generated files in `dist/`. Vite transforms JSX and bundles JavaScript and CSS into browser-ready assets. Local dependencies and build output are excluded from Git.

## Run with Docker

Install Docker and ensure its engine is running. Run these commands from the project root.

Build the image:

```bash
docker build -t portfolio-website .
```

The Dockerfile uses two stages:

1. `node:22-alpine` installs dependencies with `npm ci` and runs `npm run build`. Copying dependency manifests before application source allows Docker to reuse the dependency installation layer when only source files change.
2. `nginx:alpine` serves the generated `dist/` files from `/usr/share/nginx/html`. The final runtime image contains Nginx and the built website.

The `.dockerignore` excludes local dependencies, build output, environment files (except `.env.example`), Git metadata, and documentation from the build context. A separate local build is unnecessary because Docker builds the application itself.

Start the container:

```bash
docker run --rm -p 8080:80 portfolio-website
```

Open <http://localhost:8080>. The mapping forwards your machine's port `8080` to Nginx's port `80` inside the container. `EXPOSE 80` documents the container port; `-p` publishes it. If port `8080` is occupied, use `-p 3000:80` and visit `http://localhost:3000`.

Nginx runs in the foreground. Press `Ctrl+C` to stop it. The `--rm` option removes the stopped container while retaining the image. Rebuild the image and start a new container after changing the source.

## Continuous integration

[The GitHub Actions workflow](.github/workflows/ci.yml) runs on pull requests targeting `main` and pushes to `main`, with read-only repository permissions. Two independent jobs run in parallel on separate Ubuntu runners.

The `ci` job uses Node.js 22 and npm download caching, then runs:

```bash
npm ci
npm run lint
npm run build
```

The `docker-smoke-test` job checks out the source and builds `portfolio-website:ci` using the Dockerfile. This builds the website inside Docker rather than reusing the other job's build output. It then:

1. Starts a background container with runner port `8080` mapped to Nginx port `80`, bound to `127.0.0.1`.
2. Uses `curl` to request `http://127.0.0.1:8080/`, allowing up to ten attempts with request timeouts and two-second pauses between attempts.
3. Fails if no request succeeds, prints container logs on failure, and always attempts to stop and remove the container.

The Docker job has a ten-minute timeout. This smoke test checks container startup and HTTP serving; it does not verify browser rendering, interactions, or accessibility. Images are not published and nothing is deployed. Check the GitHub Actions results to confirm whether a particular run passed.

## Project structure

| File or directory | Role |
| --- | --- |
| `src/App.jsx` | Portfolio content arrays and semantic page structure |
| `src/App.css` | Page layout, card styles, and responsive rules |
| `src/index.css` | Global styling and visible keyboard focus |
| `src/main.jsx` | React entry point with StrictMode |
| `src/assets/` | Remaining starter assets |
| `public/` | Static assets copied into the build |
| `index.html` | HTML entry point, page title, and favicon |
| `vite.config.js` | Vite configuration using the React plugin |
| `eslint.config.js` | JavaScript and React lint configuration |
| `package.json` / `package-lock.json` | Scripts, dependencies, and locked versions |
| `Dockerfile` / `.dockerignore` | Image build stages and build-context exclusions |
| `.github/workflows/ci.yml` | Automated lint, build, and Docker HTTP smoke checks |
| `docs/troubleshooting.md` | Investigations and lessons learned |
| `AGENTS.md` | Project purpose and contributor instructions |

## Learning notes and remaining work

[The troubleshooting log](docs/troubleshooting.md) documents a WSL-to-GitHub connectivity problem while a VPN was active, including diagnostic checks, configuration changes, the outcome, and limits of the conclusions.

- The owner manually confirmed the Docker build and browser access worked, and previously checked browser zoom at 200%.
- Beyond lint, build, and the Docker HTTP smoke test, there are no automated application tests, browser automation, or formal accessibility audit. Responsive layout, keyboard navigation, and reduced-motion behaviour still need ongoing manual review.
- The Cloud Portfolio description in `src/App.jsx` still lists CI and containerisation as planned; this README reflects the workflow and Docker files now present.
- Some starter assets remain, including the Vite favicon, and the HTML title is still `portfolio-website`.
- Cloud deployment, infrastructure as code, monitoring, and recovery exercises remain planned. No cloud infrastructure or deployment configuration is included yet.

## Working on this project

Follow [AGENTS.md](AGENTS.md). Keep implementations simple and explainable, preserve unrelated work, and use verified portfolio content. Distinguish planned features and incoming experience from completed work. Run relevant checks after code changes and report manual testing needs. Discuss new dependencies or major architectural changes, and obtain explicit approval for external actions such as deployment.
