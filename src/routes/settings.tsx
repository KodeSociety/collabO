import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { DemoGate, PageHeading } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Make your CollabO workspace work for you."),
  component: Settings,
});
function Settings() {
  const { user, updateUser, signOut } = useCollabo();
  const navigate = useNavigate();
  const [updates, setUpdates] = useState(true);
  const [reset, setReset] = useState(false);
  return (
    <DemoGate>
      <PageHeading
        title="Make yourself at home."
        description="Manage your profile, preferences, and demo session."
      />
      <section className="panel">
        <h2>Profile & preferences</h2>
        <div className="settings-row">
          <div>
            <h3>Your developer profile</h3>
            <p>Update your skills, links, and the things you’d love to build.</p>
          </div>
          <Link to="/profile" className="btn btn-outline btn-small">
            Edit Profile
          </Link>
        </div>
        <div className="settings-row">
          <div>
            <h3>Open to collaboration</h3>
            <p>Let other developers know you’re open to joining a project.</p>
          </div>
          <Switch
            aria-label="Open to collaboration"
            checked={user?.available ?? false}
            onCheckedChange={(v) => user && updateUser({ ...user, available: v })}
          />
        </div>
        <div className="settings-row">
          <div>
            <h3>Project update previews</h3>
            <p>A session-only notification preference. No email is sent.</p>
          </div>
          <Switch
            aria-label="Project update previews"
            checked={updates}
            onCheckedChange={(v) => {
              setUpdates(v);
              toast.success("Demo preference saved for this session.");
            }}
          />
        </div>
      </section>
      <section className="panel">
        <h2>Your demo session</h2>
        <p>
          This frontend-only workspace uses sample content. Your projects, profile edits,
          connections, and requests reset when you refresh the page. No real account has been
          created.
        </p>
        <div className="button-row mt-6">
          <button
            className="btn btn-outline"
            onClick={() => {
              signOut();
              navigate({ to: "/" });
            }}
          >
            <LogOut size={16} />
            Sign out
          </button>
          <button className="btn btn-outline" onClick={() => setReset(true)}>
            <RotateCcw size={16} />
            Reset demo workspace
          </button>
        </div>
      </section>
      <Dialog open={reset} onOpenChange={setReset}>
        <DialogContent>
          <DialogTitle>Start with a clean slate?</DialogTitle>
          <DialogDescription>
            Resetting reloads the sample workspace and removes all projects, requests, profile
            edits, and connections from this session. This can’t be undone.
          </DialogDescription>
          <div className="button-row">
            <button className="btn btn-outline" onClick={() => setReset(false)}>
              Keep my session
            </button>
            <button className="btn btn-primary" onClick={() => window.location.assign("/")}>
              Reset workspace
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </DemoGate>
  );
}
