    import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { toast } from "sonner";
import {
  initialProjects,
  demoUser,
  type Developer,
  type Project,
  canRequest,
} from "@/lib/collabo-data";
type Request = {
  id: string;
  projectId: string;
  developerId: string;
  message: string;
  status: "Pending" | "Accepted" | "Declined";
  incoming: boolean;
};
type Store = {
  ready: boolean;
  user: Developer | null;
  projects: Project[];
  requests: Request[];
  following: string[];
  activity: string[];
  signIn: (name?: string) => void;
  signOut: () => void;
  updateUser: (user: Developer) => void;
  addProject: (project: Project) => void;
  requestProject: (id: string, message: string) => boolean;
  cancelRequest: (id: string) => void;
  respond: (id: string, status: "Accepted" | "Declined") => void;
  toggleFollow: (id: string) => void;
};
const Context = createContext<Store | null>(null);
export function CollaboProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<Developer | null>(null);
  const [projects, setProjects] = useState(initialProjects);
  const [requests, setRequests] = useState<Request[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [activity, setActivity] = useState<string[]>([]);
  useEffect(() => setReady(true), []);
  const log = (text: string) => setActivity((prev) => [text, ...prev]);
  const value: Store = {
    ready,
    user,
    projects,
    requests,
    following,
    activity,
    signIn: (name) => {
      setUser({ ...demoUser, ...(name ? { name } : {}) });
      toast.success("Welcome to your CollabO demo workspace!");
    },
    signOut: () => {
      setUser(null);
      toast.success("Signed out of the demo.");
    },
    updateUser: (next) => {
      setUser(next);
      log("Updated your developer profile");
      toast.success("Profile updated.");
    },
    addProject: (project) => {
      setProjects((prev) => [project, ...prev]);
      setRequests((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          projectId: project.id,
          developerId: "lena",
          message:
            "Demo request: I would love to help with the interface and accessibility. My React experience feels like a great fit.",
          status: "Pending",
          incoming: true,
        },
      ]);
      log(`Created ${project.title}`);
      toast.success("Your project is live in this demo workspace!");
    },
    requestProject: (id, message) => {
      const p = projects.find((x) => x.id === id);
      if (
        !user ||
        !p ||
        !canRequest(
          p,
          user.id,
          requests.filter((r) => !r.incoming && r.status !== "Declined").map((r) => r.projectId),
        )
      )
        return false;
      setRequests((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          projectId: id,
          developerId: user.id,
          message,
          status: "Pending",
          incoming: false,
        },
      ]);
      log(`Requested to collaborate on ${p.title}`);
      toast.success("Collaboration request sent!");
      return true;
    },
    cancelRequest: (id) => {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      toast.success("Request withdrawn.");
    },
    respond: (id, status) => {
      setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      const r = requests.find((r) => r.id === id);
      if (status === "Accepted" && r && r.status === "Pending")
        setProjects((prev) =>
          prev.map((p) =>
            p.id === r.projectId
              ? { ...p, collaborators: p.collaborators + 1, needed: Math.max(0, p.needed - 1) }
              : p,
          ),
        );
      log(`${status} a collaboration request`);
      toast.success(`Request ${status.toLowerCase()}.`);
    },
    toggleFollow: (id) => {
      if (!user) {
        toast.info("Sign in to connect with developers.");
        return;
      }
      setFollowing((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
      toast.success(
        following.includes(id) ? "Developer unfollowed." : "You’re now following this developer!",
      );
    },
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCollabo() {
  const value = useContext(Context);
  if (!value) throw new Error("CollabO provider is missing");
  return value;
}
