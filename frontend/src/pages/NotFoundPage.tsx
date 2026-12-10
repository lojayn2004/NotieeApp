
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <p className="eyebrow">NOTIEE · ERROR 404</p>
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/" className="button button-primary">Back to home</Link>
    </div>
  );
}