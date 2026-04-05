/* ============================================
   ADMIN.JS — Panel del Maestro
   Edicion de calificaciones, vista de confirmaciones
   ============================================ */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    setupAdminListeners();
    showAdminVista('admin-login');
  });

  function showAdminVista(id) {
    document.querySelectorAll('.admin-vista').forEach(v => v.classList.remove('active'));
    const t = document.getElementById(id);
    if (t) {
      t.classList.add('active');
      t.style.animation = 'none'; t.offsetHeight; t.style.animation = '';
    }
  }

  function setupAdminListeners() {
    // Login
    document.getElementById('admin-login-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const pw = document.getElementById('admin-password-input').value.trim();
      if (pw === ADMIN_PASSWORD) {
        showAdminVista('admin-dashboard');
        renderAdminDashboard();
      } else {
        showMsg('admin-msg-login', 'Contraseña incorrecta.', 'error');
      }
    });

    // Logout
    document.getElementById('admin-logout')?.addEventListener('click', () => {
      document.getElementById('admin-password-input').value = '';
      showAdminVista('admin-login');
    });

    // Tab buttons
    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.adminTab));
    });

    // Stat cards
    document.querySelectorAll('[data-stat-action]').forEach(card => {
      card.addEventListener('click', () => {
        const action = card.dataset.statAction;
        if (action === 'grupos') switchTab('grupos');
        else if (action === 'estudiantes') switchTab('estudiantes');
        else if (action === 'notificaciones') { switchTab('notificaciones'); renderNotifications(); }
        else if (action === 'confirmaciones') { switchTab('notificaciones'); renderNotifications(); }
      });
    });

    // Clear notifications
    document.getElementById('admin-clear-notifs')?.addEventListener('click', () => {
      localStorage.setItem('admin_notifications', '[]');
      renderNotifications();
      updateStats();
    });

    // Close modal
    document.querySelectorAll('.modal-close').forEach(btn => btn.addEventListener('click', closeModal));
    document.querySelectorAll('.modal-overlay').forEach(o => o.addEventListener('click', e => { if (e.target === o) closeModal(); }));
  }

  function switchTab(name) {
    document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-admin-tab="${name}"]`)?.classList.add('active');
    document.querySelectorAll('.admin-tab-content').forEach(tc => tc.classList.remove('active'));
    document.getElementById('admin-tab-' + name)?.classList.add('active');
  }

  // ── Render Dashboard ──
  function renderAdminDashboard() {
    updateStats();
    renderGruposTab();
    renderNotifications();
    renderStudentsTab();
  }

  function updateStats() {
    const total = GRUPOS.reduce((s, g) => s + g.estudiantes.length, 0);
    const notifs = JSON.parse(localStorage.getItem('admin_notifications') || '[]');

    // Count confirmados
    let totalConfirmados = 0;
    GRUPOS.forEach(g => {
      g.estudiantes.forEach(est => {
        const cf = JSON.parse(localStorage.getItem(`confirmed_${g.id}_${est.matricula}`) || 'null');
        if (cf && cf.confirmed) totalConfirmados++;
      });
    });

    setText('stat-grupos', GRUPOS.length);
    setText('stat-estudiantes', total);
    setText('stat-notificaciones', notifs.length);
    setText('stat-confirmaciones', totalConfirmados);
    setText('stat-sin-confirmar', total - totalConfirmados);

    const badge = document.getElementById('notif-count');
    if (badge) {
      const unread = notifs.filter(n => !n.leido).length;
      badge.textContent = unread; badge.style.display = unread > 0 ? 'inline-flex' : 'none';
    }
  }

  // ── GRUPOS TAB ──
  function renderGruposTab() {
    const container = document.getElementById('admin-grupos-list');
    if (!container) return;

    container.innerHTML = GRUPOS.map(g => {
      let confirmados = 0;
      g.estudiantes.forEach(est => {
        const cf = JSON.parse(localStorage.getItem(`confirmed_${g.id}_${est.matricula}`) || 'null');
        if (cf && cf.confirmed) confirmados++;
      });
      return `
        <div class="grupo-card" data-admin-grupo="${g.id}" style="--card-accent: ${g.color}">
          <span class="grupo-card__icon">${g.icono}</span>
          <div class="grupo-card__name">${g.materia}</div>
          <div class="grupo-card__materia">${g.nombre}</div>
          <div class="grupo-card__meta" style="margin-top: 14px; flex-wrap: wrap;">
            <span>👥 ${g.estudiantes.length}</span>
            <span>✅ ${confirmados} enterados</span>
            <span>⏳ ${g.estudiantes.length - confirmados} pendientes</span>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-admin-grupo]').forEach(card => {
      card.addEventListener('click', () => showGrupoDetail(card.dataset.adminGrupo));
    });
  }

  // ── SHOW GRUPO DETAIL (Modal) ──
  function showGrupoDetail(grupoId) {
    const grupo = GRUPOS.find(g => g.id === grupoId);
    if (!grupo) return;
    const modal = document.getElementById('modal-admin');
    const content = document.getElementById('modal-admin-content');
    if (!modal || !content) return;

    let html = `
      <h2 class="modal__title">${grupo.icono} ${grupo.materia}</h2>
      <p class="modal__subtitle">${grupo.nombre} — ${grupo.semestre}</p>
      <div class="table-container">
        <table class="data-table">
          <thead><tr><th>Matricula</th><th>Nombre</th><th style="text-align:center;">Puntos</th><th style="text-align:center;">Calif. /30</th><th style="text-align:center;">Enterado</th><th style="text-align:center;">Accion</th></tr></thead>
          <tbody>
    `;

    grupo.estudiantes.forEach(est => {
      const { totalPuntos, calificacionFinal } = calcGrade(est, grupo);
      const confKey = `confirmed_${grupo.id}_${est.matricula}`;
      const conf = JSON.parse(localStorage.getItem(confKey) || 'null');
      let statusH = '<span class="status-tag status-tag--pending">Pendiente</span>';
      if (conf && conf.confirmed) statusH = `<span class="status-tag status-tag--confirmed">✅ Enterado</span><br><span style="font-size:0.65rem;color:var(--text-muted);">${conf.fecha || ''}</span>`;

      let gc = 'grade-badge--pending';
      if (calificacionFinal >= 24) gc = 'grade-badge--high';
      else if (calificacionFinal >= 15) gc = 'grade-badge--mid';
      else gc = 'grade-badge--low';

      html += `
        <tr>
          <td>${est.matricula}</td>
          <td><strong>${est.nombre}</strong></td>
          <td class="text-center">${totalPuntos}/${TOTAL_PUNTOS}</td>
          <td class="text-center"><span class="grade-badge ${gc}">${calificacionFinal.toFixed(1)} / 30</span></td>
          <td class="text-center">${statusH}</td>
          <td class="text-center"><button class="btn btn--primary btn--sm" data-edit-btn="${est.matricula}" data-edit-grupo="${grupo.id}">✏️ Editar</button></td>
        </tr>
      `;
    });

    html += '</tbody></table></div>';
    content.innerHTML = html;
    modal.classList.add('active');

    content.querySelectorAll('[data-edit-btn]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openGradeEditor(btn.dataset.editGrupo, btn.dataset.editBtn);
      });
    });
  }

  // ── GRADE EDITOR (Modal) ──
  function openGradeEditor(grupoId, matricula) {
    const grupo = GRUPOS.find(g => g.id === grupoId);
    if (!grupo) return;
    const est = grupo.estudiantes.find(e => e.matricula === matricula);
    if (!est) return;

    const modal = document.getElementById('modal-admin');
    const content = document.getElementById('modal-admin-content');
    if (!modal || !content) return;

    const f = est.faltas || { injustificadas: 0, justificadas: 0 };

    let html = `
      <h2 class="modal__title">✏️ Editar Calificaciones</h2>
      <p class="modal__subtitle">${est.nombre} — ${est.matricula}<br>${grupo.materia} — ${grupo.nombre}</p>
      <div id="edit-grade-msg" class="msg"></div>
      <form id="edit-grade-form">
    `;

    grupo.rubrica.forEach(rub => {
      const cal = est.calificaciones[rub.criterio];
      const valor = cal ? cal.valor : '';
      const obs = cal ? cal.observacion : '';
      html += `
        <div style="padding: 14px; background: var(--bg-glass); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <strong>${rub.criterio}</strong>
            <span style="color: var(--text-muted); font-size: 0.78rem;">Max: ${rub.puntosMax} pts</span>
          </div>
          <div style="display: grid; grid-template-columns: 90px 1fr; gap: 8px;">
            <div>
              <label class="form-label" style="font-size: 0.68rem;">Puntos</label>
              <input type="number" min="0" max="${rub.puntosMax}" class="form-input" name="grade_${rub.criterio}" value="${valor !== null ? valor : ''}" placeholder="—" style="padding: 8px; font-size: 0.88rem;">
            </div>
            <div>
              <label class="form-label" style="font-size: 0.68rem;">Observacion</label>
              <input type="text" class="form-input" name="obs_${rub.criterio}" value="${obs}" placeholder="—" style="padding: 8px; font-size: 0.88rem;">
            </div>
          </div>
        </div>
      `;
    });

    // Faltas section
    html += `
      <div style="padding: 14px; background: rgba(239, 68, 68, 0.04); border: 1px solid rgba(239, 68, 68, 0.1); border-radius: var(--radius-md); margin-bottom: 10px;">
        <strong style="display: block; margin-bottom: 8px;">📋 Faltas</strong>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <div>
            <label class="form-label" style="font-size: 0.68rem;">Injustificadas (-0.6 pts c/u)</label>
            <input type="number" min="0" class="form-input" name="faltas_inj" value="${f.injustificadas}" style="padding: 8px; font-size: 0.88rem;">
          </div>
          <div>
            <label class="form-label" style="font-size: 0.68rem;">Justificadas (-0.3 pts c/u)</label>
            <input type="number" min="0" class="form-input" name="faltas_just" value="${f.justificadas}" style="padding: 8px; font-size: 0.88rem;">
          </div>
        </div>
      </div>
    `;

    html += `
      <div class="btn-group" style="margin-top: 16px;">
        <button type="submit" class="btn btn--success btn--lg">💾 Guardar</button>
        <button type="button" class="btn btn--ghost btn--lg" id="edit-back-btn">← Regresar</button>
      </div>
    </form>`;

    content.innerHTML = html;

    document.getElementById('edit-back-btn')?.addEventListener('click', () => showGrupoDetail(grupoId));

    document.getElementById('edit-grade-form')?.addEventListener('submit', e => {
      e.preventDefault();

      // Save grades
      grupo.rubrica.forEach(rub => {
        const gradeInput = document.querySelector(`[name="grade_${rub.criterio}"]`);
        const obsInput = document.querySelector(`[name="obs_${rub.criterio}"]`);
        if (!est.calificaciones[rub.criterio]) est.calificaciones[rub.criterio] = { valor: null, observacion: '' };
        const val = gradeInput.value.trim();
        est.calificaciones[rub.criterio].valor = val !== '' ? Math.min(parseInt(val), rub.puntosMax) : null;
        est.calificaciones[rub.criterio].observacion = obsInput.value.trim();
      });

      // Save faltas
      const injInput = document.querySelector('[name="faltas_inj"]');
      const justInput = document.querySelector('[name="faltas_just"]');
      if (!est.faltas) est.faltas = { injustificadas: 0, justificadas: 0 };
      est.faltas.injustificadas = parseInt(injInput.value) || 0;
      est.faltas.justificadas = parseInt(justInput.value) || 0;

      showMsg('edit-grade-msg', '✅ Calificaciones guardadas.', 'success');
      setTimeout(() => { showGrupoDetail(grupoId); renderAdminDashboard(); }, 1200);
    });
  }

  // ── NOTIFICATIONS TAB ──
  function renderNotifications() {
    const container = document.getElementById('admin-notifications-list');
    if (!container) return;

    let notifs = JSON.parse(localStorage.getItem('admin_notifications') || '[]');

    if (notifs.length === 0) {
      container.innerHTML = `<div class="text-center" style="padding: 36px; color: var(--text-muted);"><div style="font-size: 2.5rem; margin-bottom: 10px;">🔔</div><p>No hay notificaciones.</p></div>`;
      return;
    }

    container.innerHTML = notifs.map(n => {
      return `
        <div class="evidence-card">
          <div class="evidence-card__header">
            <span class="evidence-card__title">✅ ${n.estudiante}</span>
            <span class="status-tag status-tag--confirmed">Enterado</span>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 6px;">
            ${n.materia} — ${n.grupo} &nbsp;|&nbsp; ${n.matricula} &nbsp;|&nbsp; ${n.fecha}
          </div>
          <div class="evidence-card__body" style="font-size: 0.85rem; color: var(--text-secondary);">
            El alumno ha confirmado estar enterado de su calificacion final.
          </div>
        </div>
      `;
    }).join('');
  }

  // ── STUDENTS TAB ──
  function renderStudentsTab() {
    const container = document.getElementById('admin-students-list');
    if (!container) return;
    let html = '';

    GRUPOS.forEach(grupo => {
      html += `<h3 style="font-family: 'Outfit', sans-serif; font-size: 1rem; color: var(--text-primary); margin: 20px 0 10px; padding-bottom: 6px; border-bottom: 1px solid var(--border-subtle);">${grupo.icono} ${grupo.materia} — ${grupo.nombre}</h3>`;
      html += '<div class="table-container"><table class="data-table"><thead><tr><th>Mat.</th><th>Nombre</th><th style="text-align:center;">Pts</th><th style="text-align:center;">Calif. /30</th><th style="text-align:center;">Enterado</th><th style="text-align:center;">Accion</th></tr></thead><tbody>';

      grupo.estudiantes.forEach(est => {
        const { totalPuntos, calificacionFinal } = calcGrade(est, grupo);
        const cf = JSON.parse(localStorage.getItem(`confirmed_${grupo.id}_${est.matricula}`) || 'null');
        let statusH = '<span class="status-tag status-tag--pending">Pend.</span>';
        if (cf && cf.confirmed) statusH = '<span class="status-tag status-tag--confirmed">✅</span>';

        let gc = 'grade-badge--low';
        if (calificacionFinal >= 24) gc = 'grade-badge--high';
        else if (calificacionFinal >= 15) gc = 'grade-badge--mid';

        html += `<tr>
          <td>${est.matricula}</td>
          <td><strong>${est.nombre}</strong></td>
          <td class="text-center">${totalPuntos}/${TOTAL_PUNTOS}</td>
          <td class="text-center"><span class="grade-badge ${gc}">${calificacionFinal.toFixed(1)} / 30</span></td>
          <td class="text-center">${statusH}</td>
          <td class="text-center"><button class="btn btn--primary btn--sm" data-stu-edit="${est.matricula}" data-stu-grupo="${grupo.id}">✏️</button></td>
        </tr>`;
      });

      html += '</tbody></table></div>';
    });

    container.innerHTML = html;
    container.querySelectorAll('[data-stu-edit]').forEach(btn => {
      btn.addEventListener('click', () => openGradeEditor(btn.dataset.stuGrupo, btn.dataset.stuEdit));
    });
  }

  // ── Grade Calculation ──
  function calcGrade(est, grupo) {
    let totalPuntos = 0;
    grupo.rubrica.forEach(rub => {
      const cal = est.calificaciones[rub.criterio];
      if (cal && cal.valor !== null) totalPuntos += cal.valor;
    });
    const f = est.faltas || { injustificadas: 0, justificadas: 0 };
    const descuentoPts = (f.injustificadas * 0.6) + (f.justificadas * 0.3);
    const calificacionFinal = Math.max(0, totalPuntos - descuentoPts);
    return { totalPuntos, calificacionFinal };
  }

  // ── Helpers ──
  function setText(id, v) { const el = document.getElementById(id); if (el) el.textContent = v; }
  function showMsg(id, text, type) { const el = document.getElementById(id); if (el) { el.className = `msg show msg--${type}`; el.innerHTML = `<span>${text}</span>`; } }
  function closeModal() { document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active')); }

})();
