# Around The U.S.

A responsive photo gallery for sharing and exploring places around the United States. Users can update a profile, add place cards, like photos, and preview images. Profile and card updates are saved through the TripleTen Around API.

[🔗 Open the live demo](https://mykeram.github.io/se_project_aroundtheus/)

## 🖼️ Screenshots

<p align="center">
  <img src="screenshots/gallery.jpg" width="32%" alt="Gallery page with a profile and place cards" />
  <img src="screenshots/add-place-modal.jpg" width="32%" alt="New place form open over the gallery" />
  <img src="screenshots/image-preview.jpg" width="32%" alt="Place photo expanded in the image preview" />
</p>

## ✨ Features

- 👤 Load profile data and place cards from the API
- 📝 Edit profile details and profile picture
- ➕ Add and delete place cards, with a confirmation step before deletion
- ❤️ Like and unlike cards, with the state saved to the API
- 🔍 Open photos in a larger preview
- ✅ Validate forms as users type
- 📱 Use the responsive layout on desktop and mobile screens

## 🧩 Implementation highlights

- **Modular JavaScript:** ES modules and reusable classes organize cards, popups, profile data, API calls, and form validation.
- **API integration:** A shared API class handles profile, card, and like requests. The interface updates from successful API responses.
- **Form validation:** A reusable validator uses the browser’s Constraint Validation API and displays field-level feedback.
- **Responsive styling:** CSS is organized into BEM-style blocks, with dedicated styles for the profile, cards, modals, and page layout.

## 🛠️ Tech stack

HTML · CSS · JavaScript · Webpack · Babel · TripleTen Around API

## 🚀 Run locally

**Requirements:** Node.js and npm.

```bash
npm install
npm run dev
```

Webpack opens the development server at [http://localhost:8080](http://localhost:8080).

Create a production build with:

```bash
npm run build
```

The generated files are written to `dist/`.

## 📦 Deploy

```bash
npm run deploy
```

The deploy script builds the app and publishes `dist/` to the configured GitHub Pages branch. It requires permission to push to the repository.

## 📁 Project structure

```text
src/
├── blocks/       # Page, profile, card, modal, and footer styles
├── components/   # API, cards, popups, profile, and validation classes
├── images/       # Image and icon assets
├── pages/        # Application entry point and stylesheet imports
├── utils/        # Shared validation configuration
├── vendor/       # Normalize.css and Inter fonts
└── index.html    # HTML template
screenshots/     # README screenshots
webpack.config.cjs
```

## 🎨 Design

[Original Sprint 3 design in Figma](https://www.figma.com/file/ii4xxsJ0ghevUOcssTlHZv/Sprint-3%3A-Around-the-US?node-id=0%3A1)
