import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import BLogClientPage from "@/modules/client/blog/blog"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <BLogClientPage />
    </ClientLayout>
  );
}
