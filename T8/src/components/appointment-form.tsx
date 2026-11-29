"use client";

import { FormEvent, useEffect, useState } from "react";

type Appointment = {
  id: number;
  name: string;
  specialty: string;
  date: string;
  time: string;
};

export function AppointmentForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [recent, setRecent] = useState<Appointment[]>([]);

  useEffect(() => {
    fetch("/api/appointments")
      .then((response) => {
        if (!response.ok) throw new Error("No se pudo consultar la agenda.");
        return response.json();
      })
      .then((data) => setRecent(data.appointments))
      .catch((reason: Error) => setError(reason.message));
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setAppointment(null);

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo reservar la cita.");
      setAppointment(data.appointment);
      setRecent((current) => [data.appointment, ...current]);
      event.currentTarget.reset();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Ocurrió un error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="booking-card">
      <form onSubmit={submit}>
        <label>Nombre completo<input name="name" required placeholder="Tu nombre" /></label>
        <label>Correo electrónico<input name="email" type="email" required placeholder="nombre@ejemplo.com" /></label>
        <label>Especialidad
          <select name="specialty" required defaultValue="">
            <option value="" disabled>Selecciona una especialidad</option>
            <option>Medicina general</option>
            <option>Cardiología</option>
            <option>Dermatología</option>
            <option>Nutrición</option>
          </select>
        </label>
        <div className="form-row">
          <label>Fecha<input name="date" type="date" required /></label>
          <label>Hora
            <select name="time" required defaultValue="">
              <option value="" disabled>Selecciona</option>
              <option>09:00</option>
              <option>11:30</option>
              <option>15:00</option>
              <option>17:30</option>
            </select>
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button primary full" type="submit" disabled={loading}>
          {loading ? "Reservando..." : "Confirmar cita"}
        </button>
      </form>

      {appointment && (
        <div className="success-message" role="status">
          <strong>Cita reservada</strong>
          <span>{appointment.specialty} · {appointment.date} · {appointment.time}</span>
        </div>
      )}
      {recent.length > 0 && (
        <div className="recent-list">
          <span>Citas recientes</span>
          {recent.slice(0, 2).map((item) => <p key={item.id}>{item.specialty} — {item.date}</p>)}
        </div>
      )}
    </section>
  );
}
