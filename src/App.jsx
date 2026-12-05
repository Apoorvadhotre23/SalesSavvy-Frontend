import SignupPage from "./Pages/SignupPage/SignupPage.jsx";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import LoginPage from "./Pages/LoginPage/LoginPage.jsx";
import Success from "./Pages/Sucess/Success.jsx";
import LoginFailed from "./Pages/LoginFailed/LoginFailed.jsx";
import Home from "./Pages/HomePage/Home.jsx";
import Profile from "./Pages/ProfilePage/Profile.jsx";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import ProductListing from "./Pages/ProductListing/ProductListing";
import Header from "./Components/Header/Header.jsx";
import Cart from "./Pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import OrderSuccess from "./pages/OrderSuccess/OrderSuccess";
import MyOrders from "./pages/MyOrders/MyOrders";
import UpdateProfile from "./Pages/ProfilePage/UpdateProfile.jsx";
import AdminDashboard from "./Pages/Dashboard/AdminDashboard/AdminDashboard.jsx";
import AdminProducts from "./Pages/Dashboard/AdminProducts/AdminProducts.jsx";


import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("http://localhost:8080/api/users/me", {
          method: "GET",
          credentials: "include",
        });

        setAuthorized(response.ok);
      } catch {
        setAuthorized(false);
      } finally {
        setChecking(false);
      }
    }

    checkSession();
  }, []);

  if (checking) {
    return <p>Checking your session...</p>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppContent() {
  const location = useLocation();

  const showHeader =
    location.pathname === "/home" ||
    location.pathname === "/profile" ||
    location.pathname === "/cart" ||
    location.pathname === "/my-orders" ||
    location.pathname.startsWith("/products/") ||
    location.pathname.startsWith("/category/");

  return (
    <>
      {showHeader && <Header />}

      <Routes>
        <Route path="/" element={<SignupPage />} />
        <Route path="/success" element={<Success />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login-failed" element={<LoginFailed />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/products/:productId" element={<ProductDetails />} />
        <Route path="/category/:categoryName" element={<ProductListing />} />

        <Route path="/order-success" element={<OrderSuccess />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/update-profile"
          element={
            <ProtectedRoute>
              <UpdateProfile />
            </ProtectedRoute>
          }
        />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-products" element={<AdminProducts />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
