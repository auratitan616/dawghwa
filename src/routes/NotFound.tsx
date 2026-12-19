import { Link } from "react-router-dom";
import { EmptyState } from "@/components/States";
import { useHead } from "@/lib/seo";

export default function NotFound() {
  useHead({ title: "Page not found", noindex: true });
  return (
    <div className="page page-narrow">
      <EmptyState title="This page doesn't exist" pose="error" center action={
          <div className="state-actions">
            <Link className="btn btn-primary" to="/">
              Go home
            </Link>
            <Link className="btn btn-ghost" to="/search">
              Search titles
            </Link>
          </div>
        }>
        The link may be old, or the title moved.
      </EmptyState>
    </div>
  );
}
