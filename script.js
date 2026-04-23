// ---------- Mobile Menu Toggle ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when link clicked (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---------- Dynamic Year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Booking Form ----------
const form = document.getElementById('bookingForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const service = data.get('service');
  const phone = data.get('phone');
  const date = data.get('date');
  const time = data.get('time');
  const notes = data.get('message');

  // Basic phone validation
  if (!/^[0-9+\-\s]{7,15}$/.test(phone)) {
    formMsg.style.color = '#c2185b';
    formMsg.textContent = 'Please enter a valid phone number.';
    return;
  }

  // Build WhatsApp message and send to spa's WhatsApp number
  const spaWhatsApp = '919664361536'; // Pink Rose Thai Spa WhatsApp
  const waMessage =
    `*New Booking Request - Pink Rose Thai Spa*%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Service:* ${encodeURIComponent(service)}%0A` +
    `*Date:* ${encodeURIComponent(date)}%0A` +
    `*Time:* ${encodeURIComponent(time)}%0A` +
    (notes ? `*Notes:* ${encodeURIComponent(notes)}%0A` : '') +
    `%0APlease confirm my appointment. Thank you!`;

  const waURL = `https://wa.me/${spaWhatsApp}?text=${waMessage}`;

  formMsg.style.color = '#2e7d32';
  formMsg.textContent = `Thank you ${name}! Opening WhatsApp to send your ${service} booking for ${date} at ${time}...`;

  // Open WhatsApp in a new tab so the message is delivered to the spa
  window.open(waURL, '_blank');

  form.reset();

  // Clear message after 6 seconds
  setTimeout(() => (formMsg.textContent = ''), 6000);
});

// Set min date to today
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

// ---------- Scroll Reveal Animation ----------
const revealTargets = document.querySelectorAll('.section, .card, .testimonial, .gallery-item');
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));

// ---------- Navbar Shadow on Scroll ----------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.style.boxShadow = '0 4px 18px rgba(0,0,0,.08)';
  } else {
    navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,.05)';
  }
});
