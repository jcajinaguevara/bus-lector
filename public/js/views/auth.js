import { api } from '../api.js';
import { renderFigure } from '/shared/art.js';
import { onLoggedIn, go } from '../app.js';

export async function authView(root, mode) {
  const isReg = mode === 'register';
  root.innerHTML = `
    <main class="screen" style="max-width:520px">
      <div class="auth-hero">${renderFigure('bus', { size: 200, title: 'Bus escolar' })}
        <h1>Bus Lector</h1>
        <p>Sílaba a sílaba, de escuela en escuela.</p></div>
      <form class="panel" novalidate>
        <h2>${isReg ? 'Crea tu cuenta de mamá o papá' : 'Entra con tu cuenta'}</h2>
        <div class="error" hidden role="alert"></div>
        ${isReg ? `<label class="field"><span>Tu nombre</span><input name="name" autocomplete="name" required maxlength="40"></label>` : ''}
        <label class="field"><span>Correo</span><input name="email" type="email" autocomplete="email" inputmode="email" required></label>
        <label class="field"><span>Contraseña</span><input name="password" type="password" autocomplete="${isReg ? 'new-password' : 'current-password'}" required minlength="8">
          ${isReg ? '<small>Mínimo 8 caracteres.</small>' : ''}</label>
        ${isReg ? `<label class="field"><span>PIN parental (4 números)</span>
          <input name="pin" type="password" inputmode="numeric" pattern="\\d{4}" maxlength="4" autocomplete="off" required>
          <small>Lo pedimos para salir del modo niño, reiniciar o borrar perfiles.</small></label>` : ''}
        <button class="btn green block" type="submit">${isReg ? 'Crear cuenta' : 'Entrar'}</button>
        <p style="text-align:center;margin:14px 0 0">
          <button type="button" class="link" data-switch>${isReg ? 'Ya tengo cuenta: entrar' : 'No tengo cuenta: crear una'}</button></p>
      </form>
    </main>`;

  const form = root.querySelector('form');
  const err = root.querySelector('.error');
  root.querySelector('[data-switch]').addEventListener('click', () => go(isReg ? '#/login' : '#/registro'));
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const data = Object.fromEntries(new FormData(form));
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    try {
      const out = await api.post(isReg ? '/api/auth/register' : '/api/auth/login', data);
      onLoggedIn(out.parent);
    } catch (ex) {
      err.textContent = ex.message;
      err.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });
}
