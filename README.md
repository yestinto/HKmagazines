# HK Magazine Maker

HK Magazine Maker is a beginner-friendly web app prototype for designing a Hong Kong-style magazine cover. It uses Vite, React, plain JavaScript, and simple CSS.

The app has:

- A homepage
- A magazine editor page
- A live magazine cover preview
- Editable cover text fields
- Three starter layout presets
- Mock buttons for future AI features

There is no backend, database, authentication, payment system, or real AI API in this version.

## Install

Make sure you have Node.js installed. Then run:

```bash
npm install
```

## Run the app

Start the local development server:

```bash
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173/`. Open that URL in your browser.

## Build for production

To create a production build, run:

```bash
npm run build
```

## Files beginners should edit first

Start with these files:

1. `src/main.jsx`  
   Edit the React components, sample magazine presets, placeholder button text, and form fields.

2. `src/styles.css`  
   Edit colors, spacing, font sizes, and the magazine cover layout.

3. `README.md`  
   Update the project explanation as the app grows.

## Ideas for later

When you are ready to expand the app, you could add:

- Saved magazine drafts
- More layout presets
- Image upload for the cover person
- Export to PNG or PDF
- A real AI integration using a safe backend
