import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, Github, Globe, Pencil, Plus, Users } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Avatar, ProjectCard, Tech, EmptyState } from "./shared";
import { useCollabo } from "./store";
import { type Developer } from "@/lib/collabo-data";
export function ProfileView({ person, own = false }: { person: Developer; own?: boolean }) {
  const { user, projects, following, toggleFollow, updateUser, requests } = useCollabo();
  const navigate = useNavigate();
  const [edit, setEdit] = useState(false);
  const [tab, setTab] = useState<"created" | "contributed">("created");
  const [error, setError] = useState("");
  const created = projects.filter((p) => p.owner === person.id);
  const contributed = own
    ? projects.filter((p) =>
        requests.some((r) => !r.incoming && r.projectId === p.id && r.status === "Accepted"),
      )
    : projects
        .filter((p) => p.owner !== person.id && p.tech.some((t) => person.skills.includes(t)))
        .slice(0, 2);
  const list = tab === "created" ? created : contributed;
  return (
    <>
      <div className="profile-header">
        <div className="profile-banner" />
        <div className="profile-info">
          <Avatar person={person} size={86} />
          <div className="profile-actions">
            {own ? (
              <button className="btn btn-outline" onClick={() => setEdit(true)}>
                <Pencil size={14} />
                Edit Profile
              </button>
            ) : (
              <button
                className={`btn ${following.includes(person.id) ? "btn-soft" : "btn-primary"}`}
                onClick={() => (user ? toggleFollow(person.id) : navigate({ to: "/signin" }))}
              >
                {following.includes(person.id) ? (
                  <>
                    <Check size={15} />
                    Following
                  </>
                ) : (
                  <>
                    <Plus size={15} />
                    Connect
                  </>
                )}
              </button>
            )}
          </div>
          <h1>{person.name}</h1>
          <span className="username">@{person.username}</span>
          <p>{person.bio}</p>
          <div className="tech-list">
            {person.skills.map((s) => (
              <Tech key={s}>{s}</Tech>
            ))}
          </div>
          <div className="profile-links">
            {person.github && (
              <a href={person.github} target="_blank" rel="noreferrer">
                <Github size={15} />
                GitHub <ArrowUpRight size={12} />
              </a>
            )}
            {person.portfolio && (
              <a href={person.portfolio} target="_blank" rel="noreferrer">
                <Globe size={15} />
                Portfolio <ArrowUpRight size={12} />
              </a>
            )}
            <span className={`availability ${!person.available ? "unavailable" : ""}`}>
              <span />
              {person.available ? "Open to collaborate" : "Currently building"}
            </span>
          </div>
        </div>
      </div>
      <section className="panel">
        <h2>What I’d love to build</h2>
        <p>
          Interested in collaborating on {person.interests.join(", ").toLowerCase()}. Always happy
          to connect with thoughtful developers who care about their craft.
        </p>
        <div className="tech-list mt-4">
          {person.interests.map((x) => (
            <Tech key={x}>{x}</Tech>
          ))}
        </div>
      </section>
      <div className="tabs-row" role="tablist" aria-label="Profile projects">
        <button
          role="tab"
          aria-selected={tab === "created"}
          className={tab === "created" ? "active" : ""}
          onClick={() => setTab("created")}
        >
          Projects created ({created.length})
        </button>
        <button
          role="tab"
          aria-selected={tab === "contributed"}
          className={tab === "contributed" ? "active" : ""}
          onClick={() => setTab("contributed")}
        >
          Projects contributed to ({contributed.length})
        </button>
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
            tab === "created"
              ? "A fresh start. A world of possibilities."
              : "Your next team is out there."
          }
          description={
            tab === "created"
              ? "Start a project and let the community help bring your idea to life."
              : "Accepted collaboration requests will show up here."
          }
          action={
            <Link to={tab === "created" ? "/create" : "/explore"} className="btn btn-primary">
              {tab === "created" ? "Start a Project" : "Explore Projects"}
            </Link>
          }
        />
      )}
      <Dialog open={edit} onOpenChange={setEdit}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogTitle>Make your profile yours.</DialogTitle>
          <DialogDescription>
            Help other developers get to know you and your skills.
          </DialogDescription>
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const str = (k: string) => String(data.get(k) ?? "").trim();
              for (const key of ["github", "portfolio"]) {
                const url = str(key);
                if (url && !/^https:\/\//.test(url)) {
                  setError("Links must start with https://");
                  return;
                }
              }
              if (!user) return;
              updateUser({
                ...user,
                name: str("name"),
                username: str("username"),
                bio: str("bio"),
                skills: str("skills")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
                interests: str("interests")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
                github: str("github"),
                portfolio: str("portfolio"),
                available: data.get("available") === "on",
              });
              setEdit(false);
            }}
          >
            <div className="form-grid">
              <ProfileField label="Full name" name="name" value={person.name} />
              <ProfileField label="Username" name="username" value={person.username} />
              <div className="form-field full-width">
                <label htmlFor="edit-bio" className="field-label">
                  Bio
                </label>
                <textarea
                  id="edit-bio"
                  name="bio"
                  required
                  minLength={10}
                  maxLength={500}
                  defaultValue={person.bio}
                  className="form-input"
                  rows={3}
                />
              </div>
              <ProfileField
                label="Skills (comma-separated)"
                name="skills"
                value={person.skills.join(", ")}
              />
              <ProfileField
                label="Interests (comma-separated)"
                name="interests"
                value={person.interests.join(", ")}
              />
              <ProfileField
                label="GitHub URL"
                name="github"
                value={person.github}
                type="url"
                required={false}
              />
              <ProfileField
                label="Portfolio URL"
                name="portfolio"
                value={person.portfolio}
                type="url"
                required={false}
              />
              <label className="flex items-center gap-2 text-xs full-width">
                <input name="available" type="checkbox" defaultChecked={person.available} />
                Open to new collaborations
              </label>
            </div>
            <button type="submit" className="btn btn-primary mt-6 w-full">
              Save Profile <Check size={16} />
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
function ProfileField({
  label,
  name,
  value,
  type = "text",
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="form-field">
      <label htmlFor={`edit-${name}`} className="field-label">
        {label}
      </label>
      <input
        id={`edit-${name}`}
        name={name}
        defaultValue={value}
        type={type}
        required={required}
        maxLength={200}
        className="form-input"
      />
    </div>
  );
}
