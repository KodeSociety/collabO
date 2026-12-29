import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, FolderKanban, GitBranch, Inbox, Plus, Users } from "lucide-react";
import { DemoGate, PageHeading, ProjectCard } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/dashboard")({
  head: () =>
    pageHead(
      "Your Dashboard",
      "Your projects, teammates, and next opportunities, all in one place.",
    ),
  component: Dashboard,
});
function Dashboard() {
  const { user, projects, requests, activity } = useCollabo();
  const owned = projects.filter((p) => p.owner === user?.id);
  const joined = requests.filter((r) => !r.incoming && r.status === "Accepted");
  const pending = requests.filter((r) => r.status === "Pending");
  const completion = user
    ? Math.round(
        ([
          !!user.name,
          !!user.bio,
          user.skills.length >= 3,
          user.interests.length > 0,
          !!user.portfolio,
        ].filter(Boolean).length /
          5) *
          100,
      )
    : 0;
  return (
    <DemoGate>
      <PageHeading
        eyebrow="LET’S MAKE SOMETHING GREAT"
        title={`Hey ${user?.name.split(" ")[0] ?? "builder"}, welcome home.`}
        description="A little progress, a new connection, a great idea. What will you build today?"
        action={
          <Link to="/create" className="btn btn-primary">
            <Plus size={16} />
            New Project
          </Link>
        }
      />
      <div className="stat-grid">
        {[
          { Icon: FolderKanban, value: owned.length, label: "Projects created" },
          { Icon: Users, value: joined.length, label: "Projects joined" },
          { Icon: Inbox, value: pending.length, label: "Pending requests" },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <s.Icon size={21} />
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="dashboard-banner">
        <div>
          <h3>Your story helps the right people find you.</h3>
          <p>Your profile is {completion}% complete. Add your skills and portfolio to stand out.</p>
          <div className="progress-track max-w-72">
            <span style={{ width: `${completion}%` }} />
          </div>
        </div>
        <Link to="/profile" className="btn btn-outline btn-small">
          Complete your profile <ArrowRight size={14} />
        </Link>
      </div>
      <div className="section-heading">
        <div>
          <h2>Made for your next chapter.</h2>
          <p>Projects that match your skills and curiosity.</p>
        </div>
        <Link to="/explore" className="text-link">
          Explore all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="project-grid">
        {projects
          .filter((p) => p.owner !== user?.id && p.status !== "Completed")
          .sort(
            (a, b) =>
              b.tech.filter((t) => user?.skills.includes(t)).length -
              a.tech.filter((t) => user?.skills.includes(t)).length,
          )
          .slice(0, 2)
          .map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
      </div>
      <section className="panel mt-7">
        <h2>Recent activity</h2>
        {activity.length ? (
          activity.slice(0, 5).map((a, i) => (
            <div className="activity-row" key={i}>
              <GitBranch size={16} />
              <span>{a}</span>
              <span className="ml-auto text-muted-foreground text-[10px]">This session</span>
            </div>
          ))
        ) : (
          <div className="activity-row">
            <Check size={17} />
            <div>
              <strong>Your workspace is ready.</strong>
              <p>
                Start a project or introduce yourself to a team. Your activity will appear here.
              </p>
            </div>
          </div>
        )}
      </section>
    </DemoGate>
  );
}
