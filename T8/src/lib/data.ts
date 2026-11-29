export type Specialist = {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  initials: string;
  color: string;
};

export const specialists: Specialist[] = [
  { id: "1", name: "Dra. Sofía Méndez", specialty: "Medicina interna", experience: "12 años", initials: "SM", color: "#c8a8ff" },
  { id: "2", name: "Dr. Lucas Herrera", specialty: "Cardiología", experience: "15 años", initials: "LH", color: "#94d9c5" },
  { id: "3", name: "Dra. Ana Paredes", specialty: "Dermatología", experience: "9 años", initials: "AP", color: "#ffd18e" },
];
