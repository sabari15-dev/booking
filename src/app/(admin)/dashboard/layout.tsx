import AdminNavbar from "@/app/components/admin/AdminNavbar";
import Footer from "@/app/components/admin/Footer";
import { NotificationProvider } from "../dashboard/book/components/notifications/NotificationContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NotificationProvider>
      <div className="flex min-h-screen flex-col bg-[#F9FAFB]">
        <AdminNavbar />

        <main className="w-full flex-1 px-6 pb-10 lg:px-10 xl:px-16">
          {children}
        </main>

        <Footer />
      </div>
    </NotificationProvider>
  );
}
