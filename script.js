// Scroll animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Set min date to today
const dateInput = document.getElementById('f-date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;

function generateRef() {
  return 'SWJ-' + Math.floor(100000 + Math.random() * 900000);
}

function openModal(source) {
  const name = document.getElementById('f-name')?.value || 'Valued Guest';
  const phone = document.getElementById('f-phone')?.value || '—';
  const service = document.getElementById('f-service')?.value || 'Consultation';
  const date = document.getElementById('f-date')?.value;
  const time = document.getElementById('f-time')?.value || '—';

  const dateStr = date ? new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'To be confirmed';

  document.getElementById('modal-details').innerHTML = `
    <strong>Name:</strong> ${name || 'Valued Guest'}<br>
    <strong>Service:</strong> ${service || 'Consultation'}<br>
    <strong>Date & Time:</strong> ${dateStr} at ${time}<br>
    <strong>Salon:</strong> Swajal Makeover, Ranchi
  `;
  document.getElementById('modal-ref').textContent = 'Ref: ' + generateRef();
  document.getElementById('modal-phone').textContent = phone !== '—' ? phone : 'your number';
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function submitForm() {
  openModal('form');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

