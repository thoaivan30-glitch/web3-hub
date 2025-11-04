import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import ContactClientPage from "@/modules/client/contact/contact"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <ContactClientPage />
    </ClientLayout>
  );
}
