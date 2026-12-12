import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "@fontsource-variable/inter";
import "./index.css";

import App from "./App.jsx";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build is pre-rendered to static HTML (scripts/prerender.mjs);
// React then attaches to it. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
