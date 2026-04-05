/* ============================================
   APP.JS — Logica de la Plataforma (Estudiante)
   Solo muestra calificacion final + boton Enterado
   ============================================ */

(function () {
  'use strict';

  let state = { currentGrupo: null, currentEstudiante: null, currentVista: 'welcome' };

  document.addEventListener('DOMContentLoaded', () => {
    renderGrupos();
    setupEventListeners();
    showVista('welcome');
  });

  // ── Navegacion ──
  function showVista(vistaId) {
    document.querySelectorAll('.vista').forEach(v => v.classList.remove('active'));
    const target = document.getElementById('vista-' + vistaId);
    if (target) {
      target.classList.add('active');
      target.style.animation = 'none';
      target.offsetHeight;
      target.style.animation = '';
      state.currentVista = vistaId;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ── Renderizar grupos ──
  function renderGrupos() {
    const gridSabado = document.getElementById('grupos-grid-sabado');
    const gridDomingo = document.getElementById('grupos-grid-domingo');

    const gruposSabado = GRUPOS.filter(g => g.dia === 'sabado');
    const gruposDomingo = GRUPOS.filter(g => g.dia === 'domingo');

    function renderGrid(grid, grupos) {
      if (!grid) return;
      if (grupos.length === 0) {
        grid.innerHTML = `<div class="day-section__empty"><span style="font-size: 2rem;">📭</span><p>No hay grupos registrados.</p></div>`;
        return;
      }
      grid.innerHTML = grupos.map(g => `
        <div class="grupo-card" data-grupo-id="${g.id}" style="--card-accent: ${g.color}">
          <span class="grupo-card__icon">${g.icono}</span>
          <div class="grupo-card__name">${g.materia}</div>
          <div class="grupo-card__materia">${g.nombre}</div>
          <div class="grupo-card__meta">
            <span>📅 ${g.semestre}</span>
            <span>👥 ${g.estudiantes.length} estudiantes</span>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('.grupo-card').forEach(card => {
        card.addEventListener('click', () => {
          const grupo = GRUPOS.find(g => g.id === card.dataset.grupoId);
          if (grupo) {
            state.currentGrupo = grupo;
            document.getElementById('password-grupo-name').textContent = `${grupo.materia} — ${grupo.nombre}`;
            showVista('password');
            document.getElementById('input-password').value = '';
            document.getElementById('input-password').focus();
            hideMessage('msg-password');
          }
        });
      });
    }

    renderGrid(gridSabado, gruposSabado);
    renderGrid(gridDomingo, gruposDomingo);
  }


  // ── Event Listeners ──
  function setupEventListeners() {
    document.querySelectorAll('[data-back]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.back;
        if (target === 'welcome') { state.currentGrupo = null; state.currentEstudiante = null; }
        if (target === 'password') { state.currentEstudiante = null; }
        showVista(target);
      });
    });

    document.getElementById('password-form')?.addEventListener('submit', handlePassword);
    document.getElementById('identity-form')?.addEventListener('submit', handleIdentity);
    document.getElementById('btn-enterado')?.addEventListener('click', handleEnterado);

    document.querySelectorAll('[data-identity-method]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-identity-method]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        toggleIdentityInputs(btn.dataset.identityMethod);
      });
    });

    document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeModal));
    document.querySelectorAll('.modal-overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeModal(); }));
  }

  // ── Password ──
  function handlePassword(e) {
    e.preventDefault();
    const input = document.getElementById('input-password');
    const pw = input.value.trim();
    if (!state.currentGrupo) return;
    if (pw === state.currentGrupo.password) {
      hideMessage('msg-password');
      document.getElementById('identity-grupo-name').textContent = `${state.currentGrupo.materia} — ${state.currentGrupo.nombre}`;
      showVista('identity');
      document.getElementById('input-nombre').value = '';
      const listaInput = document.getElementById('input-lista');
      if (listaInput) { listaInput.value = ''; listaInput.max = state.currentGrupo.estudiantes.length; }
      const listaMax = document.getElementById('lista-max');
      if (listaMax) listaMax.textContent = state.currentGrupo.estudiantes.length;
      hideMessage('msg-identity');
      document.querySelector('[data-identity-method="nombre"]').click();
    } else {
      showMessage('msg-password', 'Contraseña incorrecta.', 'error');
      input.value = ''; input.focus();
    }
  }

  function toggleIdentityInputs(method) {
    document.getElementById('group-nombre').style.display = method === 'nombre' ? 'block' : 'none';
    document.getElementById('group-lista').style.display = method === 'lista' ? 'block' : 'none';
    hideMessage('msg-identity');
  }

  // ── Identity ──
  function handleIdentity(e) {
    e.preventDefault();
    if (!state.currentGrupo) return;
    const method = document.querySelector('[data-identity-method].active')?.dataset.identityMethod || 'nombre';
    let est = null;

    if (method === 'lista') {
      const num = parseInt(document.getElementById('input-lista').value);
      if (!num || num < 1) { showMessage('msg-identity', 'Ingresa un numero de lista valido.', 'error'); return; }
      if (num > state.currentGrupo.estudiantes.length) { showMessage('msg-identity', `El numero de lista debe ser entre 1 y ${state.currentGrupo.estudiantes.length}.`, 'error'); return; }
      est = state.currentGrupo.estudiantes[num - 1];
      if (!est) { showMessage('msg-identity', 'No se encontro ese numero de lista.', 'error'); return; }
    } else {
      const nombre = document.getElementById('input-nombre').value.trim();
      if (!nombre) { showMessage('msg-identity', 'Ingresa tu nombre.', 'error'); return; }
      const norm = normalizeString(nombre);
      est = state.currentGrupo.estudiantes.find(e => normalizeString(e.nombre) === norm);
      if (!est) { showMessage('msg-identity', '⚠️ No se encontro coincidencia. Escribe tu nombre completo SIN acentos.', 'error'); return; }
    }

    state.currentEstudiante = est;
    hideMessage('msg-identity');
    renderDashboard();
    showVista('dashboard');
  }

  function normalizeString(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }

  // ── Dashboard ──
  function renderDashboard() {
    const est = state.currentEstudiante;
    const grupo = state.currentGrupo;
    if (!est || !grupo) return;

    const initials = est.nombre.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    document.getElementById('student-avatar').textContent = initials;
    document.getElementById('student-name').textContent = est.nombre;
    const listNum = grupo.estudiantes.indexOf(est) + 1;
    document.getElementById('student-matricula').textContent = `No. de Lista: ${listNum}`;
    document.getElementById('student-grupo').textContent = `${grupo.materia} — ${grupo.nombre}`;

    renderCalificacionFinal(est, grupo);
    updateEnteradoStatus(est);
  }

  // ── Calificación Final ──
  function renderCalificacionFinal(est, grupo) {
    let totalPuntos = 0;
    let hayPendientes = false;

    grupo.rubrica.forEach(rub => {
      const cal = est.calificaciones[rub.criterio];
      if (cal && cal.valor !== null) {
        totalPuntos += cal.valor;
      } else {
        hayPendientes = true;
      }
    });

    const f = est.faltas || { injustificadas: 0, justificadas: 0 };
    const descuentoPts = (f.injustificadas * 0.6) + (f.justificadas * 0.3);
    const calificacionFinal = Math.max(0, totalPuntos - descuentoPts);

    // Update value
    const valueEl = document.getElementById('promedio-value');
    valueEl.textContent = calificacionFinal.toFixed(1) + ' / 30';

    // Color based on grade
    if (calificacionFinal >= 24) {
      valueEl.style.color = '#34d399'; // green
    } else if (calificacionFinal >= 15) {
      valueEl.style.color = '#fbbf24'; // yellow
    } else {
      valueEl.style.color = '#f87171'; // red
    }

    // Detail text
    const detail = document.getElementById('promedio-detail');
    if (detail) {
      if (hayPendientes) {
        detail.textContent = 'Calificacion parcial — faltan criterios por evaluar';
      } else if (descuentoPts > 0) {
        detail.textContent = `${totalPuntos} pts - ${descuentoPts.toFixed(1)} pts por faltas = ${calificacionFinal.toFixed(1)} / 30`;
      } else {
        detail.textContent = `${totalPuntos} de ${TOTAL_PUNTOS} puntos posibles`;
      }
    }

    // Status text
    const statusText = document.getElementById('promedio-status-text');
    if (statusText) {
      if (hayPendientes) {
        statusText.innerHTML = '<span class="grade-status-pill grade-status-pill--pending">⏳ Calificacion en proceso</span>';
      } else if (calificacionFinal >= 24) {
        statusText.innerHTML = '<span class="grade-status-pill grade-status-pill--excellent">🌟 Excelente desempeño</span>';
      } else if (calificacionFinal >= 18) {
        statusText.innerHTML = '<span class="grade-status-pill grade-status-pill--good">👍 Buen desempeño</span>';
      } else if (calificacionFinal >= 15) {
        statusText.innerHTML = '<span class="grade-status-pill grade-status-pill--regular">📋 Desempeño suficiente</span>';
      } else {
        statusText.innerHTML = '<span class="grade-status-pill grade-status-pill--low">⚠️ Desempeño bajo</span>';
      }
    }
  }

  // ── Enterado ──
  function handleEnterado() {
    if (!state.currentEstudiante || !state.currentGrupo) return;
    const key = `confirmed_${state.currentGrupo.id}_${state.currentEstudiante.matricula}`;
    const fecha = new Date().toLocaleString('es-MX');
    localStorage.setItem(key, JSON.stringify({ confirmed: true, fecha: fecha }));

    saveNotification({
      type: 'confirmation',
      grupo: state.currentGrupo.nombre,
      grupoId: state.currentGrupo.id,
      materia: state.currentGrupo.materia,
      estudiante: state.currentEstudiante.nombre,
      matricula: state.currentEstudiante.matricula,
      fecha: fecha
    });

    document.getElementById('modal-confirmation')?.classList.add('active');
    updateEnteradoStatus(state.currentEstudiante);
  }

  // ── Enterado Status ──
  function updateEnteradoStatus(est) {
    const key = `confirmed_${state.currentGrupo.id}_${est.matricula}`;
    const status = JSON.parse(localStorage.getItem(key) || 'null');
    const statusContainer = document.getElementById('grade-status');
    const enteradoBtn = document.getElementById('btn-enterado');
    const enteradoFecha = document.getElementById('enterado-fecha');

    if (status && status.confirmed) {
      // Ya confirmó enterado
      statusContainer.innerHTML = '<span class="status-tag status-tag--confirmed">✅ Enterado</span>';
      enteradoBtn.classList.add('btn--enterado--done');
      enteradoBtn.innerHTML = '<span class="btn-enterado__icon">✅</span><span class="btn-enterado__text">Ya estas enterado</span>';
      enteradoBtn.disabled = true;
      if (enteradoFecha) {
        enteradoFecha.textContent = `Confirmado el ${status.fecha}`;
      }
    } else {
      // No ha confirmado
      statusContainer.innerHTML = '<span class="status-tag status-tag--pending">⏳ Sin confirmar</span>';
      enteradoBtn.classList.remove('btn--enterado--done');
      enteradoBtn.innerHTML = '<span class="btn-enterado__icon">✅</span><span class="btn-enterado__text">Enterado</span>';
      enteradoBtn.disabled = false;
      if (enteradoFecha) enteradoFecha.textContent = '';
    }
  }

  // ── Helpers ──
  function saveNotification(n) {
    const all = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
    n.id = Date.now(); n.leido = false;
    all.unshift(n);
    localStorage.setItem('admin_notifications', JSON.stringify(all));
  }

  function showMessage(id, text, type) {
    const el = document.getElementById(id);
    if (el) { el.className = `msg show msg--${type}`; el.innerHTML = `<span>${text}</span>`; }
  }
  function hideMessage(id) {
    const el = document.getElementById(id);
    if (el) { el.className = 'msg'; el.innerHTML = ''; }
  }
  function closeModal() { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); }

})();
