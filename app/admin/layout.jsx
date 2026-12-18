"use client";

import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-marble-100">
      <AdminSidebar />
      <main className="min-w-0 pt-16 lg:ml-64 lg:pt-0">
        <div className="mx-auto w-full max-w-[1800px] min-w-0 p-4 sm:p-6 2xl:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
