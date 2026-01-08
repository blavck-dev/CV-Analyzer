import React from "react";
import ReactDOM from "react-dom/client"; // ✅ Make sure this is here
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import dotenv from "dotenv";

dotenv.config();

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

reportWebVitals();
