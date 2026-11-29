import { AppointmentForm } from "@/components/appointment-form";

export default function ReservationPage() {
  return (
    <main className="page-shell reservation-layout">
      <section className="reservation-copy">
        <p className="eyebrow">Agenda tu visita</p>
        <h1>Elige un momento para cuidar tu salud.</h1>
        <p>Completa el formulario y recibirás la confirmación en pantalla.</p>
      </section>
      <AppointmentForm />
    </main>
  );
}
