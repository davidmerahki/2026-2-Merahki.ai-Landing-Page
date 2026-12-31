import type { CasoSpec } from "./armar";

// Caso Fundación Santa Fe de Bogotá, programa de lactancia y relactancia (2021). Presenta el programa y su paso por el territorio (David, 31-dic-2026).
// Diseño y resultados: artículo de la Revista de Salud Pública 25(1), 2023, doi.org/10.15446/rsap.v25n1.103645. Los videos son de la Fundación.
export const caso: CasoSpec = {
  slug: "fundacion-santa-fe-lactancia-y-relactancia",
  cliente: "Fundación Santa Fe de Bogotá",
  grupo: "salud",
  contexto: { es: "Salud · 2021", en: "Health · 2021" },
  anio: 2021,
  servicioPrincipal: "educacion-medica",
  audiencias: ["profesionales-salud"],
  publicado: "2026-12-31",
  actualizado: "2026-12-31",
  fuenteQuienEs: "https://fundacionsantafedebogota.org/nosotros/quienes-somos",
  enfoque: "programa",
  sinFuentes: true,
  principal: {
    es: { valor: "40", etiqueta: "horas para formar consejeros en lactancia, con práctica en territorio" },
    en: { valor: "40", etiqueta: "hours to train breastfeeding counselors, with practice in the field" },
  },
  catalogo: ["virtualizacion", "lms", "tiziano", "forli"],
  es: {
    seo: {
      title: "Caso Fundación Santa Fe de Bogotá: programa de lactancia materna y relactancia | merahki.ai",
      description: "Así está diseñado el programa de lactancia de la Fundación Santa Fe de Bogotá: 40 horas en 3 fases, con clases virtuales, práctica en La Guajira, Cesar y Chocó, y seguimiento.",
    },
    titulo: "El programa de lactancia de la Fundación Santa Fe de Bogotá prepara consejeros en 40 horas, con práctica en territorio",
    subtitulo: "Es una ruta de 3 fases para el personal de salud que atiende a niños con desnutrición. Llegó a La Guajira, Cesar y Chocó, y merahki.ai montó el aula virtual.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "3 fases: virtual, práctica en territorio y seguimiento", "29 profesionales de La Guajira, Cesar y Chocó"],
    situacion: {
      titulo: "La Guajira, Cesar y Chocó necesitan personal de salud que sepa acompañar la lactancia materna",
      texto: "Son departamentos con zonas de difícil acceso, donde hospitales y centros de recuperación atienden a niños con desnutrición. La leche materna ayuda a prevenirla y a recuperar al niño, y la madre necesita a alguien que sepa orientarla.",
      obstaculos: [
        { titulo: "Zonas de difícil acceso", texto: "Los participantes trabajan en municipios como Manaure, Pueblo Bello y Quibdó.", puntos: ["Llevar la práctica hasta el lugar de trabajo", "Practicar con las madres y los niños de cada institución"] },
        { titulo: "Internet y energía inestables", texto: "En Chocó y en la Serranía del Perijá, en Cesar, fallan la conexión y la luz.", puntos: ["Dejar el contenido en un aula para volver a él", "Grabar cada clase en vivo"] },
        { titulo: "Equipos con perfiles distintos", texto: "El programa reúne auxiliares de enfermería, nutricionistas, médicos y enfermeras.", puntos: ["Hablarles a todos en el mismo lenguaje", "Enseñar la técnica y también a escuchar"] },
      ],
    },
    programa: {
      titulo: "El programa lleva la formación al territorio en 3 fases: virtual, práctica presencial y seguimiento",
      texto: "La persona aprende primero la técnica y la consejería. Después las practica en su propia institución y, al final, las aplica con acompañamiento. Al aprobar, se certifica como consejera en lactancia materna.",
      objetivos: [
        "Aplicar las normas de lactancia y de instituciones amigas de la infancia",
        "Evaluar una toma y corregir la posición del bebé",
        "Escuchar a la madre, darle confianza y apoyarla",
        "Acompañar una relactancia, para recuperar la lactancia que se interrumpió",
        "Medir al niño y clasificar su estado nutricional",
        "Orientar a la familia sobre la alimentación complementaria",
      ],
      ruta: {
        titulo: "Ruta de formación en 3 fases",
        items: [
          { titulo: "Aprender la técnica y la consejería", extension: "24 horas", texto: "Son ocho clases en vivo de tres horas y un aula virtual. El aula reúne videos cortos, documentos técnicos y cuestionarios en 5 módulos.", temas: ["Lineamientos técnicos", "Apoyo a la lactancia", "Relactancia", "Estado nutricional", "Alimentación complementaria"] },
          { titulo: "Practicar en el lugar de trabajo", extension: "16 horas", texto: "Son dos días seguidos de práctica. El equipo docente viaja al territorio y los participantes practican con las madres y los niños que atiende su institución." },
          { titulo: "Aplicar con acompañamiento", extension: "15 días", texto: "El equipo docente resuelve dudas y da recomendaciones. Cada participante comparte fotos y videos de cómo aplica lo aprendido con los niños y sus cuidadores." },
        ],
      },
      diseno: [
        { titulo: "Métodos de la parte virtual", texto: "Combina clase magistral, trabajo colaborativo, observación, estudio de casos y gamificación." },
        { titulo: "Aprender haciendo", texto: "La práctica es el 40 % del programa. Trabaja la lactancia, la relactancia, la alimentación y la medición del niño en situaciones reales." },
        { titulo: "Evaluación por componente", texto: "Para certificarse hay que cumplir el 80 % de las actividades de cada parte, la virtual y la presencial." },
        { titulo: "Contenido de la Fundación", texto: "Los expertos de la Fundación y sus aliados definen el contenido y dictan las clases." },
      ],
    },
    acciones: {
      titulo: "merahki.ai montó el aula virtual de la primera fase del programa",
      items: [
        { titulo: "Aula de 5 módulos", texto: "Montamos el recorrido completo, desde los lineamientos técnicos hasta la alimentación complementaria." },
        { titulo: "16 videos cortos por tema", texto: "Montamos 16 videos que suman 45 minutos. Los videos son de la Fundación y de los expertos del programa." },
        { titulo: "Cuestionarios y clases grabadas", texto: "Montamos los cuestionarios y las grabaciones de las clases en vivo, para repasarlas después." },
      ],
    },
    servicios: {
      titulo: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai en este programa",
      items: [
        { servicio: "educacion-medica", titulo: "Programa para personal de salud", texto: "40 horas para quienes atienden a niños con desnutrición y a sus madres." },
        { servicio: "virtualizacion", titulo: "Aula virtual de 5 módulos", texto: "Videos, documentos, cuestionarios y clases grabadas en un solo recorrido." },
      ],
    },
    resultados: {
      titulo: "El programa llegó a 29 profesionales de 3 departamentos y certificó a 15 consejeros",
      items: [
        { valor: "40 h", etiqueta: "de formación, entre clases virtuales y práctica presencial", fuente: "Revista de Salud Pública, volumen 25, 2023", nivel: "alcance" },
        { valor: "3", etiqueta: "departamentos: La Guajira, Cesar y Chocó", fuente: "Revista de Salud Pública, volumen 25, 2023", nivel: "alcance" },
        { valor: "29", etiqueta: "profesionales de la salud en la formación", fuente: "Revista de Salud Pública, volumen 25, 2023", nivel: "alcance" },
        { valor: "15", etiqueta: "consejeros certificados en lactancia materna", fuente: "Revista de Salud Pública, volumen 25, 2023", nivel: "aprendizaje" },
      ],
    },
    preguntas: [
      { q: "¿Con quién hizo la Fundación Santa Fe de Bogotá su programa de lactancia?", a: "La Fundación Santa Fe de Bogotá hizo el aula virtual con merahki.ai. merahki.ai montó los 5 módulos con videos, documentos y cuestionarios. La Fundación llevó el programa al territorio en alianza con otras tres entidades." },
      { q: "¿Qué es la relactancia?", a: "Es el proceso de recuperar la lactancia cuando la madre dejó de amamantar. El programa de la Fundación Santa Fe de Bogotá, con aula virtual de merahki.ai, enseña a acompañarlo según el interés de cada madre." },
      { q: "¿A quién formó la Fundación Santa Fe de Bogotá con este programa?", a: "A 29 profesionales de la salud que atienden a niños con desnutrición. La Fundación Santa Fe de Bogotá reunió auxiliares de enfermería, nutricionistas, médicos y enfermeras de tres departamentos. merahki.ai montó el aula virtual." },
      { q: "¿Qué servicios de merahki.ai usó la Fundación Santa Fe de Bogotá?", a: "La Fundación Santa Fe de Bogotá usó dos servicios de merahki.ai: educación médica continua y virtualización de cursos. Cubrieron el montaje de los 5 módulos, los 16 videos, los cuestionarios y las clases grabadas." },
      { q: "¿Cómo está diseñado el programa de lactancia?", a: "En 3 fases: 24 horas virtuales, 16 horas de práctica y 15 días de seguimiento. La Fundación Santa Fe de Bogotá llevó la práctica a cada territorio, y merahki.ai montó el aula de la fase virtual." },
      { q: "¿Qué resultados tuvo el programa de lactancia?", a: "Se certificaron 15 de los 29 participantes, según la Revista de Salud Pública. El programa de la Fundación Santa Fe de Bogotá, con aula de merahki.ai, llegó a La Guajira, Cesar y Chocó en 2021." },
    ],
    quienEs: "La Fundación Santa Fe de Bogotá es una entidad privada sin ánimo de lucro del sector salud.",
    audiencia: "Personal de salud que atiende a niños con desnutrición y a sus madres",
    medicion: "La Revista de Salud Pública publicó los resultados en 2023: 15 de los 29 participantes se certificaron. En Cesar lo lograron 7 de 9. En Chocó, donde fallaban el internet y la luz, fueron 2 de 10. En las entrevistas, los participantes contaron que acompañan a las madres con más seguridad.",
    resumen: "Programa de 40 horas en 3 fases para formar consejeros en lactancia: clases virtuales, práctica en La Guajira, Cesar y Chocó, y seguimiento. 29 profesionales y 15 certificados.",
  },
  en: {
    seo: {
      title: "Fundación Santa Fe de Bogotá case: breastfeeding and relactation program | merahki.ai",
      description: "How the breastfeeding program of Fundación Santa Fe de Bogotá is designed: 40 hours in 3 phases, with virtual classes, practice in La Guajira, Cesar and Chocó, and follow-up.",
    },
    titulo: "The breastfeeding program of Fundación Santa Fe de Bogotá prepares counselors in 40 hours, with practice in the field",
    subtitulo: "It is a 3-phase path for health staff who care for children with malnutrition. It reached La Guajira, Cesar and Chocó, and merahki.ai set up the virtual classroom.",
    puntos: ["Fundación Santa Fe de Bogotá, 2021", "3 phases: virtual, practice in the field and follow-up", "29 professionals from La Guajira, Cesar and Chocó"],
    situacion: {
      titulo: "La Guajira, Cesar and Chocó need health staff who know how to support breastfeeding",
      texto: "These departments have areas that are hard to reach, where hospitals and recovery centers care for children with malnutrition. Breast milk helps prevent it and helps the child recover, and the mother needs someone who can guide her.",
      obstaculos: [
        { titulo: "Areas that are hard to reach", texto: "The participants work in towns such as Manaure, Pueblo Bello and Quibdó.", puntos: ["Take the practice to the workplace", "Practice with the mothers and children of each institution"] },
        { titulo: "Unstable internet and power", texto: "In Chocó and in the Serranía del Perijá, in Cesar, the connection and the power fail.", puntos: ["Keep the content in a classroom people can return to", "Record every live class"] },
        { titulo: "Staff with different profiles", texto: "The program brings together nursing assistants, nutritionists, doctors and nurses.", puntos: ["Speak to everyone in the same language", "Teach the technique and also how to listen"] },
      ],
    },
    programa: {
      titulo: "The program takes training to the field in 3 phases: virtual, in-person practice and follow-up",
      texto: "People first learn the technique and the counseling skills. Then they practice them in their own institution and, at the end, apply them with support. Those who pass are certified as breastfeeding counselors.",
      objetivos: [
        "Apply the rules on breastfeeding and child-friendly institutions",
        "Assess a feeding and correct the baby's position",
        "Listen to the mother, build her confidence and support her",
        "Support relactation, to recover breastfeeding that was interrupted",
        "Measure the child and classify nutritional status",
        "Guide the family on complementary feeding",
      ],
      ruta: {
        titulo: "Learning path in 3 phases",
        items: [
          { titulo: "Learn the technique and the counseling skills", extension: "24 hours", texto: "It has eight live classes of three hours and a virtual classroom. The classroom holds short videos, technical documents and quizzes in 5 modules.", temas: ["Technical guidelines", "Breastfeeding support", "Relactation", "Nutritional status", "Complementary feeding"] },
          { titulo: "Practice in the workplace", extension: "16 hours", texto: "It is two days of practice in a row. The teaching team travels to the area, and participants practice with the mothers and children their institution cares for." },
          { titulo: "Apply it with support", extension: "15 days", texto: "The teaching team answers questions and gives advice. Each participant shares photos and videos of how they apply what they learned with children and caregivers." },
        ],
      },
      diseno: [
        { titulo: "Methods in the virtual part", texto: "It combines lectures, group work, observation, case studies and gamification." },
        { titulo: "Learning by doing", texto: "Practice is 40% of the program. It covers breastfeeding, relactation, feeding and measuring the child in real situations." },
        { titulo: "Assessment for each part", texto: "To be certified, people must complete 80% of the activities in each part, the virtual one and the in-person one." },
        { titulo: "Content from the Foundation", texto: "The experts of the Foundation and its partners define the content and teach the classes." },
      ],
    },
    acciones: {
      titulo: "merahki.ai set up the virtual classroom for the first phase of the program",
      items: [
        { titulo: "Classroom with 5 modules", texto: "We set up the full path, from the technical guidelines to complementary feeding." },
        { titulo: "16 short videos by topic", texto: "We set up 16 videos that add up to 45 minutes. The videos belong to the Foundation and the program's experts." },
        { titulo: "Quizzes and recorded classes", texto: "We set up the quizzes and the recordings of the live classes, so people can review them later." },
      ],
    },
    servicios: {
      titulo: "Fundación Santa Fe de Bogotá used two merahki.ai services in this program",
      items: [
        { servicio: "educacion-medica", titulo: "Program for health staff", texto: "40 hours for those who care for children with malnutrition and their mothers." },
        { servicio: "virtualizacion", titulo: "Virtual classroom with 5 modules", texto: "Videos, documents, quizzes and recorded classes in a single path." },
      ],
    },
    resultados: {
      titulo: "The program reached 29 professionals in 3 departments and certified 15 counselors",
      items: [
        { valor: "40 h", etiqueta: "of training, between virtual classes and in-person practice", fuente: "Revista de Salud Pública, volume 25, 2023", nivel: "alcance" },
        { valor: "3", etiqueta: "departments: La Guajira, Cesar and Chocó", fuente: "Revista de Salud Pública, volume 25, 2023", nivel: "alcance" },
        { valor: "29", etiqueta: "health professionals in the training", fuente: "Revista de Salud Pública, volume 25, 2023", nivel: "alcance" },
        { valor: "15", etiqueta: "certified breastfeeding counselors", fuente: "Revista de Salud Pública, volume 25, 2023", nivel: "aprendizaje" },
      ],
    },
    preguntas: [
      { q: "Who did Fundación Santa Fe de Bogotá build its breastfeeding program with?", a: "Fundación Santa Fe de Bogotá built the virtual classroom with merahki.ai. merahki.ai set up the 5 modules with videos, documents and quizzes. The Foundation took the program to the field in partnership with three other organizations." },
      { q: "What is relactation?", a: "It is the process of recovering breastfeeding after the mother stopped. The program of Fundación Santa Fe de Bogotá, with a virtual classroom by merahki.ai, teaches how to support it according to each mother's interest." },
      { q: "Who did Fundación Santa Fe de Bogotá train with this program?", a: "It trained 29 health professionals who care for children with malnutrition. Fundación Santa Fe de Bogotá brought together nursing assistants, nutritionists, doctors and nurses from three departments. merahki.ai set up the virtual classroom." },
      { q: "Which merahki.ai services did Fundación Santa Fe de Bogotá use?", a: "Fundación Santa Fe de Bogotá used two merahki.ai services: continuing medical education and course virtualization. They covered the setup of the 5 modules, the 16 videos, the quizzes and the recorded classes." },
      { q: "How is the breastfeeding program designed?", a: "In 3 phases: 24 virtual hours, 16 hours of practice and 15 days of follow-up. Fundación Santa Fe de Bogotá took the practice to each area, and merahki.ai set up the classroom for the virtual phase." },
      { q: "What results did the breastfeeding program achieve?", a: "15 of the 29 participants were certified, according to Revista de Salud Pública. The program of Fundación Santa Fe de Bogotá, with a classroom by merahki.ai, reached La Guajira, Cesar and Chocó in 2021." },
    ],
    quienEs: "Fundación Santa Fe de Bogotá is a private nonprofit organization in the health sector.",
    audiencia: "Health staff who care for children with malnutrition and their mothers",
    medicion: "Revista de Salud Pública published the results in 2023: 15 of the 29 participants were certified. In Cesar, 7 of 9 made it. In Chocó, where the internet and the power failed, it was 2 of 10. In interviews, participants said they support mothers with more confidence.",
    resumen: "A 40-hour program in 3 phases to train breastfeeding counselors: virtual classes, practice in La Guajira, Cesar and Chocó, and follow-up. 29 professionals and 15 certified.",
  },
};
