
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const {
    isAuthenticated,
    isRegistrationComplete,
    loading,
    profile,
    profileError,
    signOut,
  } = useAuth();

  const location = useLocation();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#020817] px-5 text-white">
        <div className="text-center">
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-[#123B65] border-t-[#39FF14]" />

          <h1 className="text-lg font-extrabold tracking-wider">
            SPL <span className="text-[#00B8FF]">TRADEX</span> PRO
          </h1>

          <p className="mt-2 text-sm text-[#A8B8CC]">
            Securing your session...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (profileError || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#020817] px-5 text-white">
        <div className="w-full max-w-md rounded-2xl border border-[#1D3553] bg-[#09172A] p-6 text-center">
          <h1 className="text-xl font-bold">
            Account Verification
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#A8B8CC]">
            Your account profile could not be verified. Dashboard access is temporarily blocked for your security.
          </p>

          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 w-full rounded-xl bg-[#00B8FF] px-5 py-3 font-bold text-[#020817]"
          >
            Sign Out
          </button>
        </div>
      </main>
    );
  }

  if (
    profile.account_status === "suspended" ||
    profile.account_status === "closed"
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#020817] px-5 text-white">
        <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-[#09172A] p-6 text-center">
          <h1 className="text-xl font-bold text-red-400">
            Account Access Restricted
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#A8B8CC]">
            Your account is currently {profile.account_status}. Please contact official support for assistance.
          </p>

          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 w-full rounded-xl bg-[#00B8FF] px-5 py-3 font-bold text-[#020817]"
          >
            Sign Out
          </button>
        </div>
      </main>
    );
  }

  if (!isRegistrationComplete) {
    return (
      <Navigate
        to="/register"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
