import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { DemoGate, PageHeading, Avatar, EmptyState } from "@/components/collabo/shared";
import { useCollabo } from "@/components/collabo/store";
import { getDeveloper, pageHead } from "@/lib/collabo-data";
export const Route = createFileRoute("/requests")({
  validateSearch: (s: Record<string, unknown>): { tab?: string } =>
    typeof s["tab"] === "string" ? { tab: s["tab"] } : {},
  head: () =>
    pageHead(
      "Collaboration Requests",
      "Good collaborations begin with a conversation. Manage your incoming and outgoing requests.",
    ),
  component: Requests,
});
function Requests() {
  const { user, requests, projects, respond, cancelRequest } = useCollabo();
  const { tab } = Route.useSearch();
  const incoming = requests.filter((r) => r.incoming);
  const outgoing = requests.filter((r) => !r.incoming);
  const list = tab === "incoming" ? incoming : outgoing;
  return (
    <DemoGate>
      <PageHeading
        title="A hello can change everything."
        description="Manage your collaboration requests and find your next team."
      />
      <div className="tabs-row">
        <Link
          to="/requests"
          search={{ tab: "outgoing" }}
          className={tab !== "incoming" ? "active" : ""}
        >
          Sent ({outgoing.length})
        </Link>
        <Link
          to="/requests"
          search={{ tab: "incoming" }}
          className={tab === "incoming" ? "active" : ""}
        >
          Received ({incoming.length})
        </Link>
      </div>
      {list.length ? (
        list.map((r) => {
          const project = projects.find((p) => p.id === r.projectId);
          const person =
            !r.incoming && user && project?.owner === user.id
              ? user
              : getDeveloper(r.incoming ? r.developerId : (project?.owner ?? "maya"));
          return (
            <article className="request-card" key={r.id}>
              <div className="request-header">
                <div className="flex items-center gap-3">
                  <Avatar person={person} size={42} />
                  <div>
                    <h3>{r.incoming ? person.name : project?.title}</h3>
                    <Link className="text-link" to="/projects/$id" params={{ id: r.projectId }}>
                      {r.incoming ? `Wants to join ${project?.title}` : `Project by ${person.name}`}
                    </Link>
                  </div>
                </div>
                <span className="request-status">{r.status}</span>
              </div>
              <p>{r.message}</p>
              {r.status === "Pending" && (
                <div className="button-row">
                  {r.incoming ? (
                    <>
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => respond(r.id, "Accepted")}
                      >
                        <Check size={14} />
                        Accept request
                      </button>
                      <button
                        className="btn btn-outline btn-small"
                        onClick={() => respond(r.id, "Declined")}
                      >
                        <X size={14} />
                        Decline
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-outline btn-small"
                      onClick={() => cancelRequest(r.id)}
                    >
                      Withdraw request
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })
      ) : (
        <EmptyState
          title={
            tab === "incoming"
              ? "Your future teammates will say hello here."
              : "Take the first step."
          }
          description={
            tab === "incoming"
              ? "Create a project to preview an incoming request and try team management."
              : "Find a project you love and introduce yourself. Your sent requests will appear here."
          }
          action={
            <Link to={tab === "incoming" ? "/create" : "/explore"} className="btn btn-primary">
              {tab === "incoming" ? "Start a Project" : "Explore Projects"}
            </Link>
          }
        />
      )}
      <p className="field-hint mt-6">
        Demo requests stay in this session. No messages are sent to real developers.
      </p>
    </DemoGate>
  );
}
