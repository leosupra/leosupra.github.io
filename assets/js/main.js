(function () {
  "use strict";

  const header = document.querySelector('#header');
  const navbar = document.querySelector('#navbar');
  const navLinks = document.querySelectorAll('#navbar .scrollto');
  const menuToggle = document.querySelector('.mobile-nav-toggle');
  const backToTop = document.querySelector('.back-to-top');

  const scrollToSection = (section) => {
    window.scrollTo({
      top: section.offsetTop - header.offsetHeight,
      behavior: 'smooth'
    });
  };

  const toggleMenu = () => {
    navbar.classList.toggle('navbar-mobile');
    menuToggle.classList.toggle('bi-list');
    menuToggle.classList.toggle('bi-x');
  };

  const onScroll = () => {
    const scrolled = window.scrollY > 100;
    header.classList.toggle('header-scrolled', scrolled);
    backToTop.classList.toggle('active', scrolled);

    const position = window.scrollY + 200;
    navLinks.forEach((link) => {
      const section = document.querySelector(link.hash);
      const top = section.offsetTop;
      link.classList.toggle('active', position >= top && position <= top + section.offsetHeight);
    });
  };

  menuToggle.addEventListener('click', toggleMenu);

  document.querySelectorAll('.scrollto').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (navbar.classList.contains('navbar-mobile')) toggleMenu();
      scrollToSection(document.querySelector(link.hash));
    });
  });

  document.addEventListener('scroll', onScroll);

  window.addEventListener('load', () => {
    onScroll();

    const target = document.getElementById(window.location.hash.slice(1));
    if (target) scrollToSection(target);

    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true
    });
  });
})();
