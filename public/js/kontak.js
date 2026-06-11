// ==================== FORM SUBMISSION ====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert('Pesan Anda telah berhasil dikirim! Kami akan segera menghubungi Anda.');
        contactForm.reset();
      }
    })
    .catch(err => {
      console.error('Error:', err);
      alert('Gagal mengirim pesan');
    });
  });
}
