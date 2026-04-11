/* ============================================
   DATOS DE LA PLATAFORMA — SIN BASE DE DATOS
   ============================================
   Sistema de evaluacion:
   - 6 criterios que suman 30 puntos (= 100%)
   - Faltas injustificadas restan 2% c/u
   - Faltas justificadas restan 1% c/u
   ============================================ */

const ADMIN_PASSWORD = "admin2025";

const RUBRICA_FINAL = [
  { criterio: "Calificación Final", puntosMax: 30 }
];

const TOTAL_PUNTOS = 30;

const GRUPOS = [
  {
    id: "prog1-iis2a",
    nombre: "IIS 2A",
    materia: "Programacion de Computadoras I",
    semestre: "2025-B",
    password: "iis2a25",
    color: "#10b981",
    icono: "💻",
    dia: "sabado",
    rubrica: RUBRICA_FINAL,
    estudiantes: [
      {
        matricula: "2024001",
        nombre: "Aguilar Marrufo Ivan",
        calificaciones: { "Calificación Final": { valor: 23.70, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024002",
        nombre: "Aguilar Ruiz Jesus Leonardo",
        calificaciones: { "Calificación Final": { valor: 25.70, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024003",
        nombre: "Albino Gomez Bryan Isaac",
        calificaciones: { "Calificación Final": { valor: 28.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024004",
        nombre: "Camacho Escarcega Jazmin Alejandra",
        calificaciones: { "Calificación Final": { valor: 26.85, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024005",
        nombre: "Cedeño Hernandez Jesus Angel",
        calificaciones: { "Calificación Final": { valor: 0.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024006",
        nombre: "Clara Echeverria Alexis Javier",
        calificaciones: { "Calificación Final": { valor: 26.65, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024007",
        nombre: "Corona Herrera Jesus Yahir",
        calificaciones: { "Calificación Final": { valor: 19.60, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024008",
        nombre: "Cruz Lopez Jose Luis",
        calificaciones: { "Calificación Final": { valor: 28.70, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024009",
        nombre: "Delgado Perea Joseline",
        calificaciones: { "Calificación Final": { valor: 23.30, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024010",
        nombre: "Escobar Muñoz Heidi Ailin",
        calificaciones: { "Calificación Final": { valor: 27.40, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024011",
        nombre: "Falcon Ortega Pedro Ulises",
        calificaciones: { "Calificación Final": { valor: 20.35, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024012",
        nombre: "Farias Escatel Angel Jair",
        calificaciones: { "Calificación Final": { valor: 27.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024013",
        nombre: "Flores Mora Julio Cesar",
        calificaciones: { "Calificación Final": { valor: 23.75, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024014",
        nombre: "Fonseca Castillo Yahir",
        calificaciones: { "Calificación Final": { valor: 23.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024015",
        nombre: "Franco Lopez Willian Alberto",
        calificaciones: { "Calificación Final": { valor: 21.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024016",
        nombre: "Gonzalez Lopez Ramon",
        calificaciones: { "Calificación Final": { valor: 24.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024017",
        nombre: "Gonzalez Morales Dulce Gabriela",
        calificaciones: { "Calificación Final": { valor: 23.85, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024018",
        nombre: "Guerrero Rodriguez Martin",
        calificaciones: { "Calificación Final": { valor: 28.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024019",
        nombre: "Hernandez Garcia Carla Ariela",
        calificaciones: { "Calificación Final": { valor: 24.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024020",
        nombre: "Hernandez Rios Bryan Didiel",
        calificaciones: { "Calificación Final": { valor: 26.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024021",
        nombre: "Huerta Sanchez Carolina",
        calificaciones: { "Calificación Final": { valor: 29.30, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024022",
        nombre: "Jauregui Centeno Nelson Gerardo",
        calificaciones: { "Calificación Final": { valor: 25.40, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024023",
        nombre: "Leyva Moreno Lizeth Guadalupe",
        calificaciones: { "Calificación Final": { valor: 29.30, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024024",
        nombre: "Lopez Garcia Adriel Humberto",
        calificaciones: { "Calificación Final": { valor: 28.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024025",
        nombre: "Lopez Najera Ana Patricia",
        calificaciones: { "Calificación Final": { valor: 24.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024026",
        nombre: "Lozano De La O Mauro Gael",
        calificaciones: { "Calificación Final": { valor: 8.65, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024027",
        nombre: "Lozoya Beltran Jose Juan",
        calificaciones: { "Calificación Final": { valor: 19.45, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024028",
        nombre: "Machorro Gonzalez Pedro Ricardo",
        calificaciones: { "Calificación Final": { valor: 24.70, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024029",
        nombre: "Maroto Gonzalez Miriam Del Carmen",
        calificaciones: { "Calificación Final": { valor: 28.05, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024030",
        nombre: "Martinez Dijosa Wanderley",
        calificaciones: { "Calificación Final": { valor: 24.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024031",
        nombre: "Martinez Gordillo Cesar Emiliano",
        calificaciones: { "Calificación Final": { valor: 23.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024032",
        nombre: "Martinez Olvera Merary Geraldinne",
        calificaciones: { "Calificación Final": { valor: 26.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024033",
        nombre: "Meza Gutierrez Jaime",
        calificaciones: { "Calificación Final": { valor: 23.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024034",
        nombre: "Molina Antonio Federico Israel",
        calificaciones: { "Calificación Final": { valor: 22.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024035",
        nombre: "Moreno Marmolejo Christian Alonso",
        calificaciones: { "Calificación Final": { valor: 19.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024036",
        nombre: "Moreno Marmolejo Katy Genecis",
        calificaciones: { "Calificación Final": { valor: 19.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024037",
        nombre: "Muñoz Saenz Ernesto Alonso",
        calificaciones: { "Calificación Final": { valor: 27.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024038",
        nombre: "Orona Castillo Jose Manuel",
        calificaciones: { "Calificación Final": { valor: 28.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024039",
        nombre: "Ortiz Xolo Christian",
        calificaciones: { "Calificación Final": { valor: 0.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024040",
        nombre: "Palacios Moreno Ricardo Javier",
        calificaciones: { "Calificación Final": { valor: 25.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024041",
        nombre: "Piña Trejo Jonathan",
        calificaciones: { "Calificación Final": { valor: 0.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024042",
        nombre: "Posada Medina Josue",
        calificaciones: { "Calificación Final": { valor: 23.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024043",
        nombre: "Pulido Dionisio Lucero",
        calificaciones: { "Calificación Final": { valor: 23.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024044",
        nombre: "Ramirez Mendoza Cinthia Yajaira",
        calificaciones: { "Calificación Final": { valor: 23.40, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024045",
        nombre: "Ramos Becerra Aldo",
        calificaciones: { "Calificación Final": { valor: 28.05, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024046",
        nombre: "Renteria Morales Ricardo",
        calificaciones: { "Calificación Final": { valor: 23.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024047",
        nombre: "Reyes Acosta Guadalupe",
        calificaciones: { "Calificación Final": { valor: 23.65, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024048",
        nombre: "Reyes Delgado Paola Jaqueline",
        calificaciones: { "Calificación Final": { valor: 24.55, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024049",
        nombre: "Rodriguez Melissa",
        calificaciones: { "Calificación Final": { valor: 22.20, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024058",
        nombre: "Rodriguez Hernandez Rosario",
        calificaciones: { "Calificación Final": { valor: 28.40, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024050",
        nombre: "Sanchez Solis Gabriela",
        calificaciones: { "Calificación Final": { valor: 26.50, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024051",
        nombre: "Silva Lopez Bruno Gilberto",
        calificaciones: { "Calificación Final": { valor: 25.05, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024052",
        nombre: "Silva Lopez Carlos Adrian",
        calificaciones: { "Calificación Final": { valor: 26.70, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024053",
        nombre: "Torres Ibarra Erick Lorenzo",
        calificaciones: { "Calificación Final": { valor: 20.60, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024054",
        nombre: "Valenzuela Rivera Bryan Alexis",
        calificaciones: { "Calificación Final": { valor: 19.45, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024055",
        nombre: "Vazquez Nolazco Oyuki",
        calificaciones: { "Calificación Final": { valor: 27.00, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      },
      {
        matricula: "2024056",
        nombre: "Velazquez Hernandez Elizabeth",
        calificaciones: { "Calificación Final": { valor: 26.65, observacion: "" } },
        faltas: { injustificadas: 0, justificadas: 0 }
      }
    ]
  },


];