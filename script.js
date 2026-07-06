const supabaseUrl = "https://vvrowirpuyrpqpnrsoih.supabase.co";

const supabaseKey = "sb_publishable_kDZyAjQpBCJdnTGsP48wkQ_JY4ibe9-";

const supabaseClient = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

(function () {
    'use strict';

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
  });

  // ===== MOBILE HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const toggleMenu = (e) => {
    e.stopPropagation();
    navLinks.classList.toggle('open');
    // Animate hamburger lines
    hamburger.classList.toggle('open');
    // Prevent body scroll when mobile menu is open
    document.body.classList.toggle('no-scroll');
  };

  const closeMenu = () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

// ===== RESERVATION FORM =====

const form = document.getElementById("reservationForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const btn = form.querySelector(".btn");
    const originalText = btn.textContent;

    btn.classList.add("btn--loading");
    btn.textContent = "Saving...";

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const reservation_date = document.getElementById("date").value;
    const reservation_time = document.getElementById("time").value;
    const guests = Number(document.getElementById("guests").value);
    const message = document.getElementById("message").value;

    const { error } = await supabaseClient
        .from("reservations")
        .insert([
            {
                name,
                email,
                phone,
                reservation_date,
                reservation_time,
                guests,
                message
            }
        ]);

    btn.classList.remove("btn--loading");

    if (error) {
        console.error(error);
        alert("Error: " + error.message);
        btn.textContent = originalText;
        return;
    }

    btn.classList.add("btn--success");
    btn.textContent = "✓ Reservation Confirmed!";

    form.reset();

    setTimeout(() => {
        btn.classList.remove("btn--success");
        btn.textContent = originalText;
    }, 2000);

});

  // ===== SMOOTH SCROLL REVEAL (Intersection Observer) =====
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        // Unobserve after reveal for performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Elements to animate on scroll
  const animatedElements = [
    ...document.querySelectorAll('.menu-card'),
    ...document.querySelectorAll('.review-card'),
    ...document.querySelectorAll('.gallery-item'),
    ...document.querySelectorAll('.about-grid > *'),
    ...document.querySelectorAll('.hero-content > *')
  ];

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    observer.observe(el);
  });

  // ===== PARALLAX EFFECT FOR HERO (optional enhancement) =====
  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image img');

  if (hero && heroImage) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const heroHeight = hero.offsetHeight;
      
      // Only apply if hero is in viewport
      if (scrolled < heroHeight) {
        const translateY = scrolled * 0.05;
        heroImage.style.transform = `translateY(${translateY}px)`;
      }
    });
  }

  // ===== ACTIVE NAV LINK HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinksAll.forEach(link => {
      link.style.color = '';
      link.style.fontWeight = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = '#c9a87c';
        link.style.fontWeight = '600';
      }
    });
  });

  // ===== KEYBOARD ACCESSIBILITY FOR HAMBURGER =====
  hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      navLinks.classList.toggle('open');
    }
  });

  // Set aria-expanded attribute for accessibility
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Toggle navigation menu');

  const updateAria = () => {
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  };

  // Watch for class changes on navLinks
  const observerAria = new MutationObserver(updateAria);
  observerAria.observe(navLinks, { attributes: true, attributeFilter: ['class'] });

  console.log('✨ Élevé — Premium Restaurant website loaded.');
})();