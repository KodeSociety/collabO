import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, ChevronRight, Github, Send, Users } from "lucide-react";
import { toast } from "sonner";
import {
  Avatar,
  ProjectIcon,
  ProjectCard,
  Status,
  Tech,
  JoinButton,
  EmptyState,
} from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { getDeveloper, initialProjects, pageHead, developers } from "@/lib/collabo-data";
export const Route = createFileRoute("/projects/$id")({
  head: ({ params }) =>
    pageHead(
      initialProjects.find((p) => p.id === params.id)?.title ?? "Project",
      "Discover the project, meet its team, and find your place to contribute.",
    ),
  component: ProjectDetails,
});
function ProjectDetails() {
  const { id } = Route.useParams();
  const { projects, user } = useCollabo();
  const p = projects.find((p) => p.id === id);
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState<{ name: string; text: string }[]>([]);
  if (!p)
    return (
      <div className="container page-content">
        <EmptyState
          title="Project not found"
          description="This project may have moved, or your demo session has been reset."
          action={
            <Link to="/explore" className="btn btn-primary">
              Explore projects
            </Link>
          }
        />
      </div>
    );
  const owner = user?.id === p.owner ? user : getDeveloper(p.owner);
  return (
    <div className="container page-content">
      <div className="breadcrumb">
        <Link to="/explore">Explore Projects</Link>
        <ChevronRight size={13} />
        {p.title}
      </div>
      <div className="detail-heading">
        <div>
          <div className="flex items-center gap-4">
            <ProjectIcon project={p} />
            <Status value={p.status} />
          </div>
          <h1>{p.title}</h1>
          <p>{p.short}</p>
          <div className="tech-list">
            {p.tech.map((t) => (
              <Tech key={t}>{t}</Tech>
            ))}
          </div>
        </div>
        <JoinButton project={p} />
      </div>
      <div className="detail-layout">
        <div>
          <section className="panel">
            <h2>About the project</h2>
            <p>{p.description}</p>
            <h3 className="mt-6">What we’re working toward</h3>
            <ul className="goal-list">
              {p.goals.map((g) => (
                <li key={g}>
                  <Check size={16} />
                  {g}
                </li>
              ))}
            </ul>
            <div className="progress-label">
              <span>Project progress</span>
              <strong>{p.progress}%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: `${p.progress}%` }} />
            </div>
          </section>
          <section className="panel">
            <h2>Project updates & discussion</h2>
            <div className="discussion-item">
              <Avatar person={owner} size={34} />
              <div>
                <strong>
                  {owner.name}{" "}
                  <span className="text-muted-foreground font-normal">· Project update</span>
                </strong>
                <p>
                  {p.status === "Completed"
                    ? "We’ve shipped! Thank you to everyone who helped make this happen."
                    : "Welcome to the project! We’re excited to meet developers who want to learn, contribute, and build with us. Take a look at the open roles and say hello."}
                </p>
              </div>
            </div>
            {comments.map((c, i) => (
              <div className="discussion-item" key={i}>
                <Avatar person={user ?? owner} size={34} />
                <div>
                  <strong>
                    {c.name} <span className="text-muted-foreground font-normal">· Just now</span>
                  </strong>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
            <form
              className="mt-5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!user) {
                  toast.info("Sign in before joining the discussion.");
                  return;
                }
                setComments((prev) => [...prev, { name: user.name, text: message.trim() }]);
                setMessage("");
                toast.success("Your comment was posted.");
              }}
            >
              <label htmlFor="comment" className="field-label">
                Join the conversation
              </label>
              <textarea
                id="comment"
                className="form-input"
                rows={3}
                placeholder="Share an idea or ask a question…"
                required
                minLength={3}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <div className="flex justify-end mt-3">
                {user ? (
                  <button type="submit" className="btn btn-primary btn-small">
                    Post comment <Send size={13} />
                  </button>
                ) : (
                  <Link to="/signin" className="btn btn-primary btn-small">
                    Sign in to comment
                  </Link>
                )}
              </div>
            </form>
          </section>
        </div>
        <aside>
          <section className="panel">
            <h3>Meet the project owner</h3>
            <Link to="/developers/$id" params={{ id: owner.id }} className="owner-profile">
              <Avatar person={owner} size={42} />
              <div>
                <strong>{owner.name}</strong>
                <span>@{owner.username}</span>
              </div>
            </Link>
            <p>{owner.bio}</p>
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline mt-5 w-full"
            >
              <Github size={16} />
              GitHub repository <ArrowUpRight size={13} />
            </a>
            <p className="field-hint mt-3">
              Sample project · GitHub links open related public repositories.
            </p>
          </section>
          <section className="panel">
            <h3>Open roles</h3>
            {p.roles.length ? (
              p.roles.map((r) => (
                <div className="role" key={r}>
                  {r}
                  <span>Open</span>
                </div>
              ))
            ) : (
              <p>The team has completed this project.</p>
            )}
            <h3 className="mt-5">Required skills</h3>
            <div className="tech-list">
              {p.required.map((t) => (
                <Tech key={t}>{t}</Tech>
              ))}
            </div>
            <p className="mt-4">
              {p.needed} more collaborators wanted · {p.difficulty}
            </p>
          </section>
          <section className="panel">
            <h3>
              Building together <span className="text-muted-foreground">({p.collaborators})</span>
            </h3>
            <div className="avatar-stack">
              {[owner, ...developers.filter((d) => d.id !== owner.id)]
                .slice(0, Math.min(p.collaborators, 4))
                .map((d) => (
                  <Link key={d.id} to="/developers/$id" params={{ id: d.id }}>
                    <Avatar person={d} size={36} />
                  </Link>
                ))}
            </div>
            <p className="mt-3">A small team with a shared ambition.</p>
          </section>
        </aside>
      </div>
      <div className="section-heading mt-8">
        <div>
          <h2>Keep exploring.</h2>
          <p>More ideas waiting for someone like you.</p>
        </div>
      </div>
      <div className="project-grid">
        {projects
          .filter((x) => x.id !== id)
          .slice(0, 3)
          .map((x) => (
            <ProjectCard key={x.id} project={x} />
          ))}
      </div>
    </div>
  );
}
