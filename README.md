# Taazamati — Organic Grocery Storefront

Static e-commerce storefront built with Vite, React 18, React Router v6, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Deploy to Netlify

### Option 1: Drag-and-drop
1. Run `npm run build`.
2. Open [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist/` folder into the drop zone.

### Option 2: Git repository deploy
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Netlify automatically reads `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **SPA redirect**: `/* -> /index.html (200)`
4. Click **Deploy site**.
