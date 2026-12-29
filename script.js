const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-plan]').forEach(button => {
  button.addEventListener('click', () => {
    const serviceSelect = document.querySelector('select[name="service"]');
    if (serviceSelect) serviceSelect.value = 'Multiple Services / Custom Plan';
    const message = document.querySelector('textarea[name="message"]');
    if (message) message.value = `I'm interested in the ${button.dataset.plan} monthly package. Please share more details.`;
  });
});

document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`New P++ website enquiry — ${form.get('business')}`);
  const body = encodeURIComponent(
`Hello P++,

I'd like to discuss a project.

Name: ${form.get('name')}
Business: ${form.get('business')}
Email: ${form.get('email')}
Service: ${form.get('service')}

Goals / details:
${form.get('message') || 'Not provided'}

Thank you.`
  );
  window.location.href = `mailto:pincrements@gmail.com?subject=${subject}&body=${body}`;
});