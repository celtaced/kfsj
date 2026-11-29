import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Cuidamos lo que importa</p>
          <h1>Tu salud, con <em>atención humana.</em></h1>
          <p className="hero-lead">Consulta especializada, seguimiento sencillo y profesionales que escuchan.</p>
          <div className="hero-actions">
            <Link className="button primary" href="/reservar">Reservar una cita</Link>
            <Link className="text-link" href="/especialistas">Conocer al equipo <span>→</span></Link>
          </div>
        </div>
        <div className="hero-visual" aria-label="Símbolo de bienestar">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="health-symbol">+</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Datos destacados">
        <div><strong>15+</strong><span>especialidades</span></div>
        <div><strong>24h</strong><span>respuesta rápida</span></div>
        <div><strong>98%</strong><span>pacientes satisfechos</span></div>
      </section>

      <section className="section">
        <p className="eyebrow">Atención integral</p>
        <h2>Todo tu cuidado en un solo lugar</h2>
        <div className="feature-grid">
          <article className="feature-card lavender"><span>01</span><h3>Consulta presencial</h3><p>Espacios cómodos y atención sin esperas innecesarias.</p></article>
          <article className="feature-card mint"><span>02</span><h3>Seguimiento continuo</h3><p>Resultados y próximos pasos claros desde el inicio.</p></article>
          <article className="feature-card peach"><span>03</span><h3>Especialistas cercanos</h3><p>Encontramos al profesional adecuado para tu necesidad.</p></article>
        </div>
      </section>
    </main>
  );
}
