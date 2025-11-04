import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import FaqsClientPage from "@/modules/client/FAQs/faqs"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <FaqsClientPage />
    </ClientLayout>
  );
}
