import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Compass,
  GitBranch,
  Github,
  Layers,
  Leaf,
  Brain,
  Terminal,
  Workflow,
  Users,
  Star,
  Menu,
  X,
  LayoutDashboard,
  FolderKanban,
  Inbox,
  UserRound,
  Settings,
  Plus,
  LogOut,
  Search,
  Bookmark,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCollabo } from "./store";
import { getDeveloper, canRequest, type Project, type Developer } from "@/lib/collabo-data";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="CollabO home">
      <span className="brand-symbol">
        <Code2 size={23} />
      </span>
      <span>
        Collab<span className="text-primary">O</span>
        <span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
export function Avatar({ person, size = 36 }: { person: Developer; size?: number }) {
  return (
    <span
      className={`avatar tone-${person.color}`}
      style={{ width: size, height: size, fontSize: size / 3 }}
      aria-label={person.name}
    >
      {person.name
        .split(" ")
        .map((x) => x[0])
        .slice(0, 2)
        .join("")}
    </span>
  );
}
export const projectIcons: Record<string, typeof Workflow> = {
  workflow: Workflow,
  leaf: Leaf,
  brain: Brain,
  blocks: Layers,
  terminal: Terminal,
  compass: Compass,
};
export function ProjectIcon({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon] ?? Code2;
  return (
    <span className={`project-icon tone-${project.color}`}>
      <Icon size={25} />
    </span>
  );
}
export function Tech({ children }: { children: ReactNode }) {
  return <span className="tech-tag">{children}</span>;
}
export function Status({ value }: { value: string }) {
  return (
    <span
      className={`status ${value === "Looking for Contributors" ? "status-open" : value === "Completed" ? "status-complete" : "status-progress"}`}
    >
      <span />
      {value === "Looking for Contributors" ? "Open to contributors" : value}
    </span>
  );
}
export function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <Select value={value || "all"} onValueChange={(v) => onChange(v === "all" ? "" : v)}>
      <SelectTrigger aria-label={label} className="filter-select">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All {label.toLowerCase()}</SelectItem>
        {options.map((x) => (
          <SelectItem value={x} key={x}>
            {x}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function SiteHeader() {
  const { user, signOut, ready } = useCollabo();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <div className="nav-container">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/explore" className={path.startsWith("/explore") ? "active" : ""}>
            Explore Projects
          </Link>
          <Link to="/developers" className={path.startsWith("/developers") ? "active" : ""}>
            Developers
          </Link>
          <Link to="/" hash="how-it-works">
            How It Works
          </Link>
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-primary btn-small">
                My workspace <ArrowRight size={15} />
              </Link>
              <button className="icon-button" onClick={signOut} aria-label="Sign out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="signin-link">
                Sign In
              </Link>
              <Link to="/signup" className="btn btn-primary btn-small">
                Get Started <ArrowRight size={15} />
              </Link>
            </>
          )}
          <button
            className="mobile-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation" onClick={() => setOpen(false)}>
          <Link to="/explore">Explore Projects</Link>
          <Link to="/developers">Developers</Link>
          <Link to="/" hash="how-it-works">
            How It Works
          </Link>
          <Link to={user ? "/dashboard" : "/signin"}>{user ? "Dashboard" : "Sign In"}</Link>
          <Link to="/create">Start a Project</Link>
        </nav>
      )}
      {ready && (
        <span className="sr-only" data-testid="app-ready">
          CollabO ready
        </span>
      )}
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Find your people. Build something great.</p>
          <span className="footer-note">A little collaboration. A lot of possibility.</span>
        </div>
        <div>
          <h4>Discover</h4>
          <Link to="/explore">Explore Projects</Link>
          <Link to="/developers">Find Developers</Link>
          <Link to="/" hash="how-it-works">
            How It Works
          </Link>
        </div>
        <div>
          <h4>Community</h4>
          <Link to="/create">Start a Project</Link>
          <Link to="/signup">Join CollabO</Link>
          <a href="https://github.com/topics/open-source" target="_blank" rel="noreferrer">
            Open source on GitHub <ArrowUpRight size={12} />
          </a>
        </div>
        <div className="footer-message">
          <span className="status status-open">
            <span />
            Built for builders
          </span>
          <p>
            Good software starts with good people.
            <br />
            Let’s bring them together.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 CollabO. Built together, better.</span>
        <span>
          Made for developers, by developers <Code2 size={14} />
        </span>
      </div>
    </footer>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      {" "}
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="empty-icon">
        <Search size={26} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}
export function JoinButton({ project }: { project: Project }) {
  const { user, requests, requestProject, cancelRequest } = useCollabo();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const sent = requests.find(
    (r) => r.projectId === project.id && !r.incoming && r.status !== "Declined",
  );
  const own = project.owner === user?.id;
  const available = canRequest(project, user?.id ?? "", sent ? [project.id] : []);
  return (
    <>
      <button
        className={`btn btn-small ${sent ? "btn-soft" : "btn-outline"}`}
        disabled={own || (!available && !sent)}
        onClick={() => {
          if (!user) {
            navigate({ to: "/signin" });
            return;
          }
          setOpen(true);
        }}
      >
        {own ? (
          "Your project"
        ) : sent ? (
          <>
            <Check size={14} /> {sent.status === "Accepted" ? "Joined" : "Request sent"}
          </>
        ) : !available ? (
          "Team complete"
        ) : (
          <>
            Join Project <ArrowUpRight size={14} />
          </>
        )}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>
            {sent ? "Your collaboration request" : `Build ${project.title} together`}
          </DialogTitle>
          <DialogDescription>
            {sent
              ? `Your request is ${sent.status.toLowerCase()}.`
              : "Introduce yourself and tell the team what you would love to contribute."}
          </DialogDescription>
          {sent ? (
            <>
              <p className="dialog-copy">{sent.message}</p>
              {sent.status === "Pending" && (
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    cancelRequest(sent.id);
                    setOpen(false);
                  }}
                >
                  Withdraw request
                </button>
              )}
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (requestProject(project.id, message.trim())) setOpen(false);
              }}
            >
              <label className="field-label" htmlFor={`intro-${project.id}`}>
                Your introduction
              </label>
              <textarea
                id={`intro-${project.id}`}
                className="form-input"
                required
                minLength={15}
                maxLength={1000}
                rows={5}
                placeholder="A little about your experience and what excites you about this project…"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="field-hint">At least 15 characters. This is a frontend demo request.</p>
              <button className="btn btn-primary mt-5" type="submit">
                Send collaboration request <ArrowRight size={16} />
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { user } = useCollabo();
  const owner = user?.id === project.owner ? user : getDeveloper(project.owner);
  return (
    <article className={`project-card ${compact ? "compact" : ""}`}>
      <div className="card-top">
        <ProjectIcon project={project} />
        <span className="difficulty">{project.difficulty}</span>
      </div>
      <Link to="/projects/$id" params={{ id: project.id }} className="project-title">
        {project.title}
        <ArrowUpRight size={16} />
      </Link>
      <p className="project-description">{project.short}</p>
      <div className="tech-list">
        {project.tech.slice(0, 3).map((t) => (
          <Tech key={t}>{t}</Tech>
        ))}
      </div>
      <div className="card-owner">
        <Link to="/developers/$id" params={{ id: owner.id }}>
          <Avatar person={owner} size={25} />
          <span>{owner.username}</span>
        </Link>
        <span>
          <Users size={14} />
          {project.collaborators} builders
        </span>
      </div>
      <div className="card-bottom">
        <Status value={project.status} />
        <JoinButton project={project} />
      </div>
    </article>
  );
}
export function DeveloperCard({ person }: { person: Developer }) {
  const { following, user, toggleFollow } = useCollabo();
  const navigate = useNavigate();
  const connected = following.includes(person.id);
  return (
    <article className="developer-card">
      <div className="developer-top">
        <Avatar person={person} size={52} />
        <a
          href={person.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${person.name} on GitHub`}
          className="icon-button"
        >
          <Github size={19} />
        </a>
      </div>
      <Link to="/developers/$id" params={{ id: person.id }} className="developer-name">
        {person.name}
        <ArrowUpRight size={15} />
      </Link>
      <span className="username">@{person.username}</span>
      <p>{person.bio}</p>
      <div className="tech-list">
        {person.skills.map((s) => (
          <Tech key={s}>{s}</Tech>
        ))}
      </div>
      <div className="developer-bottom">
        <span className={`availability ${!person.available ? "unavailable" : ""}`}>
          <span />
          {person.available ? "Open to collaborate" : "Currently building"}
        </span>
        <button
          className={`btn btn-small ${connected ? "btn-soft" : "btn-outline"}`}
          onClick={() => (user ? toggleFollow(person.id) : navigate({ to: "/signin" }))}
        >
          {connected ? (
            <>
              <Check size={14} />
              Following
            </>
          ) : (
            <>
              Connect <Plus size={14} />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
const workspaceLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/explore", label: "Explore Projects", icon: Compass },
  { to: "/developers", label: "Developers", icon: Users },
  { to: "/my-projects", label: "My Projects", icon: FolderKanban },
  { to: "/requests", label: "Collaboration Requests", icon: Inbox },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;
export function Workspace({ children }: { children: ReactNode }) {
  const { user } = useCollabo();
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="workspace">
      <aside className="workspace-sidebar">
        <span className="eyebrow">YOUR WORKSPACE</span>
        <nav>
          {workspaceLinks.map((x) => (
            <Link key={x.to} to={x.to} className={path === x.to ? "active" : ""}>
              <x.icon size={18} />
              {x.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-callout">
          <GitBranch size={24} />
          <h4>Great things start together.</h4>
          <p>Your next collaborator is one project away.</p>
          <Link to="/create" className="btn btn-primary btn-small">
            <Plus size={15} />
            New Project
          </Link>
        </div>
        {user && (
          <div className="sidebar-user">
            <Avatar person={user} />
            <div>
              <strong>{user.name}</strong>
              <span>@{user.username}</span>
            </div>
          </div>
        )}
      </aside>
      <div className="workspace-content">{children}</div>
    </div>
  );
}
export function DemoGate({ children }: { children: ReactNode }) {
  const { user, signIn } = useCollabo();
  if (!user)
    return (
      <div className="container gate">
        <div className="eyebrow">YOUR NEXT CHAPTER</div>
        <h1>Your workspace awaits.</h1>
        <p>Sign in or explore a demo workspace to discover what you can build together.</p>
        <div className="button-row">
          <Link to="/signin" className="btn btn-primary">
            Sign In <ArrowRight size={17} />
          </Link>
          <button className="btn btn-outline" onClick={() => signIn()}>
            Explore demo workspace
          </button>
        </div>
        <p className="field-hint">Frontend demo · No account or password is stored.</p>
      </div>
    );
  return <Workspace>{children}</Workspace>;
}
