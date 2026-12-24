imports.searchPath.unshift(ARGV[0]);
const L = imports.logica;
const M = L.MINUTO;
let bien = 0, mal = 0;
function igual(nombre, real, esperado) {
    if (JSON.stringify(real) === JSON.stringify(esperado)) { bien++; return; }
    mal++;
    print('FALLA ' + nombre + ': ' + JSON.stringify(real) + ' en vez de ' + JSON.stringify(esperado));
}
const t = (h, m, s = 0, d = 24) => new Date(2026, 11, d, h, m, s).getTime();
const h = (hh, mm) => hh * 60 + mm;
const hechos = s => s.bloques.filter(b => b.tipo === L.ENFOQUE && b.hecho).length;
function continua(nombre, s, i, desde) {
    let x = desde, ok = true;
    for (; i < s.bloques.length; i++) {
        let b = s.bloques[i];
        ok = ok && b.fin > b.inicio && Math.abs(b.inicio - x) < 10;
        x = b.fin;
    }
    igual(nombre, [ok, x], [true, s.fin]);
}

let s = L.crearSesion(t(11, 11), null, h(13, 0));
igual('ejemplo 11:11 a 1:00', [s.estado, s.bloques.length, s.bloques[0].duracion / M, s.bloques[1].duracion / M], ['corriendo', 7, 23.5, 5]);
continua('bloques seguidos', s, 0, t(11, 11));
igual('igual que Android 120', L.calcularReparto(120 * M), { enfoque: 26.25 * M, descanso: 5 * M });
igual('limites', [24, 25, 230, 231].map(n => L.calcularReparto(n * M) !== null), [false, true, true, false]);

igual('inicio futuro espera', L.crearSesion(t(11, 11), h(12, 0), h(14, 0)).estado, 'espera');
igual('inicio pasado arranca ya', L.crearSesion(t(16, 20), h(16, 0), h(18, 0)).inicio, t(16, 20));
igual('mismo minuto arranca ya', L.crearSesion(t(11, 11, 40), h(11, 11), h(13, 0)).inicio, t(11, 11, 40));
igual('cruza medianoche', L.crearSesion(t(23, 0), null, h(0, 30)).fin, t(0, 30, 0, 25));
igual('inicio manana', L.crearSesion(t(23, 50), h(0, 10), h(1, 30)).inicio, t(0, 10, 0, 25));
igual('muy corto', L.planear(t(11, 0), null, h(11, 20)).error, 'corto');
igual('muy largo', L.planear(t(11, 0), null, h(10, 0)).error, 'largo');

s = L.crearSesion(t(9, 0), h(9, 5), h(11, 0));
let eventos = [], n = 0;
for (let x = t(9, 0); x <= t(11, 1); x += 1000) { let e = L.avanzar(s, x); if (e) eventos.push(e); n++; }
igual('recorrido completo', [eventos.length, eventos[7], s.estado, hechos(s)], [8, 'terminada', 'terminada', 4]);

s = L.crearSesion(t(9, 0), null, h(11, 0));
L.avanzar(s, t(9, 1));
igual('suspension: un aviso y no cuenta', [L.avanzar(s, t(10, 5)), s.actual, hechos(s)], ['bloque', 4, 0]);
igual('suspension pasada del fin', [L.avanzar(s, t(12, 0)), s.estado, hechos(s)], ['terminada', 'terminada', 0]);

s = L.crearSesion(t(9, 0), null, h(11, 0));
for (let x = t(9, 0); x <= t(9, 10); x += 1000) L.avanzar(s, x);
L.pausar(s, t(9, 10));
igual('pausa congela', L.restanteDe(s, t(9, 15)), 16.25 * M);
L.reanudar(s, t(9, 20));
igual('reanudar conserva bloques', [s.estado, s.bloques.length, s.fin], ['corriendo', 7, t(11, 0)]);
continua('reanudar sin huecos', s, 0, t(9, 20));
L.pausar(s, t(9, 21));
L.reanudar(s, t(10, 40));
igual('pausa larga deja menos bloques', [s.bloques.length < 7, s.bloques[s.bloques.length - 1].tipo, s.fin], [true, 'enfoque', t(11, 0)]);
continua('pausa larga sin huecos', s, 0, t(10, 40));
L.pausar(s, t(10, 41));
igual('reanudar despues del fin', [L.reanudar(s, t(11, 5)), s.estado], ['terminada', 'terminada']);

for (let bloque = 0; bloque < 7; bloque++) for (let min = 0; min < 118; min += 3) {
    s = L.crearSesion(t(9, 0), null, h(11, 0));
    let x = s.bloques[bloque].inicio + 30000;
    s.ultimo = x; L.avanzar(s, x); L.pausar(s, x);
    let y = x + min * M;
    if (s.fin - y < M) continue;
    L.reanudar(s, y);
    continua('barrido ' + bloque + '/' + min, s, bloque, y);
    igual('barrido termina en enfoque', s.bloques[s.bloques.length - 1].tipo, 'enfoque');
}
igual('inicio no baja de ahora', [h(11, 37), h(10, 38), h(6, 0)].map(m => L.limitarInicio(t(11, 38), m)), [h(11, 38), h(11, 38), h(11, 38)]);
igual('inicio tope 3 h 50', [h(12, 0), h(15, 28), h(15, 29), h(16, 38)].map(m => L.limitarInicio(t(11, 38), m)), [h(12, 0), h(15, 28), h(15, 28), h(15, 28)]);
igual('inicio cruza medianoche', [h(23, 40), h(0, 20)].map(m => L.limitarInicio(t(23, 50), m)), [h(23, 50), h(0, 20)]);
igual('fin entre 30 y 230', [h(11, 38), h(11, 0), h(12, 8), h(13, 0), h(16, 38)].map(m => L.limitarFin(h(11, 38), m)), [h(12, 8), h(12, 8), h(12, 8), h(13, 0), h(15, 28)]);
for (let m = 0; m < 1440; m++) for (let f of [0, 700, 1439]) {
    let i = L.limitarInicio(t(11, 38, 40), m), p = L.planear(t(11, 38, 40), i, L.limitarFin(i, f));
    if (p.error || p.desde - t(11, 38, 40) > 230 * M) igual('limites siempre validos ' + m + '/' + f, p.error, null);
}
s = L.crearSesion(t(9, 0), null, h(11, 0));
igual('progreso', [L.progresoDe(s, t(9, 0)), Math.round(L.progresoDe(s, s.bloques[0].duracion / 2 + t(9, 0)) * 100)], [1, 50]);
s = L.crearSesion(t(9, 0), null, h(11, 0));
L.avanzar(s, t(9, 13)); s.ultimo = t(9, 13); L.pausar(s, t(9, 13));
let antes = L.progresoDe(s, t(9, 13)); L.reanudar(s, t(9, 33));
igual('el aro sigue donde iba', Math.abs(L.progresoDe(s, t(9, 33)) - antes) < 0.01, true);
L.pausar(s, t(9, 34)); antes = L.progresoDe(s, t(9, 34)); L.reanudar(s, t(9, 44));
igual('el aro sigue tras otra pausa', Math.abs(L.progresoDe(s, t(9, 44)) - antes) < 0.01, true);
igual('formato', [L.formatoRestante(61000), L.formatoRestante(3661000), L.formatoRestante(0)], ['01:01', '1:01:01', '00:00']);
print(bien + ' bien, ' + mal + ' mal');
if (mal) imports.system.exit(1);
