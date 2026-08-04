import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";

import { CartProvider } from "./context/CartContext";
import { AddressProvider } from "./context/AddressContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>

      <CartProvider>

        <AddressProvider>

          <App />

        </AddressProvider>

      </CartProvider>

    </BrowserRouter>
  </StrictMode>
);