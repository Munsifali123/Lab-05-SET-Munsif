import React from "react";
import ReactDOM from "react-dom/client";

// 1. Create a React element (no JSX)
const paragraph = React.createElement(
  "p",
  null,
  "Task 6: This paragraph was created without JSX."
);

// 2. Select the root element
const container = document.getElementById("no-jsx-root");

// 3. Render the element
ReactDOM.createRoot(container).render(paragraph);
