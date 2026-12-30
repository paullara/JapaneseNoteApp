import { Suspense } from "react";
import AuthRedirect from "@/app/auth/redirect/auth-redirect";
import AuthLoading from "@/components/auth/auth-loading";

export default function AuthRedirectPage() {
  return (
    <Suspense fallback={<AuthLoading />}>
      <AuthRedirect />
    </Suspense>
  );
}
