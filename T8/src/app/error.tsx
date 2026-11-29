"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="error-state">
      <p className="eyebrow">Algo salió mal</p>
      <h1>No pudimos cargar esta sección.</h1>
      <button className="button primary" type="button" onClick={reset}>Intentar de nuevo</button>
    </main>
  );
}
