import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import AboutClientPage from "@/modules/client/about/about"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <AboutClientPage />
    </ClientLayout>
  );
}
