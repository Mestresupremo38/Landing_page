(() => {
  const panel = document.getElementById('contact-panel');
  const messagePreview = document.getElementById('message-preview');
  const copyStatus = document.getElementById('copy-status');
  const config = window.PHOTOGRAPHER_CONFIG || {};
  let contactTrigger;
  document.getElementById('year').textContent = new Date().getFullYear();
  const messageFor = service => 'Olá, ' + (config.photographerName || 'Tomás') + '! Vi seu site e gostaria de conversar sobre ' + (service || 'fotografia para meu casamento') + '.\nData: __\nLocal: __\nPodemos consultar a disponibilidade e combinar uma conversa?';

  document.querySelectorAll('[data-contact]').forEach(button => {
    button.addEventListener('click', () => {
      const message = messageFor(button.dataset.service);
      const number = String(config.whatsappNumber || '').replace(/\D/g, '');
      if (/^[1-9]\d{9,14}$/.test(number)) {
        window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
        window.dispatchEvent(new CustomEvent('photographer:contact', {
          detail: { service: button.dataset.service || 'geral', source: button.closest('section')?.id || (button.closest('header') ? 'cabecalho' : 'flutuante') }
        }));
        return;
      }
      contactTrigger = button;
      messagePreview.value = message;
      copyStatus.textContent = '';
      panel.hidden = false;
      messagePreview.focus({ preventScroll: true });
      panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
    });
  });

  document.getElementById('close-contact').addEventListener('click', () => {
    panel.hidden = true;
    contactTrigger?.focus({ preventScroll: true });
  });

  document.getElementById('copy-message').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(messagePreview.value);
      copyStatus.textContent = 'Mensagem copiada. Você pode colar no WhatsApp.';
    } catch {
      messagePreview.focus();
      messagePreview.select();
      copyStatus.textContent = 'A cópia automática não está disponível. A mensagem está selecionada para você copiar.';
    }
  });


  const dialog = document.getElementById('photo-dialog');
  const photoStatus = document.getElementById('photo-status');
  const enlarged = document.getElementById('enlarged-photo');
  const photos = [...document.querySelectorAll('[data-photo]')];
  let current = 0;
  enlarged.addEventListener('load', () => { photoStatus.textContent = ''; });
  enlarged.addEventListener('error', () => { photoStatus.textContent = 'Não foi possível carregar esta foto. Tente a próxima ou feche para voltar à seleção.'; });

  function showPhoto(index) {
    if (!photos.length) return;
    current = (index + photos.length) % photos.length;
    const selected = photos[current];
    photoStatus.textContent = 'Carregando fotografia…';
    enlarged.alt = selected.querySelector('img').alt;
    enlarged.src = selected.dataset.photo;
    if (enlarged.complete && enlarged.naturalWidth) photoStatus.textContent = '';
    document.getElementById('photo-caption').textContent = selected.dataset.caption;
    document.getElementById('photo-counter').textContent = (current + 1) + ' de ' + photos.length;
  }
  photos.forEach((photo, index) => photo.addEventListener('click', () => {
    showPhoto(index);
    dialog.showModal();
  }));
  document.getElementById('previous-photo').addEventListener('click', () => showPhoto(current - 1));
  document.getElementById('next-photo').addEventListener('click', () => showPhoto(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(current + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(current - 1); }
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
