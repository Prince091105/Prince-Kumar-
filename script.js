// Mobile nav toggle & simple smooth scroll
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');

  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    if(nav.classList.contains('open')){
      nav.style.display = 'flex';
    } else {
      nav.style.display = '';
    }
  });

  // Smooth scrolling for same-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav after clicking
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          nav.style.display = '';
        }
      }
    });
  });

  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple form handling (no backend)
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(!name || !email || !message){
      formMsg.textContent = 'Please complete all fields.';
      return;
    }

    // Basic email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      formMsg.textContent = 'Please enter a valid email.';
      return;
    }

    // Fake "sent" experience
    formMsg.textContent = 'Sending…';
    setTimeout(() => {
      formMsg.textContent = 'Message sent! I will get back to you soon.';
      form.reset();
    }, 900);
  });
});
