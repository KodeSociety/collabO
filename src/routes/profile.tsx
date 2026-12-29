import { createFileRoute } from "@tanstack/react-router";
import { ProfileView } from "@/components/collabo/profile";
import { DemoGate } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/profile")({
  head: () =>
    pageHead(
      "Your Profile",
      "Share your skills, tell your story, and find your next collaborators.",
    ),
  component: Profile,
});
function Profile() {
  const { user } = useCollabo();
  return <DemoGate>{user && <ProfileView person={user} own />}</DemoGate>;
}
