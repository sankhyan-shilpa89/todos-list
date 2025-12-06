import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("my-app")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
