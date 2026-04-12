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

// ------------------------------------------------
// GRUPO: LLA 4C
// ------------------------------------------------
agregarGrupoDomingo("dom3-lla4c", "LLA 4C", "Transformacion Digital de las Organizaciones", "lla4c25", [
  { n: "AGUILAR MUNDO ULISES", v: 23.4 },
  { n: "CAGAL RAMON CARMEN GUADALUPE", v: 24.3 },
  { n: "CALDERA RANGEL LIDIA SELENE", v: 24.65 },
  { n: "CALZADA ALBA GUSTAVO ADOLFO", v: 28.15 },
  { n: "CASILLAS CARLOS ALFREDO", v: 24.0 },
  { n: "CORDOVA GONZALEZ LUIS FERNANDO", v: 21.7 },
  { n: "CRUZ MIGUEL CRISTAL", v: 28.4 },
  { n: "ESCALERA UGALDE FLOR ANGELY", v: 24.0 },
  { n: "FLORES PRIETO ELIAN ALBERTO", v: 28.4 },
  { n: "GARCIA CHAVARRIA ALEXIS JOAQUIN", v: 12.8 },
  { n: "GONZALEZ TEPACH MAYELA", v: 28.4 },
  { n: "HERRERA VELAZQUEZ LORENZO MANUEL", v: 28.5 },
  { n: "IBARRA PEÑA PERLA JANETH", v: 29.1 },
  { n: "MIRELES DOMINGUEZ VICTOR OSMAN", v: 23.7 },
  { n: "PEREZ DE LEON ROSA ISELA", v: 27.8 },
  { n: "RODRIGUEZ GUZMAN JESSICA", v: 23.4 },
  { n: "SALAZAR RESENDIZ BRYAN", v: 20.3 },
  { n: "SANCHEZ JAQUEZ DIANA LIZBETH", v: 28.4 },
  { n: "VAZQUEZ LAGUNA ERIKA MONSERRAT", v: 19.0 }
]);

// ------------------------------------------------
// GRUPO: IIA/IS/ISF 1C
// ------------------------------------------------
agregarGrupoDomingo("dom4-iia1c", "IIA/IS/ISF 1C", "Computacion Basica", "iia1c25", [
  { n: "ALCALA MARTINEZ YURIDIA", v: 28.4 },
  { n: "APOLONIO SOTO KAREN MICHELLE", v: 14.0 },
  { n: "ARREDONDO AGUIRRE JESUS ADRIAN", v: 27.9 },
  { n: "AVILA ORTEGA ALEX", v: 27.8 },
  { n: "BELMONTE LLAMAS VICTOR HUGO", v: 27.8 },
  { n: "BONILLA DIAZ ASHLEY", v: 19.1 },
  { n: "BRIGADA GAITAN PERLA BELEN", v: 22.8 },
  { n: "CARIAGA HERNANDEZ CINTHIA XCARET", v: 24.1 },
  { n: "CLEMENTE GUTIERREZ ALONDRA DAYANA", v: 16.0 },
  { n: "DE LA CRUZ SANCHEZ MAURI ALAIN", v: 0.0 },
  { n: "DIAZ FERNANDEZ DAYANNA ARLAHE", v: 23.4 },
  { n: "DURAN GONZALEZ CAROLINA", v: 25.4 },
  { n: "FLORES GARCIA ZAIDA GABRIELA", v: 23.5 },
  { n: "GONZALEZ GARCIA JOSE ANGEL", v: 27.8 },
  { n: "GUERROLA GONZALEZ SANDRA JUDITH", v: 23.4 },
  { n: "JASSO LECHUGA MARIO EDUARDO", v: 27.8 },
  { n: "LEYVA RODRIGUEZ VIANEY ZULAMITH", v: 27.8 },
  { n: "LOZOYA LOPEZ MARIANA ROCIO", v: 24.6 },
  { n: "MACHADO ARGUMEDO GISSEL DAMARYS", v: 27.8 },
  { n: "MACHADO MARTINEZ JORGE EMIR", v: 24.1 },
  { n: "MARTINEZ MARTINEZ ADRIANA", v: 23.4 },
  { n: "MORALES TOLEDO JOSE RAMIRO", v: 24.1 },
  { n: "MUÑOZ LARA HETEL GABRIELA", v: 14.9 },
  { n: "PEREZ DIONICIO BELEN", v: 19.0 },
  { n: "PEREZ MANCILLAS FRANCISCO JONATHAN", v: 20.9 },
  { n: "PEREZ REYES KENIA ALEJANDRA", v: 18.8 },
  { n: "PILLADO HERRERA JULIO CESAR", v: 14.6 },
  { n: "PONCE RAMOS PALOMA CRISTAL", v: 28.5 },
  { n: "RAFAEL MORALES ZULEYMA", v: 14.0 },
  { n: "RAMIREZ RODRIGUEZ WENDY LORENA", v: 14.0 },
  { n: "RAMIREZ ZAVALA YAHAJAIRA MICHELLE", v: 23.4 },
  { n: "RAMOS CASTRO JULIO", v: 27.8 },
  { n: "REYES CHACON BEATRIZ ELENA", v: 24.1 },
  { n: "RIVAS GALAVIZ CELINA GUADALUPE", v: 27.9 },
  { n: "TORRES JUAREZ FERNANDA", v: 24.1 },
  { n: "URENDA MERAZ CESAR MANUEL", v: 28.5 },
  { n: "VELAZQUEZ HERNANDEZ MARTIN AURELIO", v: 27.8 },
  { n: "hernandez tapia america anely", v: 22.8 },
  { n: "angel jair gaucin escamilla", v: 28.5 },
  { n: "luis ruben gaucin escamilla", v: 28.5 },
  { n: "luis adrian reyes aguirre", v: 28.5 },
  { n: "lopez cervantes cesar david", v: 24.8 },
  { n: "rodriguez marquez maria teresa", v: 24.6 },
  { n: "lidia jessica noe mendoza", v: 29.0 },
  { n: "bartolo ortega sanchez", v: 28.5 },
  { n: "zapata sosa sergio daniel", v: 19.3 },
  { n: "espejo martinez angel alexander", v: 29.7 },
  { n: "avila barrera jesus isaias", v: 29.7 },
  { n: "ever martin hernandez gonzalez", v: 24.7 },
  { n: "cristian de jesus hernandez marquez", v: 29.1 },
  { n: "irvin daniel martinez acosta", v: 24.1 },
  { n: "oscar aldari severo cardoza", v: 28.5 }
]);

// ------------------------------------------------
// GRUPO: LAE/LCP 1C
// ------------------------------------------------
agregarGrupoDomingo("dom5-lae1c", "LAE/LCP 1C", "Tecnologias y Manejo de la Informacion", "lae1c25", [
  { n: "ACOSTA PITALUA JOCELIN", v: 28.9 },
  { n: "ARGAIZ BARRON ADRIANA ISABEL", v: 28.25 },
  { n: "ARROYO HERNANDEZ JUDITH FERNANDA", v: 24.9 },
  { n: "BOCARDO MILAGRO DULCE", v: 28.7 },
  { n: "CHAVEZ MALPICA GABRIELA", v: 27.5 },
  { n: "CISNEROS RIVAS HERIBERTO", v: 14.0 },
  { n: "CRUZ GARCIA ALICIA", v: 24.3 },
  { n: "DELGADO CUEVAS BRENDA SOFIA", v: 0.0 },
  { n: "DOMINGUEZ BOBADILLA MELINA JANET", v: 28.4 },
  { n: "GUADERRAMA FLORES EVELYN", v: 24.0 },
  { n: "HERNANDEZ DIAZ JOSELINE", v: 0.0 },
  { n: "HERNANDEZ HERNANDEZ MARIAN PAULINA", v: 30.0 },
  { n: "JOSE CONTRERAS VALERIA", v: 19.3 },
  { n: "NAVEJAS SOTELO ESTEFANY DELFINA", v: 0.0 },
  { n: "ORTIZ GUARDADO CINTHIA JAZMIN", v: 24.0 },
  { n: "POBLANO MUÑOZ KARLA IVONNE", v: 22.4 },
  { n: "REZA CRISPIN RAZIEL", v: 16.6 },
  { n: "RIVERA TORRES MARINA JAZMIN", v: 28.4 },
  { n: "ROMERO GONZALEZ JOHAN ADRIAN", v: 14.0 },
  { n: "ROMO MANCILLAS MAYRA", v: 28.4 },
  { n: "SANCHEZ AZAMAR AMAYRANI", v: 28.4 },
  { n: "SANCHEZ SOLIS BRYAN", v: 27.8 },
  { n: "SOLANO RUIZ ANELIS", v: 28.4 },
  { n: "SOLORZANO DOMINGUEZ SARAHI", v: 0.0 },
  { n: "montez gonzalez aylin", v: 23.85 },
  { n: "shaty alejandra reyes valdez", v: 29.0 },
  { n: "norma sarahi herrera gonsalez", v: 21.6 },
  { n: "hector sotelo trujillo", v: 28.5 },
  { n: "kevin daniel medina gallegos", v: 23.6 },
  { n: "jordi vargas gallegos", v: 24.2 },
  { n: "iridia denisse bautista gonzalez", v: 28.4 },
  { n: "aranzazu mirella moreno hernandez", v: 29.1 },
  { n: "palomita sanchez ramos", v: 24.6 },
  { n: "ana cristina beltran chacha", v: 28.4 },
  { n: "yuliana alamilla alpuche", v: 26.1 }
]);

// ------------------------------------------------
// GRUPO: LAE/LCP 2C
// ------------------------------------------------
agregarGrupoDomingo("dom6-lae2c", "LAE/LCP 2C", "Sistemas de Informacion", "lae2c25", [
  { n: "AQUINO MARTINEZ NAYZETH", v: 24.64 },
  { n: "CAMPOS DE LA ROSA LESLIE", v: 24.55 },
  { n: "DIAZ QUIRINO BRENDA LIZETH", v: 24.0 },
  { n: "GARCIA AGUERO ARLETH YESENIA", v: 23.5 },
  { n: "GARCIA FIGUEROA ARTURO", v: 27.8 },
  { n: "GRANADOS CAPILLA ABIGAIL", v: 14.9 },
  { n: "JIMENEZ CHAGALA FRANCISCO", v: 29.7 },
  { n: "LARES GUTIERREZ DOMINICA ESTRELLA", v: 24.85 },
  { n: "LEIJA ALEMAN VALERIA GUADALUPE", v: 27.8 },
  { n: "LOPEZ HERNANDEZ ALMA", v: 0.0 },
  { n: "LORENZANA LOPEZ YAEL ALEJANDRA", v: 21.0 },
  { n: "LUEVANO JAIME CARLOS GABRIEL", v: 29.0 },
  { n: "MARCIAL MARQUEZ LUIS IVAN", v: 0.0 },
  { n: "MENDOZA VELAZQUEZ PAOLA BERENICE", v: 27.15 },
  { n: "MORALES SOTO KARINA", v: 23.4 },
  { n: "PACHECO VENZOR LAURA MARGARITA", v: 20.6 },
  { n: "REYES ACEVES IRVING DANIEL", v: 24.6 },
  { n: "REYES MARQUEZ KATIA ZINAYA", v: 12.5 },
  { n: "RINCON TORRES ISRAEL", v: 28.8 },
  { n: "RODRIGUEZ TREVIÑO JOVANA GUADALUPE", v: 0.0 },
  { n: "SALAS MARIA DE LA LUZ", v: 0.0 },
  { n: "SANCHEZ CRUZ KARLA VIANEY", v: 23.35 },
  { n: "SANCHEZ MONTES ALEJANDRA SUSANA", v: 27.1 },
  { n: "SANTOYO BAUTISTA BRIANNA MAYREL", v: 21.4 },
  { n: "TORRES ACOLUZ JULIO CESAR", v: 24.04 },
  { n: "TREVIZO LOPEZ CLAUDIA", v: 28.5 },
  { n: "VALLADARES PASTRANA VICTORIA", v: 0.0 },
  { n: "JULIO CESAR LUIS VELASQUEZ", v: 28.5 },
  { n: "DANIEL FERNANDO PINEDA VENEGAS", v: 27.8 }
]);
