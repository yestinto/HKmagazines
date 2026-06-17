# HK Magazine Maker

HK Magazine Maker is a beginner-friendly web app prototype for designing a Hong Kong-style magazine cover. It uses Vite, React, plain JavaScript, and simple CSS.

The app has:

- A homepage
- A magazine editor page
- A live magazine cover preview
- Editable cover text fields
- Three starter layout presets
- Mock buttons for future AI features

There is no backend, database, authentication, payment system, or real AI API in this version. It is a frontend-only app that runs in the browser.

## View the live site after deployment

This project is configured for GitHub Pages at the repository path `/HKmagazines/`.

After the GitHub Actions deployment finishes, open the live site at:

```text
https://YOUR-GITHUB-USERNAME.github.io/HKmagazines/
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username or organization name.

If the page is not visible yet:

1. Go to the repository on GitHub.
2. Open the **Actions** tab.
3. Click the latest **Deploy Vite React app to GitHub Pages** workflow run.
4. Wait until both the build and deploy jobs have green check marks.
5. Go to **Settings → Pages** and make sure GitHub Pages is enabled for **GitHub Actions**.

## What GitHub Pages is doing

GitHub Pages is hosting the finished static files for this app.

When you push to the `main` branch, GitHub Actions will:

1. Download the repository code.
2. Install the frontend dependencies.
3. Run `npm run build` to create production files in the `dist` folder.
4. Upload the `dist` folder to GitHub Pages.
5. Serve the app publicly from the `/HKmagazines/` path.

Because this is a static frontend-only app, GitHub Pages only serves HTML, CSS, and JavaScript files. It does not run a backend server, database, authentication system, or paid service.

## Run the app locally later, if you choose

You do not need to run the app locally just to view the deployed site. Use the live GitHub Pages URL above for that.

If you later want to edit or test the app on your own computer, install Node.js and run:

```bash
npm install
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173/`. Open that URL in your browser.

## Build for production locally

To create a production build on your own computer, run:

```bash
npm run build
```

The built files will be placed in the `dist` folder.

## Files beginners should edit first

Start with these files:

1. `src/main.jsx`  
   Edit the React components, sample magazine presets, placeholder button text, and form fields.

2. `src/styles.css`  
   Edit colors, spacing, font sizes, and the magazine cover layout.

3. `README.md`  
   Update the project explanation as the app grows.

## Ideas for later

When you are ready to expand the app, you could add more frontend-only features such as:

- More layout presets
- Image upload previews that stay in the browser
- Export to PNG or PDF
- Extra color themes

Avoid adding a backend, database, authentication, payment system, or real AI integration unless you intentionally decide to change the project scope later.
