// Contact form handler
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const message = form.message.value.trim();

    if (!name) {
      alert('Please enter your name.');
      return;
    }

    // Build WhatsApp message
    const text = encodeURIComponent(
      `Hello Hair Studio de Luxe!\n\nName: ${name}\nPhone: ${phone || 'N/A'}\nService: ${service || 'N/A'}\nMessage: ${message || 'N/A'}`
    );
    window.open(`https://wa.me/919072033320?text=${text}`, '_blank');
  });
}
