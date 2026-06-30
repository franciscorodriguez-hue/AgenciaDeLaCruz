// ============================================================
// sketch3d.js — Canvas 3D P5.js con WEBGL (OBLIGATORIO)
// Escena: pelotas de distintos deportes (básquet, fútbol,
// fútbol americano, rugby, tenis, vóley) orbitando con
// texturas procedurales, materiales, luces dinámicas y
// cámara controlada por el mouse.
// ============================================================

var sketch3d = function(p) {

  var canvasW, canvasH;
  var parentEl;
  var angulo = 0;
  var pelotas = [];
  var NUM_PELOTAS = 14;

  // Texturas procedurales (se generan una vez en setup)
  var texBasquet, texFutbol, texFutAmericano, texRugby, texTenis, texVoley;

  // Control de cámara con mouse
  var camX = 0;
  var camY = -80;
  var camZ = 650;
  var targetCamX = 0;
  var targetCamY = -80;

  // ── Setup ──────────────────────────────────────────────────
  p.setup = function() {
    parentEl = document.getElementById('canvas3dWrap');
    canvasW = parentEl.offsetWidth;
    canvasH = parentEl.offsetHeight;

    var cnv = p.createCanvas(canvasW, canvasH, p.WEBGL);
    cnv.parent('canvas3dWrap');

    p.smooth();
    p.setAttributes('antialias', true);

    // Generar las texturas de cada deporte
    texBasquet      = crearTexturaBasquet();
    texFutbol       = crearTexturaFutbol();
    texFutAmericano = crearTexturaFutAmericano();
    texRugby        = crearTexturaRugby();
    texTenis        = crearTexturaTenis();
    texVoley        = crearTexturaVoley();

    // Crear pelotas orbitantes
    for (var i = 0; i < NUM_PELOTAS; i++) {
      pelotas.push(crearPelota(i));
    }
  };

  // ════════════════════════════════════════════════════════════
  // TEXTURAS PROCEDURALES — una por deporte
  // ════════════════════════════════════════════════════════════

  // ── Basquetbol: color cálido real + 8 paneles separados por líneas marrón oscuro ──
  function crearTexturaBasquet() {
    var tg = p.createGraphics(512, 256);
    tg.background(209, 92, 42);

    // Textura granulada sutil (efecto cuero)
    tg.noStroke();
    for (var g = 0; g < 600; g++) {
      var gx = p.random(512);
      var gy = p.random(256);
      tg.fill(0, 0, 0, p.random(4, 10));
      tg.ellipse(gx, gy, 2, 2);
    }

    tg.stroke(60, 30, 15);
    tg.strokeWeight(5);
    tg.noFill();

    // Ecuador horizontal
    tg.line(0, 128, 512, 128);

    // 3 meridianos verticales (separan en gajos)
    tg.line(128, 0, 128, 256);
    tg.line(256, 0, 256, 256);
    tg.line(384, 0, 384, 256);

    // Curvas tipo gajo que se abren desde los polos (look orgánico real)
    for (var i = 0; i < 4; i++) {
      var x0 = i * 128;
      tg.bezier(x0, 0, x0 + 35, 90, x0 + 35, 166, x0, 256);
      tg.bezier(x0 + 128, 0, x0 + 93, 90, x0 + 93, 166, x0 + 128, 256);
    }
    return tg;
  }

  // ── Fútbol: blanco brillante con pentágonos negros grandes (patrón clásico) ──
  function crearTexturaFutbol() {
    var tg = p.createGraphics(512, 256);
    tg.background(248, 248, 248);
    tg.noStroke();

    // Fila superior de pentágonos (más grandes, look clásico telstar)
    tg.fill(15, 15, 15);
    dibujarPentagono(tg, 64,  60, 52);
    dibujarPentagono(tg, 256, 40, 52);
    dibujarPentagono(tg, 448, 60, 52);

    // Fila inferior, intercalada
    dibujarPentagono(tg, 160, 196, 52);
    dibujarPentagono(tg, 352, 196, 52);

    // Costuras grises finas entre paneles blancos (las "líneas" del cuero)
    tg.stroke(170, 170, 170);
    tg.strokeWeight(2);
    tg.noFill();
    tg.line(0, 128, 512, 128);

    return tg;
  }

  function dibujarPentagono(tg, cx, cy, r) {
    tg.push();
    tg.translate(cx, cy);
    tg.beginShape();
    for (var i = 0; i < 5; i++) {
      var ang = p.TWO_PI / 5 * i - p.PI / 2;
      tg.vertex(p.cos(ang) * r, p.sin(ang) * r);
    }
    tg.endShape(p.CLOSE);
    tg.pop();
  }

  // ── Fútbol Americano: cuero marrón + 2 franjas blancas + laces centrales ──
  function crearTexturaFutAmericano() {
    var tg = p.createGraphics(512, 256);
    tg.background(110, 55, 28);

    // Textura de cuero granulada
    tg.noStroke();
    for (var g = 0; g < 500; g++) {
      tg.fill(0, 0, 0, p.random(4, 12));
      tg.ellipse(p.random(512), p.random(256), 2, 2);
    }

    // Franjas blancas verticales cerca de las puntas (como en la referencia)
    tg.fill(245, 245, 245);
    tg.rect(70, 0, 18, 256);
    tg.rect(424, 0, 18, 256);

    // Costura central horizontal
    tg.stroke(235, 235, 235);
    tg.strokeWeight(4);
    tg.line(160, 128, 352, 128);

    // Laces (cordones perpendiculares centrales)
    tg.strokeWeight(4);
    for (var x = 190; x <= 322; x += 18) {
      tg.line(x, 110, x, 146);
    }

    return tg;
  }

  // ── Rugby: blanco con franjas azules diagonales + costura central ──
  function crearTexturaRugby() {
    var tg = p.createGraphics(512, 256);
    tg.background(248, 248, 248);

    // Franjas azules diagonales (estilo Gilbert)
    tg.noStroke();
    tg.fill(20, 55, 130);
    tg.push();
    tg.quad(0, 60, 512, 0, 512, 40, 0, 100);
    tg.pop();
    tg.push();
    tg.quad(0, 180, 512, 120, 512, 160, 0, 220);
    tg.pop();

    // Costura central horizontal tipo cuero
    tg.stroke(40, 40, 40);
    tg.strokeWeight(3);
    tg.noFill();
    tg.line(0, 128, 512, 128);
    for (var x = 20; x <= 492; x += 24) {
      tg.line(x, 118, x, 138);
    }

    return tg;
  }

  // ── Tenis: amarillo-verde fieltro + curva blanca ancha tipo "C" ──
  function crearTexturaTenis() {
    var tg = p.createGraphics(256, 256);
    tg.background(212, 226, 46);

    // Textura de fieltro (ruido sutil)
    tg.noStroke();
    for (var g = 0; g < 800; g++) {
      tg.fill(0, 0, 0, p.random(3, 9));
      tg.ellipse(p.random(256), p.random(256), 2, 2);
    }

    // Curva blanca ancha (costura característica, forma de "C")
    tg.stroke(248, 248, 248);
    tg.strokeWeight(16);
    tg.noFill();
    tg.beginShape();
    tg.vertex(170, -20);
    tg.bezierVertex(80, 60, 80, 196, 170, 276);
    tg.endShape();

    // Segunda curva opuesta (la otra mitad de la costura en "S")
    tg.beginShape();
    tg.vertex(86, -20);
    tg.bezierVertex(176, 60, 176, 196, 86, 276);
    tg.endShape();

    return tg;
  }

  // ── Vóley: paneles blanco / azul / amarillo (estilo Mikasa) ──
  function crearTexturaVoley() {
    var tg = p.createGraphics(256, 256);
    tg.background(245, 245, 245);
    tg.noStroke();

    tg.fill(20, 70, 200);
    tg.rect(0, 0, 128, 128);
    tg.fill(245, 195, 20);
    tg.rect(128, 128, 128, 128);
    tg.fill(245, 245, 245);
    tg.rect(128, 0, 128, 128);
    tg.rect(0, 128, 128, 128);

    tg.stroke(30, 30, 30);
    tg.strokeWeight(3);
    tg.noFill();
    tg.line(0, 128, 256, 128);
    tg.line(128, 0, 128, 256);
    return tg;
  }

  // ════════════════════════════════════════════════════════════
  // CREAR PELOTA — asigna deporte, órbita y rotación propia
  // ════════════════════════════════════════════════════════════
  function crearPelota(idx) {
    var deportes = ['basquet', 'futbol', 'futAmericano', 'rugby', 'tenis', 'voley'];
    var deporte = deportes[idx % deportes.length];

    return {
      deporte:       deporte,
      radio:         p.random(260, 420),
      anguloInicial: p.random(p.TWO_PI),
      elevacion:     p.random(-p.PI / 3, p.PI / 3),
      velocidad:     p.random(0.003, 0.011) * (p.random(1) > 0.5 ? 1 : -1),
      tam:           p.random(34, 58),
      rotX:          p.random(p.TWO_PI),
      rotY:          p.random(p.TWO_PI),
      velRotX:       p.random(0.01, 0.03) * (p.random(1) > 0.5 ? 1 : -1),
      velRotY:       p.random(0.01, 0.03) * (p.random(1) > 0.5 ? 1 : -1),
      fase:          p.random(p.TWO_PI),
      achatado:      (deporte === 'futAmericano' || deporte === 'rugby') // pelotas ovaladas
    };
  }

  function obtenerTextura(deporte) {
    if (deporte === 'basquet')      return texBasquet;
    if (deporte === 'futbol')       return texFutbol;
    if (deporte === 'futAmericano') return texFutAmericano;
    if (deporte === 'rugby')        return texRugby;
    if (deporte === 'tenis')        return texTenis;
    return texVoley;
  }

  // ── Draw ───────────────────────────────────────────────────
  p.draw = function() {
    p.background(5, 5, 5);

    // Cámara controlada por el mouse
    var nx = p.map(p.mouseX, 0, canvasW, -1, 1);
    var ny = p.map(p.mouseY, 0, canvasH, -1, 1);
    targetCamX = nx * 250;
    targetCamY = ny * 150 - 80;

    camX += (targetCamX - camX) * 0.06;
    camY += (targetCamY - camY) * 0.06;

    p.camera(
      camX, camY, camZ,
      0, 0, 0,
      0, 1, 0
    );

    // ── Luces ────────────────────────────────────────────────
    // Luz ambiente neutra blanca (clave para que las texturas se vean con su color real)
    p.ambientLight(150, 150, 150);
    // Luz principal blanca, fuerte
    p.directionalLight(255, 255, 255, 0.3, 0.5, -1);
    p.pointLight(255, 255, 255, 200, -300, 400);

    // Luz de acento roja MUY suave, solo para dar ambiente, no para iluminar de lleno
    var lx = p.cos(angulo * 0.7) * 500;
    var ly = p.sin(angulo * 0.5) * 300;
    p.pointLight(80, 0, 10, lx, ly, 200);

    // ── Pelota central — basquetbol grande, protagonista ─────
    p.push();
    p.rotateY(angulo * 0.25);
    p.rotateX(angulo * 0.1);
    p.noStroke();
    p.shininess(8);
    p.texture(texBasquet);
    p.sphere(95, 36, 36);
    p.pop();

    // Aro decorativo rojo alrededor (referencia aro de básquet)
    p.push();
    p.noStroke();
    p.specularMaterial(232, 0, 28);
    p.shininess(120);
    p.rotateX(p.PI / 2 + angulo * 0.3);
    p.torus(120, 5, 48, 12);
    p.pop();

    // ── Pelotas orbitantes ────────────────────────────────────
    for (var i = 0; i < pelotas.length; i++) {
      var pel = pelotas[i];

      pel.anguloInicial += pel.velocidad;
      pel.rotX += pel.velRotX;
      pel.rotY += pel.velRotY;

      var ox = pel.radio * p.cos(pel.anguloInicial) * p.cos(pel.elevacion);
      var oy = pel.radio * p.sin(pel.elevacion) + p.sin(angulo * 0.5 + pel.fase) * 30;
      var oz = pel.radio * p.sin(pel.anguloInicial) * p.cos(pel.elevacion);

      p.push();
      p.translate(ox, oy, oz);
      p.rotateX(pel.rotX);
      p.rotateY(pel.rotY);

      p.noStroke();
      p.shininess(8);
      p.texture(obtenerTextura(pel.deporte));

      if (pel.achatado) {
        // Elipsoide con puntas reales (forma de balón ovalado)
        var alargue = (pel.deporte === 'futAmericano') ? 1.75 : 1.5;
        var ancho   = (pel.deporte === 'futAmericano') ? 0.68 : 0.8;
        p.ellipsoid(pel.tam * alargue, pel.tam * ancho, pel.tam * ancho, 24, 18);
      } else {
        p.sphere(pel.tam, 24, 24);
      }

      p.pop();
    }

    // ── Partículas de fondo (puntos) ─────────────────────────
    p.push();
    p.stroke(255, 255, 255, 30);
    p.strokeWeight(1.5);
    for (var j = 0; j < 120; j++) {
      var px = p.sin(j * 2.3 + angulo * 0.05) * 700;
      var py = p.cos(j * 1.7 + angulo * 0.03) * 500;
      var pz = p.sin(j * 0.9 + angulo * 0.04) * 600;
      p.point(px, py, pz);
    }
    p.pop();

    angulo += 0.012;
  };

  // ── Resize ─────────────────────────────────────────────────
  p.windowResized = function() {
    canvasW = parentEl.offsetWidth;
    canvasH = parentEl.offsetHeight;
    p.resizeCanvas(canvasW, canvasH);
  };

};

// Instanciar sketch 3D
new p5(sketch3d);