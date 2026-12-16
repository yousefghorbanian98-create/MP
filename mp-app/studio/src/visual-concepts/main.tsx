import React from "react";
import ReactDOM from "react-dom/client";
import VisualConcepts from "./VisualConcepts";
import "./visual-concepts.css";

ReactDOM.createRoot(document.getElementById("concept-root")!).render(
  <React.StrictMode>
    <VisualConcepts />
  </React.StrictMode>
);