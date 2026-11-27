// 1. Add shadow to sticky navbar on scroll
const navbar = document.querySelector('.custom-navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// 2. Set active link on click + close offcanvas on mobile after clicking a link
const offcanvasEl = document.getElementById('offcanvasNavbar');
const offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);

document.querySelectorAll('#offcanvasNavbar .nav-link:not(.dropdown-toggle), #offcanvasNavbar .dropdown-item')
  .forEach(link => {
    link.addEventListener('click', () => {
      // Update active state
      document.querySelectorAll('#offcanvasNavbar .nav-link')
        .forEach(l => l.classList.remove('active'));
      const parentLink = link.closest('.dropdown')?.querySelector('.nav-link') || link;
      parentLink.classList.add('active');

      // Close offcanvas if it's open (mobile)
      if (offcanvasEl.classList.contains('show')) offcanvas.hide();
    });
  });

// 3. Optional: update active link while scrolling (scrollspy alternative)
// Bootstrap has built-in scrollspy - add to <body>: data-bs-spy="scroll" data-bs-target="#offcanvasNavbar" data-bs-root-margin="0px 0px -70%" tabindex="0"