import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Compass,
  GitBranch,
  Heart,
  Search,
  Star,
  Users,
  Workflow,
  Sparkles,
  Braces,
} from "lucide-react";
import {
  Avatar,
  ProjectCard,
  DeveloperCard,
  ProjectIcon,
  Status,
  Tech,
} from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { developers, initialProjects, pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Find your people. Build something great.",
      "Discover meaningful developer projects, meet your next collaborators, and build great software together.",
    ),
  component: Home,
});
function Home() {
  const { projects } = useCollabo();
  const preview = initialProjects[0]!;
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />A home for developers who
              build together <ArrowRight size={11} />
            </div>
            <h1>
              Stop coding alone.
              <br />
              <span>
                Start building
                <br />
                together.
              </span>
            </h1>
            <p>
              Great ideas deserve great teammates. Discover projects,
              <br className="hidden lg:block" /> find your people, and turn “what if” into something
              real.
            </p>
            <div className="button-row">
              <Link to="/explore" className="btn btn-primary">
                Explore Projects <ArrowRight size={16} />
              </Link>
              <Link to="/create" className="btn btn-outline">
                <PlusIcon />
                Start a Project
              </Link>
            </div>
            <div className="hero-social">
              <div className="avatar-stack">
                {developers.slice(0, 4).map((d) => (
                  <Avatar person={d} size={33} key={d.id} />
                ))}
              </div>
              <p>
                <strong>A community for curious builders</strong>
                <br />
                Different skills. Shared ambition. Better together.
              </p>
            </div>
          </div>
          <div className="hero-art" aria-label="A preview of a CollabO project and developer">
            <span className="small-code">{"{ }"}</span>
            <div className="floating-label">
              <span className="tone-green rounded-full p-1">
                <Check size={12} />
              </span>{" "}
              Your next big thing starts here.
            </div>
            <div className="preview-project">
              <div className="card-top">
                <ProjectIcon project={preview} />
                <Status value={preview.status} />
              </div>
              <h3>
                DevFlow <span className="text-muted-foreground text-sm font-normal">↗</span>
              </h3>
              <p>
                An open-source workspace for a calmer,
                <br />
                more connected developer workflow.
              </p>
              <div className="tech-list">
                {preview.tech.map((t) => (
                  <Tech key={t}>{t}</Tech>
                ))}
              </div>
              <div className="preview-footer">
                <span>
                  <div className="avatar-stack">
                    {developers.slice(0, 3).map((d) => (
                      <Avatar key={d.id} person={d} size={24} />
                    ))}
                  </div>
                  5 builders
                </span>
                <Link
                  to="/projects/$id"
                  params={{ id: "devflow" }}
                  className="btn btn-primary btn-small"
                >
                  Join the team <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>
            <div className="preview-dev">
              <div className="dev-info">
                <Avatar person={developers[0]!} size={43} />
                <div>
                  <h4>Maya Chen</h4>
                  <p>Frontend Developer</p>
                </div>
                <Code2 className="ml-auto text-muted-foreground" size={16} />
              </div>
              <div className="tech-list">
                {["React", "TypeScript", "UI/UX"].map((t) => (
                  <Tech key={t}>{t}</Tech>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="availability">
                  <span />
                  Open to collaborate
                </span>
                <Link
                  to="/developers/$id"
                  params={{ id: "maya" }}
                  className="text-link"
                  style={{ fontSize: 9 }}
                >
                  Say hello <ArrowRight size={11} />
                </Link>
              </div>
            </div>
            <div className="art-caption">
              <GitBranch size={29} />
              Your skills. Their vision.
              <br />
              Something amazing.
            </div>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container trust-content">
          <p>Whatever your stack, there’s a place for you.</p>
          <div className="trust-skills">
            <span>
              <span className="tech-logo">⚛</span>React
            </span>
            <span>
              <Braces size={22} />
              TypeScript
            </span>
            <span>
              <Code2 size={21} />
              Python
            </span>
            <span>
              <span className="tech-logo">N</span>Next.js
            </span>
            <span>
              <Workflow size={20} />
              Node.js
            </span>
            <span>
              <GithubMark />
              Open source
            </span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">GOOD IDEAS. GREAT OPPORTUNITIES.</div>
              <h2>Find your next passion project.</h2>
              <p>Real projects. Real people. A chance to make something that matters.</p>
            </div>
            <Link to="/explore" className="text-link">
              Explore all projects <ArrowRight size={15} />
            </Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
          <div className="popular-skills">
            <span>Popular technologies</span>
            <div className="skill-chips">
              {["React", "TypeScript", "Python", "Next.js", "Node.js", "Tailwind CSS", "Go"].map(
                (t) => (
                  <Link to="/explore" search={{ tech: t }} className="skill-chip" key={t}>
                    <Code2 size={12} />
                    {t}
                  </Link>
                ),
              )}
              <Link to="/explore" className="text-link">
                View all <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section how-section" id="how-it-works">
        <div className="container">
          <div className="center-heading">
            <div className="eyebrow">LESS SOLO. MORE POSSIBLE.</div>
            <h2>From “I have an idea” to “we built this.”</h2>
            <p>Your next collaboration is just a few steps away.</p>
          </div>
          <div className="steps">
            {[
              {
                Icon: Compass,
                title: "Discover your project",
                text: "Find something that sparks your curiosity. Explore projects by your skills, interests, or something you want to learn.",
              },
              {
                Icon: Users,
                title: "Find your people",
                text: "Meet developers who share your ambition. Bring your strengths, learn from theirs, and make a great team.",
              },
              {
                Icon: Code2,
                title: "Build something great",
                text: "Turn ideas into commits. Collaborate, grow your skills, and ship something you’re proud to put your name on.",
              },
            ].map((s, i) => (
              <div className="step" key={s.title}>
                <div className="step-icon">
                  <s.Icon size={22} />
                  <span className="step-number">{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section community-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">YOUR PEOPLE ARE HERE</div>
              <h2>Different backgrounds. One builder mindset.</h2>
              <p>Meet a few of the developers ready to make their next great thing.</p>
            </div>
            <Link to="/developers" className="text-link">
              Meet the community <ArrowRight size={15} />
            </Link>
          </div>
          <div className="developer-grid">
            {developers.slice(0, 3).map((d) => (
              <DeveloperCard key={d.id} person={d} />
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-box">
          <div>
            <h2>Your next great project starts with a hello.</h2>
            <p>You don’t need to have it all figured out. You just need to start.</p>
          </div>
          <Link to="/signup" className="btn btn-primary">
            Find your people <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
function PlusIcon() {
  return <span className="text-lg leading-none font-normal">+</span>;
}
function GithubMark() {
  return <GitBranch size={20} />;
}
