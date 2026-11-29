const services = [
  ["Medicina general", "Evaluación integral, prevención y seguimiento de tu bienestar."],
  ["Cardiología", "Diagnóstico y cuidado especializado para la salud cardiovascular."],
  ["Dermatología", "Atención para piel, cabello y uñas con un plan personalizado."],
  ["Laboratorio", "Estudios clínicos con resultados claros y tiempos de entrega definidos."],
  ["Nutrición", "Planes realistas basados en tus objetivos y tu estilo de vida."],
  ["Chequeos ejecutivos", "Una revisión completa organizada en una sola visita."],
];

export default function ServicesPage() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Nuestros servicios</p>
        <h1>Cuidado diseñado para cada etapa.</h1>
      </header>
      <section className="service-grid">
        {services.map(([title, description], index) => (
          <article className="service-card" key={title}>
            <span className="service-number">0{index + 1}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
