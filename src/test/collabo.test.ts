import { describe, it, expect } from "vitest";
import {
  initialProjects,
  developers,
  filterProjects,
  filterDevelopers,
  canRequest,
  validateProject,
} from "@/lib/collabo-data";
describe("Project discovery", () => {
  it("searches project names", () =>
    expect(filterProjects(initialProjects, { q: "devflow" }).map((p) => p.id)).toEqual([
      "devflow",
    ]));
  it("searches technologies", () =>
    expect(filterProjects(initialProjects, { q: "Flutter" }).map((p) => p.id)).toEqual(["wander"]));
  it("searches full descriptions", () =>
    expect(filterProjects(initialProjects, { q: "semantic search" }).map((p) => p.id)).toEqual([
      "neuralnotes",
    ]));
  it("combines all project filters", () =>
    expect(
      filterProjects(initialProjects, {
        category: "Web Development",
        tech: "React",
        difficulty: "Beginner",
        status: "Looking for Contributors",
      }).map((p) => p.id),
    ).toEqual(["openui"]));
  it("returns an empty result for no match", () =>
    expect(filterProjects(initialProjects, { q: "not a real project" })).toEqual([]));
});
describe("Developer discovery", () => {
  it("searches a developer by name", () =>
    expect(filterDevelopers(developers, "Maya").map((d) => d.id)).toEqual(["maya"]));
  it("searches a developer by skill", () =>
    expect(filterDevelopers(developers, "Flutter").map((d) => d.id)).toEqual(["noah"]));
  it("combines skill and interest filters", () =>
    expect(filterDevelopers(developers, "", "React", "Design").map((d) => d.id)).toEqual(["lena"]));
});
describe("Collaboration requests", () => {
  const project = initialProjects[0]!;
  it("allows joining an open project", () => expect(canRequest(project, "you", [])).toBe(true));
  it("does not allow joining your own project", () =>
    expect(canRequest(project, project.owner, [])).toBe(false));
  it("does not duplicate a request", () =>
    expect(canRequest(project, "you", [project.id])).toBe(false));
  it("does not join completed projects", () =>
    expect(canRequest({ ...project, status: "Completed" }, "you", [])).toBe(false));
  it("does not join a full team", () =>
    expect(canRequest({ ...project, needed: 0 }, "you", [])).toBe(false));
});
describe("Project creation validation", () => {
  const valid = {
    title: "My project",
    short: "A meaningful collaboration project.",
    description: "A detailed vision for a welcoming community collaboration project.",
    tech: "React",
    needed: 3,
    github: "https://github.com/user/repo",
  };
  it("accepts a complete valid project", () => expect(validateProject(valid)).toBe(""));
  it("requires a project name", () =>
    expect(validateProject({ ...valid, title: "ab" })).toContain("3 characters"));
  it("requires a useful short description", () =>
    expect(validateProject({ ...valid, short: "short" })).toContain("20 characters"));
  it("requires a useful full description", () =>
    expect(validateProject({ ...valid, description: "short" })).toContain("40 characters"));
  it("requires technology", () =>
    expect(validateProject({ ...valid, tech: "" })).toContain("technology"));
  it("validates collaborator count", () =>
    expect(validateProject({ ...valid, needed: 0 })).toContain("1 and 50"));
  it("validates GitHub URLs", () =>
    expect(validateProject({ ...valid, github: "https://example.com" })).toContain("valid"));
  it("allows an omitted repository", () =>
    expect(validateProject({ ...valid, github: "" })).toBe(""));
});
