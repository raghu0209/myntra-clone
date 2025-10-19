import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { ProductsProvider } from "./contexts/ProductsContext";
import { CategoryProvider } from "./contexts/CategoryContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { UserProvider } from "./contexts/UserContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <UserProvider>
        <ProductsProvider>
          <CategoryProvider>
            <App />
          </CategoryProvider>
        </ProductsProvider>
      </UserProvider>
    </ThemeProvider>
  </React.StrictMode>
);

reportWebVitals();
