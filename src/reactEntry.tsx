import React from "react";
import ReactDOM from "react-dom/client";
import "./front/index.css";
import { App } from "./front/App";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
