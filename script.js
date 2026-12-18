// Mobile menu
const menu = document.getElementById('menu');
document.getElementById('menuBtn').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal
const items = document.querySelectorAll('.card, .game, .section h2, .legal h3');
items.forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
items.forEach(el => io.observe(el));

// Count-up numbers
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const t = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n;
    if (n >= target) clearInterval(t);
  }, 30);
});

// Contact form: opens the visitor's email app with the message filled in
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  const note = document.getElementById('formNote');
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    note.textContent = 'Please fill in all fields with a valid email.';
    return;
  }
  const to = document.getElementById('emailLink').textContent;
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + msg);
  window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Message from ' + name) + '&body=' + body;
  note.textContent = 'Opening your email app...';
});
