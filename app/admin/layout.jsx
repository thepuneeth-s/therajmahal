"use client";

import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-marble-100">
      <AdminSidebar />
      <main className="flex-1 ml-0 lg:ml-64 transition-all">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
