
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import BottomNavigation from "../components/BottomNavigation.jsx";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  return (
    <div className="tradex-app-shell relative isolate min-h-screen min-h-[100dvh] overflow-x-clip bg-tradex-background text-tradex-text">

      {/* Background Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-tradex-electric/[0.14] blur-[145px]" />

        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-tradex-green/[0.085] blur-[145px]" />
      </div>

      {/* Accessibility: Skip to Main Content */}
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-xl bg-tradex-blue px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main Application Shell */}
      <div className="relative min-h-screen min-h-[100dvh] w-full lg:pl-72">

        {/* Top Navigation */}
        <Topbar
          onMenuClick={openSidebar}
        />

        {/* Page Content */}
        <main
          id="main-content"
          tabIndex={-1}
          className="
            relative
            mx-auto
            w-full
            max-w-[1800px]
            min-w-0
            px-3
            pb-28
            pt-4
            sm:px-5
            sm:pt-5
            md:px-6
            md:pb-32
            lg:px-8
            lg:pb-8
            xl:px-10
          "
        >
          <div className="w-full min-w-0">
            <Outlet />
          </div>
        </main>

        {/* Desktop Footer */}
        <footer
          className="
            relative
            hidden
            border-t
            border-tradex-border/50
            bg-tradex-background/50
            px-6
            py-5
            text-center
            text-xs
            text-tradex-muted
            lg:block
          "
        >
          <p>
            © {new Date().getFullYear()} SPL TradeX Pro.
            All rights reserved.
          </p>
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNavigation />

    </div>
  );
}
