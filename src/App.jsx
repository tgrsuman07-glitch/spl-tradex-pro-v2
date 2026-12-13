
import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import DashboardPage from "./pages/DashboardPage.jsx";
import MarketsPage from "./pages/MarketsPage.jsx";
import AdvancedChartPage from "./pages/AdvancedChartPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import WalletPage from "./pages/WalletPage.jsx";
import AddMoneyPage from "./pages/AddMoneyPage.jsx";
import WithdrawalPage from "./pages/WithdrawalPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import WatchlistPage from "./pages/WatchlistPage.jsx";
import NotificationsPage from "./pages/NotificationsPage.jsx";
import PriceAlertsPage from "./pages/PriceAlertsPage.jsx";

import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Application */}
        <Route element={<ProtectedRoute />}>
          {/* Full-screen chart terminal */}
          <Route
            path="/advanced-chart/:symbol"
            element={<AdvancedChartPage />}
          />

          {/* Dashboard Layout */}
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="markets" element={<MarketsPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />

            {/* Wallet and dedicated wallet pages */}
            <Route path="wallet" element={<WalletPage />} />
            <Route path="wallet/add-money" element={<AddMoneyPage />} />
            <Route path="wallet/withdraw" element={<WithdrawalPage />} />

            <Route path="orders" element={<OrdersPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="watchlist" element={<WatchlistPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="price-alerts" element={<PriceAlertsPage />} />
          </Route>
        </Route>

        {/* Invalid Routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
