const fs = require('fs');

const extractData = (filePath) => {
    const content = fs.readFileSync(filePath, 'utf8');
    // Mock RUBRICA to avoid errors if evaluated, though we use regex
    const groups = [];
    
    // Simple regex to find group start and student names
    // This is a bit fragile due to the JS structure, so let's use a more robust approach
    // We can evaluate the files in a sandbox if needed, but they use 'GRUPOS.push'
    // I will mock the environment
    return content;
};

const d1 = extractData('c:/Users/zlroq/OneDrive/Documentos/pruebas/plataformaweb/js/data.js');
const d2 = extractData('c:/Users/zlroq/OneDrive/Documentos/pruebas/plataformaweb/js/data2.js');
const d3 = extractData('c:/Users/zlroq/OneDrive/Documentos/pruebas/plataformaweb/js/data3.js');

const combined = `
const RUBRICA = {};
const GRUPOS = [];
const config = {};
${d1}
${d2}
${d3}
console.log(JSON.stringify(GRUPOS.map(g => ({
    nombre: g.nombre,
    password: g.password,
    dia: g.dia,
    estudiantes: g.estudiantes.map(e => e.nombre)
})), null, 2));
`;

fs.writeFileSync('extract.js', combined);
