export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function smoothScrollTo(id) {
  const target = document.getElementById(id.replace(/^#/, ''));
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}
