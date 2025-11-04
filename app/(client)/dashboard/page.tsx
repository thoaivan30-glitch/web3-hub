import DashboardLayout from "@/modules/client/common/layouts/DashboardLayout"; // Đường dẫn đúng theo module
import DashboardClientPage from "@/modules/client/pages/DashboardClientPage"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <DashboardLayout>
      <DashboardClientPage />
    </DashboardLayout>
  );
}
