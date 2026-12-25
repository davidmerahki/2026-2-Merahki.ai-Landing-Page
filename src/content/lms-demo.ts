// Vista interactiva del LMS merahki.ai (25-dic-2026): lo que ve quien estudia y lo que ve quien administra.
// La pinta src/components/producto/DemoLms.tsx dentro de /es/lms y /lms. Personas, cursos y cifras son ficticios.
// Regla de los estados (David, 25-dic-2026): hay tres señales y con dos de tres la persona queda en riesgo.

export type Lang = "es" | "en";

/** Una persona de la cohorte de ejemplo. lecciones = terminadas, sobre LECCIONES. */
export interface Persona { id: string; nombre: string; lecciones: number; dias: number; pendientes: number; certificada?: boolean }

export const LECCIONES = 12;
/** Semana 6 de 8: a la fecha se esperan 9 de 12 lecciones. */
export const ESPERADAS = 9;
export const MAX_DIAS = 5;

export const PERSONAS: Persona[] = [
  { id: "andres", nombre: "Andrés Molina", lecciones: 5, dias: 9, pendientes: 0 },
  { id: "diego", nombre: "Diego Vargas", lecciones: 6, dias: 2, pendientes: 2 },
  { id: "valeria", nombre: "Valeria Ospina", lecciones: 9, dias: 0, pendientes: 0 },
  { id: "camila", nombre: "Camila Torres", lecciones: 9, dias: 6, pendientes: 0 },
  { id: "julian", nombre: "Julián Rojas", lecciones: 10, dias: 1, pendientes: 0 },
  { id: "natalia", nombre: "Natalia Peña", lecciones: 11, dias: 0, pendientes: 0 },
  { id: "laura", nombre: "Laura Gómez", lecciones: 12, dias: 3, pendientes: 0, certificada: true },
  { id: "samuel", nombre: "Samuel Cruz", lecciones: 12, dias: 1, pendientes: 0, certificada: true },
];

export type Estado = "riesgo" | "aldia" | "certificado";

export const senales = (p: Persona) => [p.dias > MAX_DIAS, p.lecciones < ESPERADAS, p.pendientes > 0];

export const estadoDe = (p: Persona): Estado =>
  p.certificada ? "certificado" : senales(p).filter(Boolean).length >= 2 ? "riesgo" : "aldia";

const es = {
  marco: "Vista interactiva del LMS merahki.ai con datos de ejemplo",
  ver: "Ver el LMS como",
  roles: { estudiante: "Estudiante", equipo: "Tu equipo" },
  campus: "Tu campus",
  secciones: { hoy: "Hoy", credenciales: "Credenciales", personas: "Personas", informe: "Informe" },
  curso: "Excel para análisis de datos",
  cohorte: "Cohorte 4, semana 6 de 8",
  hola: "Hola, Valeria",
  sigue: "Lo que sigue",
  avance: (n: number) => `Llevas ${n} de ${LECCIONES} lecciones`,
  alDia: "Vas al día",
  semana: "Tu semana",
  tareas: [
    { titulo: "Lección 10: tablas dinámicas", detalle: "Video de 8 minutos con una pregunta", boton: "Continuar", lista: "Terminada" },
    { titulo: "Práctica: resume las ventas del mes", detalle: "20 minutos, con tu propio archivo", boton: "Marcar como entregada", lista: "Entregada" },
    { titulo: "Sesión en vivo con tu docente", detalle: "Jueves, 6:00 p. m.", boton: "Confirmar asistencia", lista: "Asistencia confirmada para el jueves, 6:00 p. m." },
  ],
  terminaste: "Terminaste tu semana",
  terminasteTexto: "La próxima lección se abre el lunes.",
  volver: "Volver a Hoy",
  pausa: "El video se detiene aquí para una pregunta",
  pregunta: "Tienes 5.000 ventas en una hoja. ¿Qué usas para sumarlas por ciudad?",
  opciones: ["Una tabla dinámica", "Un filtro por color", "Un comentario en cada celda"],
  correcto: "Correcto. Terminaste la lección 10.",
  incorrecto: "Todavía no. Piensa en la herramienta que agrupa y suma, e intenta otra vez.",
  credencial: { titulo: "Uso responsable de la inteligencia artificial", estado: "Emitida con POK", certifica: "Certifica que Valeria:", competencias: ["Reconoce qué datos no debe compartir", "Verifica una respuesta antes de usarla", "Explica cuándo usó IA en su trabajo"] },
  enCamino: (n: number) => `Te ${n === 1 ? "falta 1 lección" : `faltan ${n} lecciones`} y la evaluación final`,
  ayuda: (n: number) => (n === 1 ? "1 persona necesita ayuda hoy" : `${n} personas necesitan ayuda hoy`),
  nadie: "Ya le escribiste a todas las personas en riesgo",
  filtros: { todas: "Todas", riesgo: "En riesgo", aldia: "Al día", certificado: "Certificadas" },
  estados: { riesgo: "En riesgo", aldia: "Al día", certificado: "Certificado" },
  esperado: "La línea marca el avance esperado a hoy: 75 %",
  abrir: (n: string) => `Ver la ficha de ${n}`,
  lista: "Volver a la lista",
  elige: "Elige una persona para ver cómo va.",
  porcentaje: (n: number) => `${n} %`,
  porque: (n: number) => `${n} de 3 señales`,
  senales: ["Días sin entrar", "Avance del curso", "Evaluaciones sin entregar"],
  detalle: [(p: Persona) => `${p.dias} (máximo ${MAX_DIAS})`, (p: Persona) => `${pct(p)} % (esperado 75 %)`, (p: Persona) => `${p.pendientes}`],
  veredicto: { riesgo: "Con dos señales o más, la persona queda en riesgo.", aldia: "Con menos de dos señales, la persona sigue al día.", certificado: "Aprobó el curso y ya tiene su credencial verificable con POK." },
  mensaje: "Mensaje sugerido. Puedes cambiarlo antes de enviarlo.",
  textoMensaje: (n: string, faltan: number) => `Hola, ${n}. Con ${faltan} lecciones quedas al día. La siguiente toma 8 minutos. ¿Te ayudamos con algo?`,
  enviar: "Enviar recordatorio",
  enviado: "Recordatorio enviado",
  enviadoTexto: "En esta vista de ejemplo no sale ningún mensaje real.",
  escrita: "Ya le escribiste",
  informe: {
    titulo: "Informe de la semana 6",
    resumen: (r: number, e: number) => `${r === 1 ? "1 persona está" : `${r} personas están`} en riesgo y ${e === 0 ? "todavía no le has escrito a ninguna" : e === r ? "ya les escribiste a todas" : `ya le escribiste a ${e}`}.`,
    filas: ["Entraron esta semana", "Van al día", "Están en riesgo", "Tienen su credencial con POK"],
    de: (n: number, total: number) => `${n} de ${total}`,
    quienes: "Quiénes están en riesgo",
    sinEscribir: "Falta escribirle",
    ver: "Ver las personas en riesgo",
  },
  fin: { titulo: "Así se ve una semana con el LMS merahki.ai", texto: "Valeria supo qué seguía, y tu equipo supo a quién ayudar y por qué.", informe: "Ver el informe semanal" },
  pistas: {
    continuar: "Empieza aquí: haz clic en «Continuar».",
    responder: "Elige una respuesta.",
    cambiar: "Ahora mira lo mismo desde tu equipo.",
    persona: "Andrés está en riesgo. Abre su ficha.",
    enviar: "Lee por qué y envía el recordatorio.",
  },
  paso: (n: number) => `Paso ${n} de 5`,
  ocultar: "Ocultar las sugerencias",
  mostrar: "Mostrar las sugerencias",
  irEquipo: "Ver lo que ve tu equipo",
  reiniciar: "Empezar de nuevo",
};

const en: typeof es = {
  marco: "Interactive view of the merahki.ai LMS with sample data",
  ver: "See the LMS as",
  roles: { estudiante: "Student", equipo: "Your team" },
  campus: "Your campus",
  secciones: { hoy: "Today", credenciales: "Credentials", personas: "People", informe: "Report" },
  curso: "Excel for data analysis",
  cohorte: "Cohort 4, week 6 of 8",
  hola: "Hi, Valeria",
  sigue: "What's next",
  avance: (n) => `You have finished ${n} of ${LECCIONES} lessons`,
  alDia: "You are on track",
  semana: "Your week",
  tareas: [
    { titulo: "Lesson 10: pivot tables", detalle: "8-minute video with one question", boton: "Continue", lista: "Finished" },
    { titulo: "Practice: summarize the month's sales", detalle: "20 minutes, with your own file", boton: "Mark as submitted", lista: "Submitted" },
    { titulo: "Live session with your instructor", detalle: "Thursday, 6:00 p.m.", boton: "Confirm attendance", lista: "Attendance confirmed for Thursday, 6:00 p.m." },
  ],
  terminaste: "You finished your week",
  terminasteTexto: "The next lesson opens on Monday.",
  volver: "Back to Today",
  pausa: "The video stops here for a question",
  pregunta: "You have 5,000 sales in a sheet. What do you use to add them up by city?",
  opciones: ["A pivot table", "A color filter", "A comment in each cell"],
  correcto: "Correct. You finished lesson 10.",
  incorrecto: "Not yet. Think of the tool that groups and adds, and try again.",
  credencial: { titulo: "Responsible use of artificial intelligence", estado: "Issued with POK", certifica: "It certifies that Valeria:", competencias: ["Knows which data not to share", "Checks an answer before using it", "Explains when AI was used at work"] },
  enCamino: (n) => `${n === 1 ? "1 lesson" : `${n} lessons`} and the final assessment to go`,
  ayuda: (n) => (n === 1 ? "1 person needs help today" : `${n} people need help today`),
  nadie: "You have written to everyone at risk",
  filtros: { todas: "All", riesgo: "At risk", aldia: "On track", certificado: "Certified" },
  estados: { riesgo: "At risk", aldia: "On track", certificado: "Certified" },
  esperado: "The line marks the progress expected by today: 75%",
  abrir: (n) => `See ${n}'s record`,
  lista: "Back to the list",
  elige: "Choose a person to see how they are doing.",
  porcentaje: (n) => `${n}%`,
  porque: (n) => `${n} of 3 signals`,
  senales: ["Days since last visit", "Course progress", "Assessments not submitted"],
  detalle: [(p) => `${p.dias} (maximum ${MAX_DIAS})`, (p) => `${pct(p)}% (75% expected)`, (p) => `${p.pendientes}`],
  veredicto: { riesgo: "With two or more signals, the person is at risk.", aldia: "With fewer than two signals, the person is still on track.", certificado: "Passed the course and already has a verifiable credential with POK." },
  mensaje: "Suggested message. You can edit it before sending.",
  textoMensaje: (n, faltan) => `Hi, ${n}. ${faltan} lessons will get you back on track. The next one takes 8 minutes. Can we help you with anything?`,
  enviar: "Send reminder",
  enviado: "Reminder sent",
  enviadoTexto: "This is a sample view, so no real message goes out.",
  escrita: "Already contacted",
  informe: {
    titulo: "Week 6 report",
    resumen: (r, e) => `${r === 1 ? "1 person is" : `${r} people are`} at risk and ${e === 0 ? "you have not written to any of them yet" : e === r ? "you have written to all of them" : `you have written to ${e}`}.`,
    filas: ["Came in this week", "Are on track", "Are at risk", "Have their credential with POK"],
    de: (n, total) => `${n} of ${total}`,
    quienes: "Who is at risk",
    sinEscribir: "Not contacted yet",
    ver: "See the people at risk",
  },
  fin: { titulo: "This is what a week looks like with the merahki.ai LMS", texto: "Valeria knew what was next, and your team knew who to help and why.", informe: "See the weekly report" },
  pistas: {
    continuar: "Start here: click “Continue”.",
    responder: "Choose an answer.",
    cambiar: "Now see the same thing from your team's side.",
    persona: "Andrés is at risk. Open the record.",
    enviar: "Read why and send the reminder.",
  },
  paso: (n) => `Step ${n} of 5`,
  ocultar: "Hide the suggestions",
  mostrar: "Show the suggestions",
  irEquipo: "See what your team sees",
  reiniciar: "Start over",
};

export const pct = (p: Persona) => Math.round((p.lecciones / LECCIONES) * 100);

export const TEXTOS = { es, en };
