
import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Main application pages
import DashboardPage from "./pages/DashboardPage.jsx";
import MarketsPage from "./pages/MarketsPage.jsx";
import AdvancedChartPage from "./pages/AdvancedChartPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";

// Wallet pages
import WalletPage from "./pages/WalletPage.jsx";
import AddMoneyPage from "./pages/AddMoneyPage.jsx";
import WithdrawalPage from "./pages/WithdrawalPage.jsx";

// Account and trading pages
import OrdersPage from "./pages/OrdersPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import WatchlistPage from "./pages/WatchlistPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import PriceAlertsPage from "./pages/PriceAlertsPage.jsx";

// Authentication pages
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

// Error page
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* =====================================
            PUBLIC AUTHENTICATION ROUTES
        ====================================== */}

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        {/* =====================================
            PROTECTED APPLICATION ROUTES
        ====================================== */}

        <Route element={<ProtectedRoute />}>
          {/* Full-screen Advanced Trading Chart */}

          <Route
            path="/advanced-chart/:symbol"
            element={<AdvancedChartPage />}
          />

          {/* Main Dashboard Layout */}

          <Route
            path="/"
            element={<DashboardLayout />}
          >
            {/* Dashboard Home */}

            <Route
              index
              element={<DashboardPage />}
            />

            {/* Markets */}

            <Route
              path="markets"
              element={<MarketsPage />}
            />

            {/* Portfolio */}

            <Route
              path="portfolio"
              element={<PortfolioPage />}
            />

            {/* Wallet */}

            <Route
              path="wallet"
              element={<WalletPage />}
            />

            <Route
              path="wallet/add-money"
              element={<AddMoneyPage />}
            />

            <Route
              path="wallet/withdraw"
              element={<WithdrawalPage />}
            />

            {/* Orders */}

            <Route
              path="orders"
              element={<OrdersPage />}
            />

            {/* Account */}

            <Route
              path="settings"
              element={<SettingsPage />}
            />

            <Route
              path="profile"
              element={<ProfilePage />}
            />

            {/* Watchlist */}

            <Route
              path="watchlist"
              element={<WatchlistPage />}
            />

            {/* Notifications */}

            <Route
              path="notifications"
              element={<NotificationsPage />}
            />

            {/* Price Alerts */}

            <Route
              path="price-alerts"
              element={<PriceAlertsPage />}
            />
          </Route>
        </Route>

        {/* =====================================
            INVALID ROUTES
        ====================================== */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}
