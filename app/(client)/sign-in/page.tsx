import ClientLayout from "@/modules/client/common/layouts/ClientLayout"; // Đường dẫn đúng theo module
import SigninClientPage from "@/modules/client/pages/SignInClientPage"; // Đường dẫn đúng theo module

export default function SignInClientPage() {  
  return (
    <ClientLayout>
      <SigninClientPage />
    </ClientLayout>
  );
}
