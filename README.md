# Around The U.S.

Around The U.S. is a responsive photo gallery built with vanilla JavaScript. It lets users manage a profile and a collection of places through the TripleTen Around API.

**Live demo:** [mykeram.github.io/se_project_aroundtheus](https://mykeram.github.io/se_project_aroundtheus/)

## Features

- Load the current profile and place cards from the API
- Edit profile details and the profile avatar
- Add new place cards
- Like and unlike cards
- Delete cards with a confirmation dialog
- Open card images in a full-size preview
- Validate forms as users enter information
- Use the interface on desktop and mobile screens

## Built with

- HTML, CSS, and JavaScript (ES modules and classes)
- Webpack and Babel
- TripleTen Around API
- Normalize.css and Inter fonts

## Getting started

### Requirements

- Node.js and npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Webpack starts the development server at [http://localhost:8080](http://localhost:8080) and opens the app in a browser.

### Build for production

```bash
npm run build
```

The production bundle is written to `dist/`.

### Deploy to GitHub Pages

```bash
npm run deploy
```

This command builds the app and publishes the `dist/` directory using `gh-pages`. It requires GitHub Pages deployment access for the configured repository.

## Project structure

```text
src/
├── blocks/       # Page, profile, card, modal, and footer styles
├── components/   # Cards, popups, profile, API, and form validation classes
├── images/       # Image and icon assets
├── pages/        # Application entry point and stylesheet imports
├── utils/        # Shared constants and validation configuration
├── vendor/       # Normalize.css and font assets
├── index.html    # HTML template
```

Webpack configuration is in `webpack.config.cjs`; npm scripts and dependencies are in `package.json`.

## Design reference

[Around The U.S. Sprint 3 design in Figma](https://www.figma.com/file/ii4xxsJ0ghevUOcssTlHZv/Sprint-3%3A-Around-the-US?node-id=0%3A1)
