/* ---------- Fade in on scroll ----------
   Content fades and slides up as it scrolls into view,
   and fades back out when it scrolls away.
   The styles are in style.css under "Fade in on scroll".
   To fade in something else, add its selector to REVEAL below
   AND to the two matching lists in style.css. */

const REVEAL = [
  '.section-head',          /* homepage section headings */
  '.tile',                  /* homepage tiles */
  '.project-head',          /* project page title and description */
  '.set-title',             /* project image set headings */
  '.set-title + p',         /* ...and the line under them */
  '.gallery figure',        /* project images */
  '.about-photo',           /* About page photo */
  '.about-text > *'         /* About page text, one block at a time */
].join(', ');

const STAGGER_MS = 90; // delay between items that appear at the same time

// Hide items only when the browser can show them again; otherwise leave the page as is
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('reveal-on');

  document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
      // Fade in what scrolled into view, one after another
      entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
        entry.target.style.transitionDelay = `${i * STAGGER_MS}ms`;
        entry.target.classList.add('is-visible');
      });
      // Fade out what scrolled away, right away (no stagger)
      entries.filter((entry) => !entry.isIntersecting).forEach((entry) => {
        entry.target.style.transitionDelay = '0ms';
        entry.target.classList.remove('is-visible');
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll(REVEAL).forEach((el) => observer.observe(el));
  });
}
