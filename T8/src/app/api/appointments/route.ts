import { NextResponse } from "next/server";

type Appointment = {
  id: number;
  name: string;
  email: string;
  specialty: string;
  date: string;
  time: string;
};

const appointments: Appointment[] = [];

export function GET() {
  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const body = await request.json();
  const required = ["name", "email", "specialty", "date", "time"];

  if (!required.every((field) => typeof body[field] === "string" && body[field].trim())) {
    return NextResponse.json({ error: "Completa todos los campos." }, { status: 400 });
  }

  const appointment: Appointment = {
    id: Date.now(),
    name: body.name.trim(),
    email: body.email.trim(),
    specialty: body.specialty.trim(),
    date: body.date,
    time: body.time,
  };

  appointments.push(appointment);
  return NextResponse.json({ appointment }, { status: 201 });
}
