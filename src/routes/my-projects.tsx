import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { DemoGate, PageHeading, ProjectCard, EmptyState } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/my-projects")({
  validateSearch: (s: Record<string, unknown>): { tab?: string } =>
    typeof s["tab"] === "string" ? { tab: s["tab"] } : {},
  head: () => pageHead("My Projects", "All the ideas you’re bringing to life, together."),
  component: MyProjects,
});
function MyProjects() {
  const { user, projects, requests } = useCollabo();
  const { tab } = Route.useSearch();
  const owned = projects.filter((p) => p.owner === user?.id);
  const joined = projects.filter((p) =>
    requests.some((r) => r.projectId === p.id && !r.incoming && r.status === "Accepted"),
  );
  const list = tab === "joined" ? joined : owned;
  return (
    <DemoGate>
      <PageHeading
        title="Your ideas. Your teams."
        description="Keep track of everything you’re building together."
        action={
          <Link to="/create" className="btn btn-primary">
            <Plus size={16} />
            New Project
          </Link>
        }
      />
      <div className="tabs-row">
        <Link
          to="/my-projects"
          search={{ tab: "created" }}
          className={tab !== "joined" ? "active" : ""}
        >
          Created ({owned.length})
        </Link>
        <Link
          to="/my-projects"
          search={{ tab: "joined" }}
          className={tab === "joined" ? "active" : ""}
        >
          Joined ({joined.length})
        </Link>
      </div>
      {list.length ? (
        <div className="project-grid">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={
            tab === "joined"
              ? "Your next team is waiting."
              : "Every great project starts with an idea."
          }
          description={
            tab === "joined"
              ? "Browse open projects and send a collaboration request. Accepted requests appear here."
              : "Share your vision and invite the community to help you make it real."
          }
          action={
            <Link to={tab === "joined" ? "/explore" : "/create"} className="btn btn-primary">
              {tab === "joined" ? "Explore Projects" : "Start a Project"}
            </Link>
          }
        />
      )}
    </DemoGate>
  );
}
