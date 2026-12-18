/* Prueba del cálculo de nivel (SPEC-02). Uso: node tests/calculo.test.js */
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.slice(html.indexOf('var WEIGHTS'), html.indexOf('/* ============ Navegación'));
let state; const save = () => {};
eval(src);
const casos = [
  ['todo A', [0,0,0,0,0,0,0,0], 1],
  ['todo D', [3,3,3,3,3,3,3,3], 4],
  ['todo D salvo P7=C', [3,3,3,3,3,3,2,3], 3],
  ['D salvo P4=B y P5=B (candado)', [3,3,3,1,1,3,3,3], 2],
  ['3A + 3D + 1B + 1C', [0,3,0,3,1,3,2,0], 2],
  ['todo C', [2,2,2,2,2,2,2,2], 3],
];
let fallas = 0;
for (const [nombre, r, esperado] of casos) {
  state = { answers: r }; computeLevel();
  const ok = state.level === esperado; if (!ok) fallas++;
  console.log((ok ? 'OK   ' : 'FALLA') + ' ' + nombre + ' → nivel ' + state.level + ' (esperado ' + esperado + '), puntaje ' + state.score);
}
process.exit(fallas ? 1 : 0);
