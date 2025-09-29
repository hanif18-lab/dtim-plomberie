// Utilities
(function init() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Expand only one FAQ at a time (optional UX)
  const details = document.querySelectorAll('#faq details');
  details.forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open) {
        details.forEach(other => { if (other !== d) other.removeAttribute('open'); });
      }
    });
  });

  // Enhance WhatsApp links: try deep link then fallback
  const waLinks = document.querySelectorAll('a[id^="whatsapp-"]');
  waLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      try {
        const url = new URL(link.href);
        const phone = '22951745385';
        const text = url.searchParams.get('text') || '';
        const deep = `whatsapp://send?phone=${phone}&text=${text}`;
        const fallback = `https://api.whatsapp.com/send?phone=${phone}&text=${text}`;

        // On mobile, deep link should open the app. We'll attempt it first.
        const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (isMobile) {
          e.preventDefault();
          // Attempt deep link
          window.location.href = deep;
          // After a short delay, go to web fallback if app not opened
          setTimeout(() => {
            window.location.href = fallback;
          }, 1200);
        }
      } catch (_) {
        // ignore
      }
    });
  });
})();

// Contact form -> send via email client and also offer WhatsApp fallback
window.handleContactSubmit = function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const message = form.message.value.trim();

  const subject = encodeURIComponent('Demande de rappel — DTIM Plomberie (Porto Novo, Ouémé)');
  const body = encodeURIComponent(`Nom: ${name}\nTéléphone: ${phone}\n\nMessage:\n${message}`);

  // Try mailto
  const mailto = `mailto:contact@dtim-plomberie.fr?subject=${subject}&body=${body}`;
  window.location.href = mailto;

  // Also open WhatsApp in a new tab with a concise version
  const waText = encodeURIComponent(`Bonjour DTIM, je m'appelle ${name}. Tel: ${phone}. ${message}`);
  const waUrl = `https://api.whatsapp.com/send?phone=22951745385&text=${waText}`;
  window.open(waUrl, '_blank', 'noopener');

  form.reset();
  return false;
}; 