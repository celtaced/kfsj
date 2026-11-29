import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-state">
      <p className="eyebrow">404</p>
      <h1>No encontramos esta página.</h1>
      <Link className="button primary" href="/">Volver al inicio</Link>
    </main>
  );
}
