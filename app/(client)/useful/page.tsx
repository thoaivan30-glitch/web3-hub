import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import UsefulClientPage from "@/modules/client/pages/UsefulClientPage"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <UsefulClientPage />
    </ClientLayout>
  );
}
