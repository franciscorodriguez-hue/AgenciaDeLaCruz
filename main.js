// ============================================================
// main.js — Funcionalidades de la Landing Page
// 1. Nav toggle (hamburger mobile)
// 2. Scroll reveal en pastillas de servicios
// 3. Drag & Drop en tarjetas del equipo
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

  // ══════════════════════════════════════════════════════════
  // 1. NAV TOGGLE MOBILE
  // ══════════════════════════════════════════════════════════
  var navToggle = document.getElementById('navToggle');
  var mainNav   = document.querySelector('.main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.classList.toggle('open');
    });

    // Cerrar al hacer click en un link
    var navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        mainNav.classList.remove('open');
      });
    });
  }

  // ══════════════════════════════════════════════════════════
  // 2. SCROLL REVEAL — Pastillas de Servicios
  // ══════════════════════════════════════════════════════════
  var pastillas = document.querySelectorAll('.scroll-reveal');

  // Función que comprueba si un elemento está visible en pantalla
  function esVisible(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight - 80 && rect.bottom > 0;
  }

  // Agregar clase visible con delay escalonado por índice
  function revisarVisibilidad() {
    pastillas.forEach(function(el, idx) {
      if (esVisible(el) && !el.classList.contains('visible')) {
        // Delay según posición para efecto escalonado
        var delay = (idx % 3) * 120;
        setTimeout(function() {
          el.classList.add('visible');
        }, delay);
      }
    });
  }

  // Escuchar el scroll
  window.addEventListener('scroll', revisarVisibilidad);
  // Verificar al cargar por si ya están visibles
  revisarVisibilidad();


  // ══════════════════════════════════════════════════════════
  // 2.1 SERVICIOS — Tap para expandir en dispositivos táctiles
  // ══════════════════════════════════════════════════════════
  var columnasServicio = document.querySelectorAll('.col-servicio');

  columnasServicio.forEach(function(col) {
    col.addEventListener('click', function() {
      // Solo aplica en pantallas táctiles/chicas donde no hay hover real
      if (window.matchMedia('(hover: hover)').matches) return;

      var yaActiva = col.classList.contains('activa');
      columnasServicio.forEach(function(c) {
        c.classList.remove('activa');
      });
      if (!yaActiva) {
        col.classList.add('activa');
      }
    });
  });


  // ══════════════════════════════════════════════════════════
  // 3. DRAG & DROP — Tarjetas del Equipo
  // ══════════════════════════════════════════════════════════
  var equipoGrid  = document.getElementById('equipoGrid');
  var tarjetas    = equipoGrid ? equipoGrid.querySelectorAll('.tarjeta-equipo') : [];
  var dragging    = null;

  tarjetas.forEach(function(tarjeta) {
    // ── Inicio del drag ──────────────────────────────────
    tarjeta.addEventListener('dragstart', function(e) {
      dragging = tarjeta;
      tarjeta.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });

    // ── Fin del drag ─────────────────────────────────────
    tarjeta.addEventListener('dragend', function() {
      tarjeta.classList.remove('dragging');
      // Quitar highlight de todas
      tarjetas.forEach(function(t) {
        t.classList.remove('drag-over');
      });
      dragging = null;
    });

    // ── Entrar en zona de otra tarjeta ───────────────────
    tarjeta.addEventListener('dragover', function(e) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      if (tarjeta !== dragging) {
        tarjeta.classList.add('drag-over');
      }
    });

    tarjeta.addEventListener('dragleave', function() {
      tarjeta.classList.remove('drag-over');
    });

    // ── Soltar: reordenar en el DOM ───────────────────────
    tarjeta.addEventListener('drop', function(e) {
      e.preventDefault();
      tarjeta.classList.remove('drag-over');

      if (dragging && dragging !== tarjeta && equipoGrid) {
        // Determinar posición relativa para insertar antes o después
        var rect   = tarjeta.getBoundingClientRect();
        var midX   = rect.left + rect.width / 2;
        var mouseX = e.clientX;

        if (mouseX < midX) {
          equipoGrid.insertBefore(dragging, tarjeta);
        } else {
          equipoGrid.insertBefore(dragging, tarjeta.nextSibling);
        }
      }
    });
  });


  // ══════════════════════════════════════════════════════════
  // 4. HEADER — cambio de fondo al hacer scroll
  // ══════════════════════════════════════════════════════════
  var siteHeader = document.querySelector('.site-header');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 60) {
      siteHeader.style.background = 'rgba(10,10,10,0.98)';
    } else {
      siteHeader.style.background = 'rgba(10,10,10,0.92)';
    }
  });

});