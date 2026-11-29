import { specialists } from "@/lib/data";

export default function SpecialistsPage() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Nuestro equipo</p>
        <h1>Profesionales cerca de ti.</h1>
      </header>
      <section className="specialist-grid">
        {specialists.map((specialist) => (
          <article className="specialist-card" key={specialist.id}>
            <div className="portrait" style={{ backgroundColor: specialist.color }}>
              <span>{specialist.initials}</span>
            </div>
            <div className="specialist-info">
              <h2>{specialist.name}</h2>
              <p>{specialist.specialty}</p>
              <span>{specialist.experience} de experiencia</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
