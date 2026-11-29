"use client";

import Link from "next/link";
import { useState } from "react";

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-shell">
      <Link className="brand" href="/" aria-label="Nova Health inicio">
        <span className="brand-mark">+</span>
        <span>nova health</span>
      </Link>
      <button className="menu-button" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Cerrar" : "Menú"}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"} aria-label="Navegación principal">
        <Link href="/" onClick={() => setOpen(false)}>Inicio</Link>
        <Link href="/servicios" onClick={() => setOpen(false)}>Servicios</Link>
        <Link href="/especialistas" onClick={() => setOpen(false)}>Especialistas</Link>
        <Link className="nav-cta" href="/reservar" onClick={() => setOpen(false)}>Reservar cita</Link>
      </nav>
    </header>
  );
}
