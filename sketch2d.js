// ============================================================
// sketch2d.js — Canvas 2D P5.js
// Sección "Quiénes Somos": partículas dinámicas con formas
// deportivas (círculos, líneas de campo) + interacción mouse
// ============================================================

var sketch2d = function(p) {

  var particles = [];
  var NUM_PARTICLES = 60;
  var canvasW, canvasH;
  var parentEl;

  // ── Setup ──────────────────────────────────────────────────
  p.setup = function() {
    parentEl = document.getElementById('qsCanvasWrap');
    canvasW = parentEl.offsetWidth;
    canvasH = parentEl.offsetHeight;

    var cnv = p.createCanvas(canvasW, canvasH);
    cnv.parent('qsCanvasWrap');

    for (var i = 0; i < NUM_PARTICLES; i++) {
      particles.push(crearParticula());
    }
  };

  // ── Crear una partícula ────────────────────────────────────
  function crearParticula() {
    return {
      x:     p.random(canvasW),
      y:     p.random(canvasH),
      vx:    p.random(-1, 1),
      vy:    p.random(-1, 1),
      r:     p.random(3, 10),
      alpha: p.random(40, 160),
      tipo:  p.floor(p.random(3)), // 0=círculo 1=cruz 2=triángulo
      col:   p.random(1) > 0.7 ? [232, 0, 28] : [245, 245, 245]
    };
  }

  // ── Draw ───────────────────────────────────────────────────
  p.draw = function() {
    p.background(20, 20, 20);

    // Líneas de campo — fondo sutil
    dibujarCampo();

    // Atraer partículas al mouse cuando está en el canvas
    var mx = p.mouseX;
    var my = p.mouseY;
    var enCanvas = (mx > 0 && mx < canvasW && my > 0 && my < canvasH);

    for (var i = 0; i < particles.length; i++) {
      var pt = particles[i];

      // Atracción suave al mouse
      if (enCanvas) {
        var dx = mx - pt.x;
        var dy = my - pt.y;
        var dist = p.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          pt.vx += (dx / dist) * 0.15;
          pt.vy += (dy / dist) * 0.15;
        }
      }

      // Velocidad máxima
      var speed = p.sqrt(pt.vx * pt.vx + pt.vy * pt.vy);
      if (speed > 2.5) {
        pt.vx = (pt.vx / speed) * 2.5;
        pt.vy = (pt.vy / speed) * 2.5;
      }

      // Amortiguación
      pt.vx *= 0.98;
      pt.vy *= 0.98;

      // Movimiento
      pt.x += pt.vx;
      pt.y += pt.vy;

      // Rebote en bordes
      if (pt.x < 0 || pt.x > canvasW) pt.vx *= -1;
      if (pt.y < 0 || pt.y > canvasH) pt.vy *= -1;
      pt.x = p.constrain(pt.x, 0, canvasW);
      pt.y = p.constrain(pt.y, 0, canvasH);

      // Conexiones entre partículas cercanas
      for (var j = i + 1; j < particles.length; j++) {
        var pt2 = particles[j];
        var d = p.dist(pt.x, pt.y, pt2.x, pt2.y);
        if (d < 80) {
          p.stroke(255, 255, 255, p.map(d, 0, 80, 60, 0));
          p.strokeWeight(0.5);
          p.line(pt.x, pt.y, pt2.x, pt2.y);
        }
      }

      // Dibujar partícula
      p.noStroke();
      p.fill(pt.col[0], pt.col[1], pt.col[2], pt.alpha);
      dibujarForma(pt);
    }
  };

  // ── Formas de partículas ───────────────────────────────────
  function dibujarForma(pt) {
    p.push();
    p.translate(pt.x, pt.y);

    if (pt.tipo === 0) {
      // Círculo (pelota)
      p.circle(0, 0, pt.r * 2);

    } else if (pt.tipo === 1) {
      // Cruz / x
      p.stroke(pt.col[0], pt.col[1], pt.col[2], pt.alpha);
      p.strokeWeight(1.5);
      p.noFill();
      p.line(-pt.r, -pt.r, pt.r, pt.r);
      p.line(pt.r, -pt.r, -pt.r, pt.r);

    } else {
      // Triángulo
      p.beginShape();
      p.vertex(0, -pt.r);
      p.vertex(pt.r, pt.r);
      p.vertex(-pt.r, pt.r);
      p.endShape(p.CLOSE);
    }
    p.pop();
  }

  // ── Líneas de cancha de fondo ──────────────────────────────
  function dibujarCampo() {
    p.stroke(255, 255, 255, 12);
    p.strokeWeight(1);
    p.noFill();

    // Línea central horizontal
    p.line(0, canvasH / 2, canvasW, canvasH / 2);

    // Círculo central
    p.circle(canvasW / 2, canvasH / 2, canvasH * 0.55);

    // Rectángulos laterales
    p.rect(0, canvasH * 0.3, canvasW * 0.15, canvasH * 0.4);
    p.rect(canvasW * 0.85, canvasH * 0.3, canvasW * 0.15, canvasH * 0.4);

    // Punto central
    p.fill(255, 255, 255, 20);
    p.noStroke();
    p.circle(canvasW / 2, canvasH / 2, 12);
  }

  // ── Resize ─────────────────────────────────────────────────
  p.windowResized = function() {
    canvasW = parentEl.offsetWidth;
    canvasH = parentEl.offsetHeight;
    p.resizeCanvas(canvasW, canvasH);
  };

};

// Instanciar sketch 2D
new p5(sketch2d);