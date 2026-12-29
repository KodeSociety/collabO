export type Developer = {
  id: string;
  name: string;
  username: string;
  bio: string;
  skills: string[];
  interests: string[];
  color: string;
  available: boolean;
  github: string;
  portfolio: string;
};
export type Project = {
  id: string;
  title: string;
  short: string;
  description: string;
  category: string;
  tech: string[];
  required: string[];
  difficulty: string;
  status: string;
  collaborators: number;
  needed: number;
  owner: string;
  icon: string;
  color: string;
  progress: number;
  github: string;
  stars: number;
  goals: string[];
  roles: string[];
};
export const developers: Developer[] = [
  {
    id: "maya",
    name: "Maya Chen",
    username: "mayacodes",
    bio: "Frontend developer turning thoughtful ideas into delightful interfaces. Open-source enthusiast & coffee person.",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    interests: ["Web Development", "Open Source"],
    color: "violet",
    available: true,
    github: "https://github.com",
    portfolio: "https://github.com/topics/frontend",
  },
  {
    id: "alex",
    name: "Alex Rivera",
    username: "alexbuilds",
    bio: "Full-stack engineer. Building tools that make other developers’ lives a little easier.",
    skills: ["Next.js", "Node.js", "PostgreSQL"],
    interests: ["Developer Tools", "Open Source"],
    color: "blue",
    available: true,
    github: "https://github.com",
    portfolio: "https://github.com/topics/developer-tools",
  },
  {
    id: "sarah",
    name: "Sarah Johnson",
    username: "sarahdev",
    bio: "Python developer exploring the intersection of AI, creativity, and useful everyday software.",
    skills: ["Python", "FastAPI", "TensorFlow"],
    interests: ["AI & ML", "Data Science"],
    color: "rose",
    available: true,
    github: "https://github.com",
    portfolio: "https://github.com/topics/machine-learning",
  },
  {
    id: "james",
    name: "James Okafor",
    username: "jamesok",
    bio: "Backend engineer with a soft spot for clean APIs, distributed systems, and great documentation.",
    skills: ["Go", "Docker", "PostgreSQL"],
    interests: ["Developer Tools", "Open Source"],
    color: "amber",
    available: false,
    github: "https://github.com",
    portfolio: "https://github.com/topics/golang",
  },
  {
    id: "lena",
    name: "Lena Fischer",
    username: "lenaf",
    bio: "Designer who codes. Making the web more accessible, one component at a time.",
    skills: ["React", "Figma", "TypeScript"],
    interests: ["Web Development", "Design"],
    color: "green",
    available: true,
    github: "https://github.com",
    portfolio: "https://github.com/topics/accessibility",
  },
  {
    id: "noah",
    name: "Noah Williams",
    username: "noahw",
    bio: "Mobile developer and weekend maker. Let’s ship something people love to use.",
    skills: ["Flutter", "Dart", "Firebase"],
    interests: ["Mobile Apps", "Open Source"],
    color: "blue",
    available: true,
    github: "https://github.com",
    portfolio: "https://github.com/topics/flutter",
  },
];
export const initialProjects: Project[] = [
  {
    id: "devflow",
    title: "DevFlow",
    short: "An open-source workspace to organize your projects, issues, and developer workflow.",
    description:
      "DevFlow brings project planning, issue tracking, and team collaboration into one calm workspace. We are building an open-source alternative that is fast, accessible, and a joy to use. Join us to shape the next generation of developer productivity tools.",
    category: "Developer Tools",
    tech: ["React", "TypeScript", "Node.js"],
    required: ["React", "TypeScript", "UI Design"],
    difficulty: "Intermediate",
    status: "Looking for Contributors",
    collaborators: 5,
    needed: 4,
    owner: "maya",
    icon: "workflow",
    color: "violet",
    progress: 45,
    github: "https://github.com/topics/project-management",
    stars: 128,
    goals: [
      "Ship a flexible project and issue board",
      "Build keyboard-first navigation",
      "Launch a fully accessible public beta",
    ],
    roles: ["Frontend developer", "Backend developer", "UI/UX designer"],
  },
  {
    id: "ecotrack",
    title: "EcoTrack",
    short: "Track your carbon footprint and build more sustainable habits, one day at a time.",
    description:
      "A community-led app that makes environmental impact understandable and actionable. We use open data to help people track everyday choices and discover small ways to make a difference.",
    category: "Web Development",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    required: ["Next.js", "Data Visualization"],
    difficulty: "Beginner",
    status: "Looking for Contributors",
    collaborators: 3,
    needed: 3,
    owner: "alex",
    icon: "leaf",
    color: "green",
    progress: 30,
    github: "https://github.com/topics/sustainability",
    stars: 86,
    goals: [
      "Create an intuitive activity tracker",
      "Visualize personal impact",
      "Release an open emissions dataset",
    ],
    roles: ["Frontend developer", "Data researcher"],
  },
  {
    id: "neuralnotes",
    title: "NeuralNotes",
    short: "Your second brain, powered by AI. Capture ideas and connect the dots effortlessly.",
    description:
      "NeuralNotes helps curious minds turn scattered notes into connected knowledge. We are experimenting with semantic search, local-first storage, and responsible AI summaries.",
    category: "AI & ML",
    tech: ["Python", "FastAPI", "React"],
    required: ["Python", "React", "Machine Learning"],
    difficulty: "Advanced",
    status: "In Progress",
    collaborators: 7,
    needed: 2,
    owner: "sarah",
    icon: "brain",
    color: "rose",
    progress: 68,
    github: "https://github.com/topics/note-taking",
    stars: 214,
    goals: ["Add semantic note search", "Improve local-first sync", "Publish an evaluation suite"],
    roles: ["ML engineer", "Python developer"],
  },
  {
    id: "openui",
    title: "OpenUI Kit",
    short: "Beautiful, accessible components for the web. Built by developers, for developers.",
    description:
      "A small, carefully crafted collection of accessible UI building blocks. Help us make production-quality components that work for everyone.",
    category: "Web Development",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    required: ["React", "Accessibility"],
    difficulty: "Beginner",
    status: "Looking for Contributors",
    collaborators: 9,
    needed: 5,
    owner: "lena",
    icon: "blocks",
    color: "blue",
    progress: 60,
    github: "https://github.com/topics/ui-components",
    stars: 342,
    goals: ["Build 20 accessible components", "Write usage documentation", "Add interaction tests"],
    roles: ["React developer", "Technical writer"],
  },
  {
    id: "shipit",
    title: "ShipIt CLI",
    short: "From idea to deployment in one command. A simpler toolkit for shipping software.",
    description:
      "A developer-friendly command-line tool for repeatable, reliable deployments. We value great errors, straightforward documentation, and predictable behavior.",
    category: "Developer Tools",
    tech: ["Go", "Docker", "PostgreSQL"],
    required: ["Go", "Docker"],
    difficulty: "Advanced",
    status: "In Progress",
    collaborators: 4,
    needed: 2,
    owner: "james",
    icon: "terminal",
    color: "amber",
    progress: 75,
    github: "https://github.com/topics/cli",
    stars: 176,
    goals: [
      "Support container deployments",
      "Add deployment previews",
      "Improve rollback workflows",
    ],
    roles: ["Go developer", "DevOps engineer"],
  },
  {
    id: "wander",
    title: "Wander",
    short: "Discover hidden gems and plan your next adventure with a community of explorers.",
    description:
      "A community travel companion focused on thoughtful recommendations and offline-friendly itineraries. Our first release is complete and ready for people to explore.",
    category: "Mobile Apps",
    tech: ["Flutter", "Dart", "Firebase"],
    required: ["Flutter", "Dart"],
    difficulty: "Intermediate",
    status: "Completed",
    collaborators: 6,
    needed: 0,
    owner: "noah",
    icon: "compass",
    color: "violet",
    progress: 100,
    github: "https://github.com/topics/travel",
    stars: 93,
    goals: ["Offline itinerary support", "Community recommendations", "Launch the mobile app"],
    roles: [],
  },
];
export const categories = [
  "Web Development",
  "Developer Tools",
  "AI & ML",
  "Mobile Apps",
  "Data Science",
];
export const technologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Python",
  "Node.js",
  "Tailwind CSS",
  "Go",
  "Flutter",
  "Docker",
  "PostgreSQL",
];
export const demoUser: Developer = {
  id: "you",
  name: "Jordan Taylor",
  username: "jordant",
  bio: "Curious developer looking to build something meaningful with good people.",
  skills: ["React", "TypeScript"],
  interests: ["Web Development", "Open Source"],
  color: "violet",
  available: true,
  github: "https://github.com",
  portfolio: "",
};
export function getDeveloper(id: string) {
  return developers.find((d) => d.id === id) ?? demoUser;
}
export type ProjectFilters = {
  q?: string;
  category?: string;
  tech?: string;
  difficulty?: string;
  status?: string;
};
export function filterProjects(projects: Project[], filters: ProjectFilters) {
  return projects.filter(
    (p) =>
      (!filters.q ||
        `${p.title} ${p.short} ${p.description} ${p.tech.join(" ")}`
          .toLowerCase()
          .includes(filters.q.trim().toLowerCase())) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.tech || p.tech.includes(filters.tech)) &&
      (!filters.difficulty || p.difficulty === filters.difficulty) &&
      (!filters.status || p.status === filters.status),
  );
}
export function filterDevelopers(list: Developer[], q = "", skill = "", interest = "") {
  return list.filter(
    (d) =>
      (!q ||
        `${d.name} ${d.username} ${d.skills.join(" ")}`
          .toLowerCase()
          .includes(q.trim().toLowerCase())) &&
      (!skill || d.skills.includes(skill)) &&
      (!interest || d.interests.includes(interest)),
  );
}
export function canRequest(project: Project, userId: string, requested: string[]) {
  return (
    project.owner !== userId &&
    project.status !== "Completed" &&
    project.needed > 0 &&
    !requested.includes(project.id)
  );
}
export function validateProject(input: {
  title: string;
  short: string;
  description: string;
  tech: string;
  needed: number;
  github: string;
}) {
  if (input.title.trim().length < 3) return "Project name must have at least 3 characters.";
  if (input.short.trim().length < 20) return "Add a short description of at least 20 characters.";
  if (input.description.trim().length < 40)
    return "Tell collaborators more about your project (at least 40 characters).";
  if (!input.tech.trim()) return "Add at least one technology.";
  if (!Number.isInteger(input.needed) || input.needed < 1 || input.needed > 50)
    return "Choose between 1 and 50 collaborators.";
  if (input.github && !/^https:\/\/github\.com\/[\w.-]+(?:\/[\w.-]+)?\/?$/.test(input.github))
    return "Enter a valid https://github.com/owner/repository URL.";
  return "";
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | CollabO` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | CollabO` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
