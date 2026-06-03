document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header & Scroll progress
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      burger.classList.toggle('toggle');
      
      // Hamburger animation
      const spans = burger.querySelectorAll('span');
      if (burger.classList.contains('toggle')) {
        spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when clicking links
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('toggle');
        burger.querySelectorAll('span').forEach(span => span.style.transform = 'none');
        burger.querySelectorAll('span')[1].style.opacity = '1';
      });
    });
  }

  // 3. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  // 4. Honey Varieties filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const varietyCards = document.querySelectorAll('.variety-card');

  if (filterBtns.length > 0 && varietyCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Toggle active button class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        varietyCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // 5. Contact Form Simulation
  const contactForm = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      
      // Simulate loading state
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending details...';
      
      setTimeout(() => {
        // Clear inputs
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        
        // Show status
        formStatus.textContent = 'Thank you! Your message has been sent successfully. One of our honey specialists will contact you shortly.';
        formStatus.className = 'form-status success';
        
        // Hide status after 6 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 6000);
      }, 1500);
    });
  }

  // 6. Flying Bee Alternating Paths with Delay
  const bee = document.querySelector('.flying-bee');
  if (bee) {
    let currentPath = 1;

    function triggerFlight() {
      bee.classList.add(`path-${currentPath}`);
    }

    bee.addEventListener('animationend', () => {
      bee.classList.remove(`path-${currentPath}`);
      currentPath = currentPath === 1 ? 2 : 1;
      // Start the next flight after a 6-second delay interval
      setTimeout(triggerFlight, 6000);
    });

    // Initial trigger 3 seconds after page load
    setTimeout(triggerFlight, 3000);
  }
});
