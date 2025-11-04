import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import ListClientPage from "@/modules/client/list/list"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <ListClientPage />
    </ClientLayout>
  );
}
