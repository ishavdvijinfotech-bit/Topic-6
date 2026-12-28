
import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import { useSelector } from "react-redux";
import { useAuth } from "./auth/AuthContext";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import ErrorPage from "./pages/ErrorPage";

import ProductLayout from "./pages/ProductLayout";
import ProductDetails from "./pages/ProductDetails";
import ProductReviews from "./pages/ProductReviews";

import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy loaded pages
const AccountPage = lazy(() => import("./pages/AccountPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));

// Loading component
function Loading() {
  return (
    <div className="container text-center mt-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <h5 className="mt-3">Loading Page...</h5>
    </div>
  );
}

function Navigation() {
  const cart = useSelector((state) => state.cart.items);
  const { user, logout } = useAuth();

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Router Shop
        </NavLink>

        <div className="navbar-nav ms-auto flex-row gap-3 align-items-center">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>

          <NavLink to="/products" className="nav-link">
            Products
          </NavLink>

          <NavLink to="/cart" className="nav-link">
            Cart ({cartCount})
          </NavLink>

          {user ? (
            <>
              <NavLink to="/account" className="nav-link">
                Account
              </NavLink>

              <button
                className="btn btn-danger btn-sm"
                onClick={logout}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/products" element={<ProductsPage />} />

        <Route path="/products/:id" element={<ProductLayout />}>
          <Route index element={<ProductDetails />} />
          <Route path="reviews" element={<ProductReviews />} />
        </Route>

        <Route path="/cart" element={<CartPage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <AccountPage />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Suspense fallback={<Loading />}>
                <CheckoutPage />
              </Suspense>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
