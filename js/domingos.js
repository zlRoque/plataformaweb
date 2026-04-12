// ================================================
// DOMINGOS.JS - Grupos de Domingo
// Formato simplificado para carga rapida
// ================================================

const RUBRICA_DOMINGOS = [
  { criterio: "Calificación Final", puntosMax: 30 }
];

function agregarGrupoDomingo(id, nombre, materia, password, alumnos) {
  const estudiantes = alumnos.map((alumno, index) => {
    return {
      matricula: (2025000 + index + 1).toString(),
      nombre: alumno.n,
      calificaciones: { "Calificación Final": { valor: alumno.v, observacion: "" } },
      faltas: { injustificadas: 0, justificadas: 0 }
    };
  });

  GRUPOS.push({
    id: id,
    nombre: nombre,
    materia: materia,
    semestre: "2025-B",
    password: password,
    color: "#8b5cf6",
    icono: "📅",
    dia: "domingo",
    rubrica: RUBRICA_DOMINGOS,
    estudiantes: estudiantes
  });
}

// ------------------------------------------------
// GRUPO: LLA/IGE 1C
// ------------------------------------------------
agregarGrupoDomingo("dom1-lla-ige1c", "LLA/IGE 1C", "Computacion Basica", "lla1c25", [
  { n: "ACOSTA CRUZ SERGIO DAVID", v: 23.4 },
  { n: "ALEMAN PEREIRA SILMAR DANIEL", v: 27.8 },
  { n: "AVILA CHAVARRIA GABRIELA", v: 21.7 },
  { n: "BENITEZ DURAN JOSE EDUARDO", v: 27.8 },
  { n: "BORREGO LICON MIGUEL ANTONIO", v: 0.0 },
  { n: "CABRAL SOLORZANO ANA KEREN", v: 23.4 },
  { n: "CARDONA VILLEGAS KIMBERLY AIMEE", v: 0.0 },
  { n: "CARRILLO CID RUBI ESMERALDA", v: 29.0 },
  { n: "CASSIO RODELO OMAR EDUARDO", v: 28.2 },
  { n: "CELIS SANTANA AMERICA VIOLET", v: 26.9 },
  { n: "CHAVIRA TERRAZAS MIGUEL ANGEL", v: 23.4 },
  { n: "CRUZ MIGUEL LUIS ARIEL", v: 28.5 },
  { n: "DE LA CRUZ TAPIA GERARD", v: 0.0 },
  { n: "DE LA CRUZ TENA XIMENA", v: 0.0 },
  { n: "DEL REAL MORQUECHO ANA PAOLA", v: 28.5 },
  { n: "GERMEZ PALACIOS VICTOR MANUEL", v: 27.8 },
  { n: "GONZALEZ GARCIA OMAR", v: 24.1 },
  { n: "GONZALEZ TREJO FERNANDA GUADALUPE", v: 23.4 },
  { n: "GUERRA CASTRO BRANDON", v: 24.6 },
  { n: "HERNANDEZ VILLEGAS AMERICA RUBI", v: 23.4 },
  { n: "HINOJOZA HERNANDEZ INGRID BRIGETTE", v: 23.4 },
  { n: "HIPOLITO GOMEZ LEYDI GUADALUPE", v: 27.8 },
  { n: "LEON SANTOS IRAN EDUARDO", v: 0.0 },
  { n: "LOPEZ CARDIEL JESUS IVAN", v: 27.4 },
  { n: "LOZANO SANCHEZ ALBERTO JORGE", v: 27.0 },
  { n: "MONTES FLORES CARMEN MARISOL", v: 27.2 },
  { n: "MORALES RINCON HAZEL", v: 27.0 },
  { n: "MORENO CONCHIS KARLA IVON", v: 26.2 },
  { n: "MORENO SILVESTRE EDUARDO", v: 26.4 },
  { n: "MORGADO ALVARADO AMERICA GUADALUPE", v: 20.4 },
  { n: "ORTIZ CORONA LAISHA DANITZA", v: 0.0 },
  { n: "ORTIZ HERNANDEZ DEYANIRA", v: 24.1 },
  { n: "ORTIZ REYES JESSICA IVET", v: 28.5 },
  { n: "PEREZ MORA EDUARDO", v: 20.4 },
  { n: "PEREZ SAENZ FABIAN", v: 28.5 },
  { n: "PICHARDO ESPARZA DULCE GUADALUPE", v: 25.3 },
  { n: "PILLADO HERRERA JOSMAR SAID", v: 0.0 },
  { n: "RAMIREZ RAMIREZ KAREN ESMERALDA", v: 27.8 },
  { n: "RIOS CHACON ANGEL", v: 24.1 },
  { n: "ROBLES FAVELA ANTONIA ALEJANDRA", v: 27.8 },
  { n: "SALAS RUIZ VICTOR EDUARDO", v: 0.0 },
  { n: "SALCIDO RODRIGUEZ ULISES", v: 23.7 },
  { n: "SILVA FELIX DIEGO", v: 27.8 },
  { n: "SILVA PALLARES MIGUEL EDUARDO", v: 0.0 },
  { n: "TELLEZ TALAMANTES JORGE EZEQUIEL", v: 27.8 },
  { n: "TOVAR MORALES MORAIMA FABIOLA", v: 23.4 },
  { n: "URBINA PATLAN WENDY JANETH", v: 27.8 },
  { n: "VILLANUEVA ROMERO JORGE ALEJANDRO", v: 23.4 },
  { n: "aislin america vera ortiz", v: 24.1 },
  { n: "kimberly velasquez trejo", v: 24.1 },
  { n: "iram eduardo leon santos", v: 28.5 },
  { n: "heidi almeida muñoz", v: 29.7 },
  { n: "lopez ramos huvaldo andrei", v: 24.8 },
  { n: "carlos antulio pavon ruiz", v: 24.5 },
  { n: "jose luis cruz perez", v: 24.8 },
  { n: "vargas gamboa alexia", v: 24.5 },
  { n: "hernandez garcia marcela edith", v: 24.8 },
  { n: "ruiz lopez jasmiz arleth", v: 24.5 }
]);

// ------------------------------------------------
// GRUPO: LCC 1C
// ------------------------------------------------
agregarGrupoDomingo("dom2-lcc1c", "LCC 1C", "Tecnologias de Informacion Aplicada a la Seguridad", "lcc1c25", [
  { n: "AGUILAR BOUCHE VIANEY", v: 29.7 },
  { n: "ARELLANO RAMOS YAJAIRA JARETZY", v: 0.0 },
  { n: "BETANZO ALVAREZ MARISOL", v: 27.9 },
  { n: "CARRANZA GARCIA SOFIA ELIZABETH", v: 28.5 },
  { n: "CORRAL ACOSTA FATIMA", v: 28.5 },
  { n: "CORRAL ACOSTA VALERIA ALEJANDRA", v: 28.5 },
  { n: "DE LA CRUZ HERNANDEZ YIROMI GABRIELA", v: 28.5 },
  { n: "DEL REAL CARDENAS AYLIN MICHELLE", v: 24.1 },
  { n: "DELGADO IBARRA ALEXA MARILIN", v: 0.0 },
  { n: "DIAZ VALDIVIES JOSE LUIS", v: 28.5 },
  { n: "ESTUPIÑAN AVEYTIJA JUAN CARLOS", v: 24.1 },
  { n: "FRANCO VALDEZ ANDREA LILIANA", v: 0.0 },
  { n: "FRAUSTO VELASQUEZ SANTIAGO", v: 27.9 },
  { n: "GARCIA ZETINA MICHELLE ALEJANDRA", v: 28.5 },
  { n: "GAYTAN DEL RIO EMMA GUADALUPE", v: 23.7 },
  { n: "GONZALEZ LORENZO ANGEL", v: 0.0 },
  { n: "GONZALEZ NUÑEZ ESMERALDA", v: 25.3 },
  { n: "GUTIERREZ LOPEZ KARLA YADIRA", v: 12.0 },
  { n: "HERNANDEZ MARTINEZ KYARA NAHOMI", v: 28.5 },
  { n: "HERNANDEZ ORTIZ CRISTIAN OMAR", v: 28.5 },
  { n: "HERNANDEZ QUEZADA SARAI ABIGAIL", v: 29.7 },
  { n: "LEYVA VELAZQUEZ LESLYE DENISSE", v: 0.0 },
  { n: "LIRA SALAZAR ADRIAN MISSAEL", v: 0.0 },
  { n: "LOPEZ PORTILLA ULISES", v: 20.5 },
  { n: "LUJAN FLORES CRISTIAN ALONSO", v: 24.1 },
  { n: "MARTINEZ ARELLANO ARIADNA", v: 29.4 },
  { n: "MARTINEZ TAPIA KAREN AILIN", v: 0.0 },
  { n: "MENDOZA HERNANDEZ EVELYN", v: 28.5 },
  { n: "MORA CASTRO ERICK", v: 25.3 },
  { n: "MORALES CAUDILLO EDGAR", v: 27.9 },
  { n: "MORTEO LOPEZ JORGE LUIS", v: 28.5 },
  { n: "PEREZ DOMINGUEZ KARLA IVON", v: 24.1 },
  { n: "PONCIANO VALLEJO NAYELI", v: 28.5 },
  { n: "REYES NAVARRO ESMERALDA CRISTINA", v: 27.4 },
  { n: "RODRIGUEZ AGUILAR JESUS ERNESTO", v: 28.5 },
  { n: "SALAIZ MEDRANO CARLOS ALBERTO", v: 28.5 },
  { n: "SANCHEZ HERNANDEZ IRAN BRISEIDA", v: 28.5 },
  { n: "SANCHEZ JOSE ALEXIS", v: 24.1 },
  { n: "SIFUENTES MENDOZA ESTEPHANIE ARELY", v: 0.0 },
  { n: "TOACHE VALENTE LUIS JULIAN", v: 28.5 },
  { n: "TORRES PEIMBERT AYLED GABRIELA", v: 28.5 },
  { n: "VAZQUEZ ESPINOZA AXEL ROGELIO", v: 26.0 },
  { n: "VAZQUEZ LAGUNA GABRIELA", v: 28.5 },
  { n: "VILLALBA GUERRERO IDALI YANETH", v: 29.7 },
  { n: "ZAMORA DE LA CRUZ MERCEDES ALEJANDRA", v: 28.5 },
  { n: "castro morado jose antonio", v: 24.1 },
  { n: "rafael mateo galmich", v: 29.1 }
]);
