
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import BottomNavigation from "../components/BottomNavigation.jsx";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen min-h-[100dvh] overflow-x-clip bg-tradex-background text-tradex-text">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen min-h-[100dvh] w-full lg:pl-72">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main
          className="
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

        <footer
          className="
            hidden
            border-t
            border-tradex-border/50
            px-6
            py-5
            text-center
            text-xs
            text-tradex-muted
            lg:block
          "
        >
          © {new Date().getFullYear()} SPL TradeX Pro.
          All rights reserved.
        </footer>
      </div>

      <BottomNavigation />
    </div>
  );
}
