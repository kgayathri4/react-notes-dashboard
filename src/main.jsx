import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";
import { NotesProvider } from "./context/NotesContext";
ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NotesProvider>
      <App/>
    </NotesProvider>
  </React.StrictMode>
);