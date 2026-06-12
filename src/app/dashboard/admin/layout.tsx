import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-[#030712]">
      <AdminSidebar />

      <section className="flex-1 overflow-y-auto">
        {children}
      </section>
    </main>
  );
}