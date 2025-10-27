import React from "react";
import { createRoot } from "react-dom/client";

// A component
const App = () => {
    return <h1>This is a React Script!!!</h1>;
};

// This is the container element that we want to render our app inside of.
const container = document.getElementById("root");
const root = createRoot(container);

root.render(<App />);
