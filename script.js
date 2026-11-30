const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const sections = [...document.querySelectorAll('main section[id], header[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
sections.forEach(section => observer.observe(section));

document.querySelectorAll('.accordion article button').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('article');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion article').forEach(row => {
      row.classList.remove('open');
      row.querySelector('b').textContent = '+';
    });
    if (!isOpen) {
      item.classList.add('open');
      button.querySelector('b').textContent = '−';
    }
  });
});

const treatmentModal = document.getElementById('treatment-modal');
const privacyModal = document.getElementById('privacy-modal');

function openModal(modal) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal(modal) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('view-all').addEventListener('click', () => openModal(treatmentModal));
document.getElementById('privacy-button').addEventListener('click', () => openModal(privacyModal));

document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', event => {
    if (event.target === modal || event.target.classList.contains('modal-close')) closeModal(modal);
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelectorAll('.modal.open').forEach(closeModal);
});

const form = document.getElementById('contact-form');
form.onsubmit = event => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  status.textContent = 'Thank you! Your request is ready to be shared with the clinic.';
  form.reset();
};
