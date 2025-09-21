import React, { useState } from "react";

import ManageReferral from "./components/ManageReferral";
import Approvals from "./components/Approvals";
import RecentActions from "./components/RecentActions";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white shadow p-4 flex justify-between items-center border-b">
        <h1 className="font-semibold text-lg flex items-center gap-2">
          <span>🛡️</span> Admin Portal
        </h1>
        <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">
          + Add New Posting
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 grid grid-cols-2 gap-6">
        <ManageReferral />
        <div className="space-y-6">
          <Approvals />
          <RecentActions />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-3 text-sm">
        © 2025 ReferralHub. All rights reserved.
      </footer>
    </div>
  );
}
