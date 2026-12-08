import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("Missing app root.");
createRoot(root).render(createElement(StrictMode, null, createElement(App)));
