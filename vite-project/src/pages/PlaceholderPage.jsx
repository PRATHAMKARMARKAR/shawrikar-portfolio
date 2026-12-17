import { Link } from "react-router-dom";

export default function PlaceholderPage({ title }) {
  return (
    <main className="placeholder-page">
      <Link className="home-link" to="/">home</Link>
      <section>
        <h1>{title}</h1>
        <p>This page is ready for its own design.</p>
        <Link className="back-link" to="/">Back to the landing page ↗</Link>
      </section>
    </main>
  );
}
