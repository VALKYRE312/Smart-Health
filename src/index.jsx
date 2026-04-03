import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx"; // ✅ Import the router container
import "./style.css";
import "remixicon/fonts/remixicon.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />  {/* ✅ Mount the App component that has all routes */}
  </React.StrictMode>
);
