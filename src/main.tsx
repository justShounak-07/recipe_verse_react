import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; //importing tailwind css
import App from "./App.jsx";
import { FavProvider } from "./FavContext.tsx";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <React.StrictMode>
    <FavProvider>
      <App />
    </FavProvider>
  </React.StrictMode>,
);
