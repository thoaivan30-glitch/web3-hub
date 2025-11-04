import Footer from "../components/Footer";
import { HeaderDashboard } from "../../dashboard/components/HeaderDashboard";

import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: LayoutProps) => {
  return (
    <div className="flex-col min-h-screen">
      {/* 🏠 Header */}
      <HeaderDashboard />

      {/* 📌 Nội dung chính */}
      <main className="flex-grow container">{children}</main>

      {/* 📌 Footer */}
      <Footer />
    </div>
  );
};

export default DashboardLayout;
