import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Plus, ArrowRight } from "lucide-react";
import { PageHeading, ProjectCard, FilterSelect, EmptyState } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import {
  categories,
  technologies,
  filterProjects,
  pageHead,
  type ProjectFilters,
} from "@/lib/collabo-data";
export const Route = createFileRoute("/explore")({
  validateSearch: (s: Record<string, unknown>): ProjectFilters =>
    Object.fromEntries(
      ["q", "category", "tech", "difficulty", "status"]
        .filter((k) => typeof s[k] === "string" && s[k])
        .map((k) => [k, s[k]]),
    ),
  head: () =>
    pageHead(
      "Explore Projects",
      "Find a project that matches your skills, interests, and ambition. Discover your next collaboration.",
    ),
  component: Explore,
});
function Explore() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const { projects } = useCollabo();
  const list = filterProjects(projects, filters);
  const update = (key: keyof ProjectFilters, value: string) =>
    navigate({
      to: ".",
      search: (prev) => ({ ...prev, [key]: value || undefined }),
      replace: true,
    });
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="YOUR NEXT GREAT THING"
        title="Discover what you could build."
        description="Explore projects, bring your skills, and make something meaningful together."
        action={
          <Link to="/create" className="btn btn-primary">
            <Plus size={16} />
            Start a Project
          </Link>
        }
      />
      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            aria-label="Search projects"
            placeholder="Search projects, ideas, or technologies…"
            value={filters.q ?? ""}
            onChange={(e) => update("q", e.target.value)}
          />
        </div>
        <FilterSelect
          label="Categories"
          options={categories}
          value={filters.category ?? ""}
          onChange={(v) => update("category", v)}
        />
        <FilterSelect
          label="Technologies"
          options={technologies}
          value={filters.tech ?? ""}
          onChange={(v) => update("tech", v)}
        />
        <FilterSelect
          label="Difficulty"
          options={["Beginner", "Intermediate", "Advanced"]}
          value={filters.difficulty ?? ""}
          onChange={(v) => update("difficulty", v)}
        />
        <FilterSelect
          label="Status"
          options={["Looking for Contributors", "In Progress", "Completed"]}
          value={filters.status ?? ""}
          onChange={(v) => update("status", v)}
        />
      </div>
      <div className="results-bar">
        <span>
          <strong>{list.length}</strong> projects to explore
        </span>
        {Object.values(filters).some(Boolean) && (
          <button onClick={() => navigate({ to: ".", search: {} })}>Clear all filters</button>
        )}
      </div>
      {list.length ? (
        <div className="project-grid">
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No projects found"
          description="Try a different search or clear your filters. Your next great idea is still out there."
          action={
            <button className="btn btn-outline" onClick={() => navigate({ to: ".", search: {} })}>
              Clear filters
            </button>
          }
        />
      )}
      <div className="cta-box mt-10">
        <div>
          <h2>Don’t see your idea here?</h2>
          <p>Give it a home. Start a project and invite others to build with you.</p>
        </div>
        <Link to="/create" className="btn btn-primary">
          Start your own project <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
