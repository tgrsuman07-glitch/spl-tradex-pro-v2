
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import BottomNavigation from "../components/BottomNavigation.jsx";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-72">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] px-4 pb-32 pt-5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>

        <footer className="hidden px-6 pb-6 text-center text-xs text-slate-400 sm:block">
          © {new Date().getFullYear()} SPL TradeX Pro. All rights reserved.
        </footer>
      </div>

      <BottomNavigation />
    </div>
  );
}
