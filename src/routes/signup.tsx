import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/collabo/auth";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/signup")({
  head: () =>
    pageHead(
      "Get Started",
      "Join the CollabO demo community. Your next great collaboration starts here.",
    ),
  component: SignUp,
});
function SignUp() {
  return <AuthForm signup />;
}
