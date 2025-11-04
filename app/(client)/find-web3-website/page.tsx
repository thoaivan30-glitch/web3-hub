import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import FindWeb3WebsiteClientPage from "@/modules/client/find-web3-website/find-web3-website"; // Đường dẫn đúng theo module

export default function HomeClient() {
  return (
    <ClientLayout>
      <FindWeb3WebsiteClientPage />
    </ClientLayout>
  );
}
