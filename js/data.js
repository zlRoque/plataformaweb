/* ============================================
   DATOS DE LA PLATAFORMA — SIN BASE DE DATOS
   ============================================
   Sistema de evaluacion:
   - 6 criterios que suman 30 puntos (= 100%)
   - Faltas injustificadas restan 2% c/u
   - Faltas justificadas restan 1% c/u
   ============================================ */

const ADMIN_PASSWORD = "admin2025";

// Rubrica universal — 30 puntos totales
const RUBRICA = [
  { criterio: "Proyecto 1", puntosMax: 7 },
  { criterio: "Proyecto 2", puntosMax: 7 },
  { criterio: "Actividades", puntosMax: 4 },
  { criterio: "Trabajo en Equipo", puntosMax: 4 },
  { criterio: "Pensamiento Critico", puntosMax: 4 },
  { criterio: "Resolucion de Conflictos", puntosMax: 4 }
];

const TOTAL_PUNTOS = 30;

const GRUPOS = [
  {
    id: "prog1-iis2a",
    nombre: "IIS 2A",
    materia: "Programacion de Computadoras I",
    semestre: "2025-B",
    password: "iis2a2025",
    color: "#10b981",
    icono: "💻",
    dia: "sabado",
    rubrica: RUBRICA,
    estudiantes: [
      {
        matricula: "2024001",
        nombre: "Aguilar Marrufo Ivan",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.7, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024002",
        nombre: "Aguilar Ruiz Jesus Leonardo",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024003",
        nombre: "Albino Gomez Bryan Isaac",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024004",
        nombre: "Camacho Escarcega Jazmin Alejandra",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.85, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024005",
        nombre: "Cedeño Hernandez Jesus Angel",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024006",
        nombre: "Clara Echeverria Alexis Javier",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.65, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024007",
        nombre: "Corona Herrera Jesus Yahir",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.6, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024008",
        nombre: "Cruz Lopez Jose Luis",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024009",
        nombre: "Delgado Perea Joseline",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.3, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024010",
        nombre: "Escobar Muñoz Heidi Ailin",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.8, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024011",
        nombre: "Falcon Ortega Pedro Ulises",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.35, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024012",
        nombre: "Farias Escatel Angel Jair",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 3, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024013",
        nombre: "Flores Mora Julio Cesar",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.35, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024014",
        nombre: "Fonseca Castillo Yahir",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024015",
        nombre: "Franco Lopez Willian Alberto",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024016",
        nombre: "Gonzalez Lopez Ramon",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024017",
        nombre: "Gonzalez Morales Dulce Gabriela",
        calificaciones: {
          "Proyecto 1": { valor: 4, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.95, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024018",
        nombre: "Guerrero Rodriguez Martin",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024019",
        nombre: "Hernandez Garcia Carla Ariela",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024020",
        nombre: "Hernandez Rios Bryan Didiel",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024021",
        nombre: "Huerta Sanchez Carolina",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 3.3, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024022",
        nombre: "Jauregui Centeno Nelson Gerardo",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024023",
        nombre: "Leyva Moreno Lizeth Guadalupe",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 3.3, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024024",
        nombre: "Lopez Garcia Adriel Humberto",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024025",
        nombre: "Lopez Najera Ana Patricia",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024026",
        nombre: "Lozano De La O Mauro Gael",
        calificaciones: {
          "Proyecto 1": { valor: 2, observacion: "" },
          "Proyecto 2": { valor: 2, observacion: "" },
          "Actividades": { valor: 1, observacion: "" },
          "Trabajo en Equipo": { valor: 1, observacion: "" },
          "Pensamiento Critico": { valor: 1, observacion: "" },
          "Resolucion de Conflictos": { valor: 1.65, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024027",
        nombre: "Lozoya Beltran Jose Juan",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.45, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024028",
        nombre: "Machorro Gonzalez Pedro Ricardo",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024029",
        nombre: "Maroto Gonzalez Miriam Del Carmen",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.05, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024030",
        nombre: "Martinez Dijosa Wanderley",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024031",
        nombre: "Martinez Gordillo Cesar Emiliano",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024032",
        nombre: "Martinez Olvera Merary Geraldinne",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024033",
        nombre: "Meza Gutierrez Jaime",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024034",
        nombre: "Molina Antonio Federico Israel",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024035",
        nombre: "Moreno Marmolejo Christian Alonso",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024036",
        nombre: "Moreno Marmolejo Katy Genecis",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024037",
        nombre: "Muñoz Saenz Ernesto Alonso",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 3.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024038",
        nombre: "Orona Castillo Jose Manuel",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024039",
        nombre: "Ortiz Xolo Christian",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024040",
        nombre: "Palacios Moreno Ricardo Javier",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 3.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024041",
        nombre: "Piña Trejo Jonathan",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024042",
        nombre: "Posada Medina Josue",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024043",
        nombre: "Pulido Dionisio Lucero",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024044",
        nombre: "Ramirez Mendoza Cinthia Yajaira",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024045",
        nombre: "Ramos Becerra Aldo",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.05, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024046",
        nombre: "Renteria Morales Ricardo",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024047",
        nombre: "Reyes Acosta Guadalupe",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.65, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024048",
        nombre: "Reyes Delgado Paola Jaqueline",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.55, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024049",
        nombre: "Rodriguez Melissa",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024050",
        nombre: "Sanchez Solis Gabriela",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 5, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.5, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024051",
        nombre: "Silva Lopez Bruno Gilberto",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 7, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 4, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.05, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024052",
        nombre: "Silva Lopez Carlos Adrian",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.7, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024053",
        nombre: "Torres Ibarra Erick Lorenzo",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024054",
        nombre: "Valenzuela Rivera Bryan Alexis",
        calificaciones: {
          "Proyecto 1": { valor: 5, observacion: "" },
          "Proyecto 2": { valor: 4, observacion: "" },
          "Actividades": { valor: 3, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 2, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.45, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024055",
        nombre: "Vazquez Nolazco Oyuki",
        calificaciones: {
          "Proyecto 1": { valor: null, observacion: "Calificacion aun no capturada" },
          "Proyecto 2": { valor: null, observacion: "Calificacion aun no capturada" },
          "Actividades": { valor: null, observacion: "Calificacion aun no capturada" },
          "Trabajo en Equipo": { valor: null, observacion: "Calificacion aun no capturada" },
          "Pensamiento Critico": { valor: null, observacion: "Calificacion aun no capturada" },
          "Resolucion de Conflictos": { valor: null, observacion: "Calificacion aun no capturada" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024056",
        nombre: "Velazquez Hernandez Elizabeth",
        calificaciones: {
          "Proyecto 1": { valor: 7, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 4, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2.65, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024057",
        nombre: "Pedro Ricardo Machorro Gonzalez",
        calificaciones: {
          "Proyecto 1": { valor: 6, observacion: "" },
          "Proyecto 2": { valor: 6, observacion: "" },
          "Actividades": { valor: 4, observacion: "" },
          "Trabajo en Equipo": { valor: 3, observacion: "" },
          "Pensamiento Critico": { valor: 3, observacion: "" },
          "Resolucion de Conflictos": { valor: 2, observacion: "" }
        },
        faltas: { injustificadas: 0, justificadas: 0 }
      }
    ]
  },


];