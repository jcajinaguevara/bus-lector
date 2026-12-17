import { api, kidUrl } from '../api.js';
import { esc, avatarSVG, modal, toast, askPin, confirmBox, $ } from '../ui.js';
import { AVATARS } from '/shared/art.js';
import { state, enterChildMode, logout, go } from '../app.js';

function childForm(child) {
  child = child || {};
  return `
    <form class="kid-form" style="text-align:left" novalidate>
      <h2 style="text-align:center">${child.id ? 'Editar perfil' : 'Nuevo perfil'}</h2>
      <div class="error" hidden role="alert"></div>
      <label class="field"><span>Nombre del niño o niña</span><input name="name" maxlength="40" value="${esc(child.name || '')}" required></label>
      <label class="field"><span>Edad</span><input name="age" type="number" inputmode="numeric" min="3" max="12" value="${esc(child.age ?? 6)}"></label>
      <span style="font-weight:700;font-size:1rem">Avatar</span>
      <div class="avatars" style="grid-template-columns:repeat(4,1fr);margin-top:8px">
        ${AVATARS.map((a) => `<button type="button" class="avatar-opt" data-av="${a.k}" aria-pressed="${(child.avatar || 'cat') === a.k}" aria-label="${a.name}">${avatarSVG(a.k, 80)}</button>`).join('')}
      </div>
      <div class="actions"><button class="btn green" type="submit">Guardar</button>
      <button class="btn ghost" type="button" data-close="">Cancelar</button></div>
    </form>`;
}

function openChildForm(child, onSaved) {
  return modal(childForm(child), {
    onMount(box, close) {
      let avatar = child?.avatar || 'cat';
      box.querySelectorAll('[data-av]').forEach((b) => b.addEventListener('click', () => {
        avatar = b.dataset.av;
        box.querySelectorAll('[data-av]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      }));
      const form = $('form', box);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const err = $('.error', form);
        const body = { name: form.name.value, age: form.age.value, avatar };
        try {
          const out = child?.id ? await api.patch(kidUrl(child.id), body) : await api.post('/api/children', body);
          close('ok');
          onSaved(out.child);
        } catch (ex) { err.textContent = ex.message; err.hidden = false; }
      });
    },
  });
}

export async function parentHome(root) {
  root.innerHTML = '<div class="loading">Cargando…</div>';
  const { children } = await api.get('/api/children');
  root.innerHTML = `
    <main class="screen" style="max-width:640px">
      <div class="back-row"><h1>Hola, ${esc(state.parent.name)}</h1>
        <button class="btn ghost small" data-logout>Salir</button></div>
      <p>Elige quién va a leer. Para volver aquí desde el modo niño se pide tu PIN.</p>
      <div class="kid-list">
        ${children.length ? children.map((c) => `
          <div class="kid">${avatarSVG(c.avatar, 72)}
            <div class="info"><b>${esc(c.name)}</b>
              <small>${c.age ? `${c.age} años · ` : ''}${c.stagesDone} escuelas · ${c.stories} cuentos · ${c.medals} medallas</small></div>
            <div class="actions">
              <button class="btn green small" data-play="${c.id}">Leer</button>
              <button class="btn ghost small" data-report="${c.id}">Avance</button>
            </div></div>`).join('') : `
          <div class="panel" style="text-align:center"><p>Todavía no hay perfiles. Crea el primero para empezar la ruta.</p></div>`}
      </div>
      <p style="margin-top:18px"><button class="btn block" data-add>＋ Agregar niño o niña</button></p>
      <details class="panel" style="margin-top:24px"><summary style="font-weight:700;cursor:pointer;min-height:44px">Ajustes de la cuenta</summary>
        <form data-pin-form style="margin-top:14px">
          <h3>Cambiar PIN</h3>
          <label class="field"><span>Contraseña actual</span><input name="password" type="password" autocomplete="current-password"></label>
          <label class="field"><span>PIN nuevo (4 números)</span><input name="newPin" type="password" inputmode="numeric" maxlength="4"></label>
          <button class="btn ghost small" type="submit">Guardar PIN</button>
        </form>
        <form data-pw-form style="margin-top:22px">
          <h3>Cambiar contraseña</h3>
          <label class="field"><span>Contraseña actual</span><input name="password" type="password" autocomplete="current-password"></label>
          <label class="field"><span>Contraseña nueva</span><input name="newPassword" type="password" autocomplete="new-password" minlength="8"></label>
          <button class="btn ghost small" type="submit">Guardar contraseña</button>
        </form>
      </details>
    </main>`;

  root.querySelector('[data-logout]').addEventListener('click', logout);
  root.querySelector('[data-add]').addEventListener('click', () =>
    openChildForm(null, () => { toast('Perfil creado.'); parentHome(root); }));
  root.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () =>
    enterChildMode(children.find((c) => c.id === Number(b.dataset.play)))));
  root.querySelectorAll('[data-report]').forEach((b) => b.addEventListener('click', () => go(`#/padres/hijo/${b.dataset.report}`)));
  const bindForm = (sel, url, okMsg) => root.querySelector(sel).addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api.put(url, Object.fromEntries(new FormData(e.target))); e.target.reset(); toast(okMsg); }
    catch (ex) { toast(ex.message); }
  });
  bindForm('[data-pin-form]', '/api/auth/pin', 'PIN cambiado.');
  bindForm('[data-pw-form]', '/api/auth/password', 'Contraseña cambiada.');
}

export async function childReport(root, id) {
  root.innerHTML = '<div class="loading">Cargando…</div>';
  let child; let path; let rep; let stories;
  try {
    [{ child }, path, rep, { stories }] = await Promise.all([
      api.get(kidUrl(id)), api.get(kidUrl(id, '/path')), api.get(kidUrl(id, '/report')), api.get(kidUrl(id, '/stories')),
    ]);
  } catch { return go('#/padres'); }
  const done = path.stages.filter((s) => s.done).length;
  const read = stories.filter((s) => s.completed).length;
  const comp = rep.comprehension;
  const fmt = (d) => new Date(d).toLocaleDateString('es-CR', { day: 'numeric', month: 'short' });
  const current = path.stages.find((s) => s.status === 'current');

  root.innerHTML = `
    <main class="screen" style="max-width:680px">
      <div class="back-row"><button class="icon-btn" data-back aria-label="Volver">←</button>
        <h1>Avance de ${esc(child.name)}</h1></div>
      <div class="panel">
        <p><b>${done}</b> de ${path.stages.length} escuelas terminadas.
          ${current ? `Ahora está en <b>${esc(current.title)}</b> (${current.mastered}/${current.total} fichas dominadas).` : '¡Terminó toda la ruta!'}</p>
        <p><b>${read}</b> de ${stories.length} cuentos leídos.
          Comprensión: ${comp.total ? `<b>${Math.round((comp.ok / comp.total) * 100)} %</b> de ${comp.total} respuestas correctas` : 'todavía sin preguntas respondidas'}.</p>
      </div>
      <div class="panel">
        <h3>Sílabas que más le cuestan</h3>
        ${rep.weakCards.length ? `<table class="mini"><tr><th>Sílaba</th><th>Aciertos</th></tr>
          ${rep.weakCards.map((w) => `<tr><td style="font-size:1.4rem">${esc(w.syllable)}</td><td>${w.correct} de ${w.attempts}</td></tr>`).join('')}</table>
          <p style="font-size:.95rem;color:var(--muted);margin-top:10px">El repaso le muestra primero estas sílabas.</p>`
    : '<p>Aún no hay datos suficientes.</p>'}
      </div>
      <div class="panel">
        <h3>Últimas prácticas</h3>
        ${rep.recentSessions.length ? `<table class="mini"><tr><th>Día</th><th>Tipo</th><th>Resultado</th></tr>
          ${rep.recentSessions.map((s) => `<tr><td>${fmt(s.created_at)}</td><td>${esc(s.kind)}</td><td>${s.correct}/${s.total}</td></tr>`).join('')}</table>`
    : '<p>Aún no ha practicado.</p>'}
      </div>
      <div class="panel">
        <h3>Ajustes con PIN</h3>
        <label class="field" style="display:flex;align-items:center;gap:12px">
          <input type="checkbox" data-unlock ${child.unlockAllStories ? 'checked' : ''} style="width:32px;height:32px">
          <span>Abrir todos los cuentos (sin esperar a avanzar en la pista)</span></label>
        <div class="row" style="justify-content:flex-start;margin-top:10px">
          <button class="btn ghost small" data-edit>Editar perfil</button>
          <button class="btn danger small" data-reset>Reiniciar progreso</button>
          <button class="btn danger small" data-delete>Borrar perfil</button>
        </div>
      </div>
    </main>`;

  root.querySelector('[data-back]').addEventListener('click', () => go('#/padres'));
  root.querySelector('[data-edit]').addEventListener('click', () => openChildForm(child, () => { toast('Perfil guardado.'); childReport(root, id); }));
  const withPin = async (title, fn) => {
    const pin = await askPin(title, async (p) => { await api.post('/api/auth/verify-pin', { pin: p }); return true; });
    if (pin) await fn(pin);
  };
  root.querySelector('[data-unlock]').addEventListener('change', async (e) => {
    const want = e.target.checked;
    e.target.checked = !want;
    await withPin('Confirma con tu PIN', async (pin) => {
      await api.patch(kidUrl(id), { unlockAllStories: want, pin });
      e.target.checked = want;
      toast(want ? 'Todos los cuentos están abiertos.' : 'Los cuentos se abren según la pista.');
    });
  });
  root.querySelector('[data-reset]').addEventListener('click', async () => {
    if (!(await confirmBox('¿Reiniciar el progreso?', `Se borran escuelas, fichas, cuentos y medallas de ${child.name}. No se puede deshacer.`, 'Sí, reiniciar'))) return;
    await withPin('PIN para reiniciar', async (pin) => {
      await api.post(kidUrl(id, '/reset'), { pin });
      toast('Progreso reiniciado.');
      childReport(root, id);
    });
  });
  root.querySelector('[data-delete]').addEventListener('click', async () => {
    if (!(await confirmBox('¿Borrar este perfil?', `Se borra ${child.name} y todo su avance. No se puede deshacer.`, 'Sí, borrar'))) return;
    await withPin('PIN para borrar', async (pin) => {
      await api.del(kidUrl(id), { pin });
      if (state.child?.id === id) { state.child = null; localStorage.removeItem('bl_child'); }
      toast('Perfil borrado.');
      go('#/padres');
    });
  });
}
