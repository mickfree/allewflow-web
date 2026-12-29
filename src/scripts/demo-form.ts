// Envía la solicitud de demo por Web3Forms, que la reenvía al correo de la empresa
export function initDemoForm() {
  const form = document.querySelector<HTMLFormElement>('[data-demo-form]');
  if (!form) return;
  const button = form.querySelector('button')!;
  const message = form.querySelector<HTMLElement>('[data-demo-message]')!;
  const done = document.querySelector<HTMLElement>('[data-demo-done]')!;
  const label = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    message.textContent = '';
    button.disabled = true;
    button.textContent = 'Enviando…';
    try {
      if (!data.access_key) throw new Error('Falta web3formsKey en src/data/site.ts');
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, subject: `Solicitud de demo: ${data.name}` }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(`Web3Forms respondió ${response.status}`);
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (error) {
      console.error('[demo]', error);
      message.textContent = form.dataset.error!;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}
