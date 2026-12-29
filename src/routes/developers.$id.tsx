import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { ProfileView } from "@/components/collabo/profile";
import { EmptyState } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { developers, pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/developers/$id")({
  head: ({ params }) =>
    pageHead(
      developers.find((d) => d.id === params.id)?.name ?? "Developer Profile",
      "Meet a developer, discover their skills and projects, and connect to build together.",
    ),
  component: DeveloperProfile,
});
function DeveloperProfile() {
  const { id } = Route.useParams();
  const { user } = useCollabo();
  const person = id === user?.id ? user : developers.find((d) => d.id === id);
  return (
    <div className="container page-content">
      <div className="breadcrumb">
        <Link to="/developers">Developers</Link>
        <ChevronRight size={13} />
        {person?.name ?? "Profile"}
      </div>
      {person ? (
        <ProfileView person={person} own={user?.id === id} />
      ) : (
        <EmptyState
          title="Developer not found"
          description="This profile may no longer be available."
          action={
            <Link to="/developers" className="btn btn-primary">
              Meet developers
            </Link>
          }
        />
      )}
    </div>
  );
}
