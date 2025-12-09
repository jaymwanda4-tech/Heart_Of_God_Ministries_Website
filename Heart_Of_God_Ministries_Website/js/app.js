// Load header and footer components into elements with data-include
async function includeComponents() {
  const includes = document.querySelectorAll('[data-include]');
  for (const el of includes) {
    const file = el.getAttribute('data-include');
    try {
      const res = await fetch(file);
      const html = await res.text();
      el.innerHTML = html;
      if (file.includes('header.html')) setActiveNav();
      if (file.includes('footer.html')) setYear();
    } catch (e) {
      console.warn('Include failed for', file, e);
    }
  }
}

function setActiveNav() {
  const links = document.querySelectorAll('nav a');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
}

function setYear() {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', includeComponents);