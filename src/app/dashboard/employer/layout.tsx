import EmployerSidebar from "@/app/components/dashboard/EmployerSidebar";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
  className="
    flex
    min-h-screen
    bg-white
    text-black
    dark:bg-[#030712]
    text-white
  "
>

      <EmployerSidebar />

      <div className="flex-1 overflow-auto">
        {children}
      </div>

    </main>
  );
}