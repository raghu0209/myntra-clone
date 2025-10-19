import React from "react";
import { ProductsProvider } from "./contexts/ProductsContext";
import { CategoryProvider } from "./contexts/CategoryContext";
import Homepage from "./components/pages/Homepage";
import Clothes from "./components/pages/Clothes";
import Gadgets from "./components/pages/Gadgets";
import Shoes from "./components/pages/Shoes";
import Miscellaneous from "./components/pages/Miscellaneous";
import ProductDetails from "./components/pages/ProductDetails";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ThemeToggle from "./components/common/ThemeToggle";
import MyntraLogin from "./components/pages/MyntraLogin";
import MyntraRegistration from "./components/pages/MyntraRegistration";
import Navbar from "./components/common/Navbar";
import Cart from "./components/pages/Cart";
import Orders from "./components/pages/Orders";
import Profile from "./components/pages/Profile";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { UserProvider } from "./contexts/UserContext";

// ✅ Create a wrapper to use `useLocation` outside of BrowserRouter
function AppContent() {
  const location = useLocation();

  // ✅ Hide navbar on login and register pages
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      <ThemeToggle />
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* 🔐 Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Homepage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clothes"
          element={
            <ProtectedRoute>
              <Clothes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gadgets"
          element={
            <ProtectedRoute>
              <Gadgets />
            </ProtectedRoute>
          }
        />
        <Route
          path="/shoes"
          element={
            <ProtectedRoute>
              <Shoes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/miscellaneous"
          element={
            <ProtectedRoute>
              <Miscellaneous />
            </ProtectedRoute>
          }
        />
        <Route
          path="/product/:title"
          element={
            <ProtectedRoute>
              <ProductDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* 🪪 Public Routes */}
        <Route path="/login" element={<MyntraLogin />} />
        <Route path="/register" element={<MyntraRegistration />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <ProductsProvider>
          <CategoryProvider>
            <AppContent />
          </CategoryProvider>
        </ProductsProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
