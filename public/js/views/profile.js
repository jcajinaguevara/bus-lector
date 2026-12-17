// Perfil del niño: avatar, nombre, edad y medallas
import { api, kidUrl } from '../api.js';
import { esc, avatarSVG, confirmBox, toast, modal, $ } from '../ui.js';
import { AVATARS } from '/shared/art.js';
import { state, childShell } from '../app.js';
import { say } from '../audio.js';

export async function profileView(root) {
  root.innerHTML = childShell('yo', '<div class="loading">Cargando…</div>');
  const { medals } = await api.get(kidUrl(state.child.id, '/medals'));
  const earned = medals.filter((m) => m.earnedAt);
  state.medals = earned.length;
  const c = state.child;

  root.innerHTML = childShell('yo', `
    <div class="profile-head">${avatarSVG(c.avatar, 110)}
      <div><h1>${esc(c.name)}</h1>
        <p style="margin:0">${c.age ? `${c.age} años` : ''}</p>
        <button class="btn ghost small" data-edit style="margin-top:8px">✏️ Cambiar nombre o edad</button></div></div>
    <h2>Elige tu animal</h2>
    <div class="avatars">${AVATARS.map((a) => `
      <button class="avatar-opt" data-av="${a.k}" aria-pressed="${a.k === c.avatar}" aria-label="${esc(a.name)}">${avatarSVG(a.k, 92)}</button>`).join('')}</div>
    <h2>Mis medallas · ${earned.length} de ${medals.length}</h2>
    <div class="medals">${[...earned, ...medals.filter((m) => !m.earnedAt)].map((m) => `
      <div class="medal ${m.earnedAt ? '' : 'off'}"><div class="m-icon" aria-hidden="true">${m.earnedAt ? esc(m.icon) : '?'}</div>
        ${esc(m.title)}</div>`).join('')}</div>`);

  root.querySelectorAll('[data-av]').forEach((b) => b.addEventListener('click', async () => {
    if (b.dataset.av === state.child.avatar) return;
    const a = AVATARS.find((x) => x.k === b.dataset.av);
    say(a.name, 'word');
    const { child } = await api.patch(kidUrl(c.id), { avatar: a.k });
    state.child = child;
    profileView(root);
  }));

  root.querySelector('[data-edit]').addEventListener('click', () => modal(`
    <form style="text-align:left" novalidate>
      <h2 style="text-align:center">Mis datos</h2>
      <div class="error" hidden role="alert"></div>
      <label class="field"><span>Nombre</span><input name="name" maxlength="40" value="${esc(c.name)}"></label>
      <label class="field"><span>Edad</span><input name="age" type="number" inputmode="numeric" min="3" max="12" value="${esc(c.age ?? '')}"></label>
      <div class="actions"><button class="btn green" type="submit">Guardar</button>
        <button class="btn ghost" type="button" data-close="">Cancelar</button></div>
    </form>`, {
    onMount(box, close) {
      const form = $('form', box);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        // Confirmación para evitar cambios por accidente
        const ok = await confirmBox('¿Guardar los cambios?', `Nombre: ${form.name.value} · Edad: ${form.age.value || '—'}`, 'Sí, guardar');
        if (!ok) return;
        try {
          const { child } = await api.patch(kidUrl(c.id), { name: form.name.value, age: form.age.value });
          state.child = child;
          close('ok');
          toast('¡Listo!');
          profileView(root);
        } catch (ex) { const er = $('.error', form); er.textContent = ex.message; er.hidden = false; }
      });
    },
  }));
}
