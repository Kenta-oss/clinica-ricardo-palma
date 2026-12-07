export const especialidadesList = [
  "Todas",
  "Cardiología",
  "Pediatría",
  "Maternidad",
  "Dermatología",
  "Traumatología"
];

export const sedesClinica = [
  "Todas",
  "Sede San Isidro",
  "Sede Plaza Lima Sur"
];

export const turnosDisponibles = [
  ["08:30 AM", "10:00 AM", "03:00 PM"],
  ["09:00 AM", "11:30 AM", "04:00 PM"],
  ["09:30 AM", "01:00 PM", "05:30 PM"],
  ["10:30 AM", "02:30 PM", "06:00 PM"]
];

export const articulosSalud = [
  {
    id: 1,
    categoria: "Pediatría",
    fecha: "12 Nov 2026",
    titulo: "Fiebre en niños: ¿Cuándo debemos preocuparnos?",
    resumen:
      "La fiebre en los niños es una respuesta natural del organismo ante infecciones u otros procesos que activan el sistema inmunológico...",
    img: "/img/blog-1.jpeg"
  },
  {
    id: 2,
    categoria: "Pediatría",
    fecha: "12 Nov 2026",
    titulo: "Principales señales de anemia en niños y cómo tratarla",
    resumen:
      "La anemia en niños es una condición que se presenta cuando la concentración de hemoglobina en la sangre está por debajo de los valores esperados...",
    img: "/img/blog-2.jpeg"
  },
  {
    id: 3,
    categoria: "Otros Salud",
    fecha: "29 Oct 2026",
    titulo: "Conoce los beneficios de contar con una Unidad de Ecocardiografía Avanzada",
    resumen:
      "La ecocardiografía avanzada permite completar el diagnóstico cardíaco mediante técnicas especializadas que proporcionan información anatómica...",
    img: "/img/blog-3.jpeg"
  }
];

export const doctoresBackup = [
  {
    id: 1,
    nombre: "Dra. Elena Mendoza",
    especialidad: "Maternidad",
    sede: "Sede San Isidro",
    cmp: "045821",
    validacionWeb: true,
    horas: ["09:00 AM", "11:30 AM", "04:00 PM"]
  },
  {
    id: 2,
    nombre: "Dr. Carlos Paredes",
    especialidad: "Pediatría",
    sede: "Sede Plaza Lima Sur",
    cmp: "051934",
    validacionWeb: true,
    horas: ["10:00 AM", "01:00 PM", "05:30 PM"]
  },
  {
    id: 3,
    nombre: "Dra. Valeria Quispe",
    especialidad: "Dermatología",
    sede: "Sede San Isidro",
    cmp: "060112",
    validacionWeb: false,
    horas: ["08:30 AM", "12:00 PM", "03:30 PM"]
  },
  {
    id: 4,
    nombre: "Dr. Martín Salazar",
    especialidad: "Cardiología",
    sede: "Sede Plaza Lima Sur",
    cmp: "048770",
    validacionWeb: true,
    horas: ["09:30 AM", "02:00 PM", "06:00 PM"]
  }
];