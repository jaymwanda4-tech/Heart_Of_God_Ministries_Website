document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);

    // Placeholder: replace with your backend endpoint later
    alert('Thank you! Your message has been received.');
    form.reset();
  });
});