import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/collabo/auth";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/signin")({
  head: () =>
    pageHead(
      "Sign In",
      "Welcome back. Sign in to your CollabO demo workspace and start building together.",
    ),
  component: SignIn,
});
function SignIn() {
  return <AuthForm />;
}
