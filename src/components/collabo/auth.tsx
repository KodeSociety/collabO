import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Code2, Eye, EyeOff, Github, Mail } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useCollabo } from "./store";
export function AuthForm({ signup = false }: { signup?: boolean }) {
  const { signIn } = useCollabo();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [github, setGithub] = useState(false);
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">
          <Code2 size={25} />
        </div>
        <h1>{signup ? "Find your people." : "Welcome back, builder."}</h1>
        <p>
          {signup
            ? "Your next great collaboration starts here."
            : "Good to see you. Let’s build something great."}
        </p>
        <button className="btn btn-outline" onClick={() => setGithub(true)}>
          <Github size={17} />
          Continue with GitHub
        </button>
        <div className="auth-divider">or continue with email</div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setBusy(true);
            signIn(signup ? String(data.get("name") ?? "").trim() : undefined);
            await navigate({ to: "/dashboard" });
            setBusy(false);
          }}
        >
          {signup && (
            <div className="form-field">
              <label htmlFor="auth-name" className="field-label">
                Full name
              </label>
              <input
                id="auth-name"
                name="name"
                className="form-input"
                required
                minLength={2}
                maxLength={80}
                placeholder="Your full name"
                autoComplete="name"
              />
            </div>
          )}
          <div className="form-field">
            <label htmlFor="auth-email" className="field-label">
              Email address
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              required
              className="form-input"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div className="form-field">
            <div className="flex justify-between">
              <label htmlFor="auth-password" className="field-label">
                Password
              </label>
              {!signup && (
                <button
                  type="button"
                  className="text-link"
                  style={{ fontSize: 10 }}
                  onClick={() => setForgot(true)}
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="password-input">
              <input
                id="auth-password"
                name="password"
                type={show ? "text" : "password"}
                required
                minLength={8}
                maxLength={128}
                className="form-input"
                placeholder="At least 8 characters"
                autoComplete={signup ? "new-password" : "current-password"}
              />
              <button
                type="button"
                className="icon-button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? "Opening workspace…" : signup ? "Create demo account" : "Sign In"}
            <ArrowRight size={16} />
          </button>
        </form>
        <div className="auth-bottom">
          {signup ? "Already have an account?" : "New to CollabO?"}{" "}
          <Link to={signup ? "/signin" : "/signup"}>{signup ? "Sign in" : "Get started"}</Link>
        </div>
      </div>
      <p className="demo-note">
        Frontend demo · Use any email and a password of 8+ characters.
        <br />
        Credentials are not verified, sent, or stored. Your session resets on refresh.
      </p>
      <Dialog open={github} onOpenChange={setGithub}>
        <DialogContent>
          <DialogTitle>Explore the GitHub sign-in preview</DialogTitle>
          <DialogDescription>
            GitHub authentication isn’t connected in this frontend-only app. You can still explore
            the full demo workspace without sharing any GitHub information.
          </DialogDescription>
          <button
            className="btn btn-primary mt-2"
            onClick={() => {
              signIn();
              setGithub(false);
              navigate({ to: "/dashboard" });
            }}
          >
            Continue to demo workspace <ArrowRight size={16} />
          </button>
        </DialogContent>
      </Dialog>
      <Dialog open={forgot} onOpenChange={setForgot}>
        <DialogContent>
          <DialogTitle>No password to reset just yet.</DialogTitle>
          <DialogDescription>
            This is a frontend demo, so no real accounts or passwords are stored. Enter your email
            to preview the password reset form.
          </DialogDescription>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Reset form preview complete. No email is sent in this demo.");
              setForgot(false);
            }}
          >
            <label htmlFor="reset-email" className="field-label">
              Email address
            </label>
            <input
              id="reset-email"
              type="email"
              required
              className="form-input"
              placeholder="you@example.com"
            />
            <button className="btn btn-primary mt-4" type="submit">
              <Mail size={16} />
              Preview password reset
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
