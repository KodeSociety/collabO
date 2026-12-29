import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Lightbulb } from "lucide-react";
import { DemoGate, PageHeading, FilterSelect } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { categories, pageHead, validateProject, type Project } from "@/lib/collabo-data";
export const Route = createFileRoute("/create")({
  head: () =>
    pageHead("Start a Project", "Give your idea a home and find developers to bring it to life."),
  component: Create,
});
function Create() {
  return (
    <DemoGate>
      <ProjectForm />
    </DemoGate>
  );
}
function ProjectForm() {
  const { user, addProject } = useCollabo();
  const navigate = useNavigate();
  const [category, setCategory] = useState("Web Development");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [status, setStatus] = useState("Looking for Contributors");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  return (
    <div className="form-layout">
      <PageHeading
        eyebrow="EVERY GREAT THING STARTS SOMEWHERE"
        title="Let’s bring your idea to life."
        description="Tell the community what you’re building and who you’d love to build with."
      />
      <div className="panel">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            const str = (k: string) => String(form.get(k) ?? "").trim();
            const data = {
              title: str("title"),
              short: str("short"),
              description: str("description"),
              tech: str("tech"),
              needed: Number(form.get("needed")),
              github: str("github"),
            };
            const issue = validateProject(data);
            if (issue) {
              setError(issue);
              return;
            }
            if (!user) return;
            setSaving(true);
            const project: Project = {
              id: crypto.randomUUID(),
              ...data,
              tech: data.tech
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
              required: str("required")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
              needed: status === "Completed" ? 0 : data.needed,
              category,
              difficulty,
              status,
              owner: user.id,
              collaborators: 1,
              icon: "workflow",
              color: "violet",
              progress: status === "Completed" ? 100 : 0,
              stars: 0,
              goals: [
                "Set our direction together",
                "Ship the first release",
                "Grow an open, welcoming community",
              ],
              roles: str("required")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            };
            addProject(project);
            await navigate({ to: "/projects/$id", params: { id: project.id } });
            setSaving(false);
          }}
        >
          {error && (
            <div role="alert" className="form-error">
              {error}
            </div>
          )}
          <div className="form-grid">
            <Field
              label="Project name"
              name="title"
              placeholder="Give your project a memorable name"
              minLength={3}
              maxLength={60}
            />
            <div className="form-field">
              <label className="field-label">Category</label>
              <FilterSelect
                label="Project category"
                value={category}
                options={categories}
                onChange={(v) => setCategory(v || "Web Development")}
              />
            </div>
            <Field
              label="Short description"
              name="short"
              placeholder="What are you building, in a sentence?"
              full
              minLength={20}
              maxLength={160}
            />
            <div className="form-field full-width">
              <label htmlFor="description" className="field-label">
                Full description
              </label>
              <textarea
                id="description"
                name="description"
                required
                minLength={40}
                maxLength={5000}
                rows={6}
                className="form-input"
                placeholder="Tell us about your vision, what makes it interesting, and what you hope to achieve…"
              />
              <p className="field-hint">A clear vision helps the right collaborators find you.</p>
            </div>
            <Field
              label="Technologies"
              name="tech"
              placeholder="React, TypeScript, Node.js"
              hint="Separate technologies with commas."
            />
            <Field
              label="Required skills / open roles"
              name="required"
              placeholder="Frontend development, UI design"
              hint="Separate skills with commas."
            />
            <div className="form-field">
              <label className="field-label">Difficulty level</label>
              <FilterSelect
                label="Project difficulty"
                value={difficulty}
                options={["Beginner", "Intermediate", "Advanced"]}
                onChange={(v) => setDifficulty(v || "Intermediate")}
              />
            </div>
            <div className="form-field">
              <label className="field-label">Project status</label>
              <FilterSelect
                label="Project status"
                value={status}
                options={["Looking for Contributors", "In Progress", "Completed"]}
                onChange={(v) => setStatus(v || "Looking for Contributors")}
              />
            </div>
            <Field
              label="GitHub repository URL"
              name="github"
              placeholder="https://github.com/you/project"
              required={false}
              type="url"
            />
            <div className="form-field">
              <label className="field-label" htmlFor="needed">
                Collaborators needed
              </label>
              <input
                id="needed"
                name="needed"
                className="form-input"
                type="number"
                min={1}
                max={50}
                defaultValue={3}
                required
              />
              <p className="field-hint">How many people would you like to join your team?</p>
            </div>
          </div>
          <div className="form-footer">
            <Link to="/explore" className="btn btn-outline">
              Cancel
            </Link>
            <button disabled={saving} type="submit" className="btn btn-primary">
              {saving ? "Creating project…" : "Create Project"}
              <ArrowRight size={16} />
            </button>
          </div>
          <p className="field-hint mt-4">
            Demo workspace: your project lives in this session and resets on refresh. One sample
            incoming request is added so you can explore team management.
          </p>
        </form>
      </div>
    </div>
  );
}
function Field({
  label,
  name,
  placeholder,
  hint,
  full = false,
  required = true,
  type = "text",
  minLength,
  maxLength,
}: {
  label: string;
  name: string;
  placeholder: string;
  hint?: string;
  full?: boolean;
  required?: boolean;
  type?: string;
  minLength?: number;
  maxLength?: number;
}) {
  return (
    <div className={`form-field ${full ? "full-width" : ""}`}>
      <label htmlFor={name} className="field-label">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        type={type}
        placeholder={placeholder}
        className="form-input"
        {...(minLength ? { minLength } : {})}
        {...(maxLength ? { maxLength } : {})}
      />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}
