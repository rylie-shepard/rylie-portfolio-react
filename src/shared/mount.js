import React from "react";
import { createRoot } from "react-dom/client";

export function mount(Component, elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  createRoot(el).render(
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(Component, null)
    )
  );
}
