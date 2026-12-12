
import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout.jsx";

import DashboardPage from "./pages/DashboardPage.jsx";
import MarketsPage from "./pages/MarketsPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import WalletPage from "./pages/WalletPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import WatchlistPage from "./pages/WatchlistPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />

          <Route
            path="markets"
            element={<MarketsPage />}
          />

          <Route
            path="portfolio"
            element={<PortfolioPage />}
          />

          <Route
            path="wallet"
            element={<WalletPage />}
          />

          <Route
            path="orders"
            element={<OrdersPage />}
          />

          <Route
            path="settings"
            element={<SettingsPage />}
          />

          <Route
            path="profile"
            element={<ProfilePage />}
          />

          <Route
            path="watchlist"
            element={<WatchlistPage />}
          />

          <Route
            path="notifications"
            element={<NotificationsPage />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
