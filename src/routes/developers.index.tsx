import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { PageHeading, DeveloperCard, FilterSelect, EmptyState } from "@/components/collabo/shared";
import { developers, technologies, filterDevelopers, pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/developers/")({
  validateSearch: (s: Record<string, unknown>): { q?: string; skill?: string; interest?: string } =>
    Object.fromEntries(
      ["q", "skill", "interest"]
        .filter((k) => typeof s[k] === "string" && s[k])
        .map((k) => [k, s[k]]),
    ),
  head: () =>
    pageHead(
      "Meet Developers",
      "Find developers who share your interests and bring a fresh perspective to your next project.",
    ),
  component: Developers,
});
function Developers() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = filterDevelopers(developers, filters.q, filters.skill, filters.interest);
  const update = (k: string, v: string) =>
    navigate({ to: ".", search: (prev) => ({ ...prev, [k]: v || undefined }), replace: true });
  return (
    <div className="container page-content">
      <PageHeading
        eyebrow="GREAT SOFTWARE STARTS WITH GOOD PEOPLE"
        title="Meet your next collaborators."
        description="Different perspectives, complementary skills, and a shared love of building."
      />
      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            aria-label="Search developers"
            placeholder="Search by name, username, or skill…"
            value={filters.q ?? ""}
            onChange={(e) => update("q", e.target.value)}
          />
        </div>
        <FilterSelect
          label="Skills"
          value={filters.skill ?? ""}
          options={technologies}
          onChange={(v) => update("skill", v)}
        />
        <FilterSelect
          label="Interests"
          value={filters.interest ?? ""}
          options={[
            "Web Development",
            "Open Source",
            "Developer Tools",
            "AI & ML",
            "Design",
            "Mobile Apps",
            "Data Science",
          ]}
          onChange={(v) => update("interest", v)}
        />
      </div>
      <div className="results-bar">
        <span>
          <strong>{list.length}</strong> developers to meet
        </span>
        {Object.values(filters).some(Boolean) && (
          <button onClick={() => navigate({ to: ".", search: {} })}>Clear all filters</button>
        )}
      </div>
      {list.length ? (
        <div className="developer-grid">
          {list.map((d) => (
            <DeveloperCard key={d.id} person={d} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No developers found"
          description="Try another skill or a broader search to meet more people."
          action={
            <button className="btn btn-outline" onClick={() => navigate({ to: ".", search: {} })}>
              Clear filters
            </button>
          }
        />
      )}
    </div>
  );
}
