// K28 Global Travels - Premium Landing Page Logic

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. INITIALIZE LUCIDE ICONS
  // ==========================================
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // ==========================================
  // 2. GLOBAL PRELOADER DISMISS
  // ==========================================
  const preloader = document.getElementById('global-preloader');
  if (preloader) {
    const dismissPreloader = () => {
      setTimeout(() => {
        preloader.classList.add('opacity-0');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 700); // Wait for fade-out transition
      }, 500); // Visual pause for premium look
    };

    if (document.readyState === 'complete') {
      dismissPreloader();
    } else {
      window.addEventListener('load', dismissPreloader);
    }
    
    // Fallback in case load event hangs
    setTimeout(() => {
      if (preloader.style.display !== 'none') {
        preloader.classList.add('opacity-0');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 700);
      }
    }, 3000);
  }

  // ==========================================
  // 3. SCROLL PROGRESS BAR & STICKY NAVIGATION
  // ==========================================
  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.getElementById('main-header');
  const mobileStickyCta = document.getElementById('mobile-sticky-cta');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Update progress bar
    if (progressBar && docHeight > 0) {
      const scrollPercent = (scrollY / docHeight) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Shrink header and add backdrop blur on scroll
    if (header) {
      if (scrollY > 20) {
        header.classList.add('nav-scrolled');
      } else {
        header.classList.remove('nav-scrolled');
      }
    }



    // Toggle Mobile Sticky CTA (appears after hero height, ~700px)
    if (mobileStickyCta) {
      if (scrollY > 650) {
        mobileStickyCta.classList.remove('translate-y-full');
      } else {
        mobileStickyCta.classList.add('translate-y-full');
      }
    }
  });



  // ==========================================
  // 4. MOBILE DRAWER NAVIGATION MENU
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');
  const mobileNavBackdrop = document.getElementById('mobile-nav-backdrop');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    const isOpen = mobileNavMenu.classList.contains('translate-x-0');
    
    if (isOpen) {
      // Close Menu
      mobileNavMenu.classList.remove('translate-x-0');
      mobileNavMenu.classList.add('translate-x-full');
      mobileNavBackdrop.classList.add('opacity-0');
      setTimeout(() => {
        mobileNavBackdrop.classList.add('hidden');
      }, 300);
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileNavMenu.setAttribute('aria-hidden', 'true');
    } else {
      // Open Menu
      mobileNavBackdrop.classList.remove('hidden');
      setTimeout(() => {
        mobileNavBackdrop.classList.remove('opacity-0');
      }, 10);
      mobileNavMenu.classList.remove('translate-x-full');
      mobileNavMenu.classList.add('translate-x-0');
      menuIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
      mobileNavMenu.setAttribute('aria-hidden', 'false');
    }
  }

  if (mobileMenuBtn && mobileNavMenu && mobileNavBackdrop) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    mobileNavBackdrop.addEventListener('click', toggleMobileMenu);
    
    // Close mobile drawer when clicking a link
    mobileLinks.forEach(link => {
      link.addEventListener('click', toggleMobileMenu);
    });
  }

  // ==========================================
  // 5. INTERSECTION OBSERVER FOR SCROLL REVEALS
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Reveal once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // ==========================================
  // 6. VISA TIMELINE PROGRESS FILL & NODES
  // ==========================================
  const timelineSteps = document.querySelectorAll('.timeline-step');
  const progressLine = document.getElementById('timeline-progress-line');

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('node-active');
      } else if (entry.boundingClientRect.top > 0) {
        // If scrolling back up, deactivate future steps
        entry.target.classList.remove('node-active');
      }
    });

    // Update progress line height based on activated steps
    const activeNodes = document.querySelectorAll('.timeline-step.node-active');
    if (progressLine && timelineSteps.length > 0) {
      const activeCount = activeNodes.length;
      if (activeCount === 0) {
        progressLine.style.height = '0%';
      } else {
        const fillPercentage = ((activeCount - 1) / (timelineSteps.length - 1)) * 100;
        progressLine.style.height = `${Math.min(100, Math.max(0, fillPercentage))}%`;
      }
    }
  }, {
    threshold: 0.6,
    rootMargin: '0px 0px -10% 0px'
  });

  timelineSteps.forEach(step => {
    timelineObserver.observe(step);
  });

  // ==========================================
  // 7. DESTINATIONS CAROUSEL SLIDE SYSTEM
  // ==========================================
  const slider = document.getElementById('dest-slider');
  const prevBtn = document.getElementById('dest-prev');
  const nextBtn = document.getElementById('dest-next');

  if (slider && prevBtn && nextBtn) {
    const scrollAmount = 350; // Approximates card width
    
    prevBtn.addEventListener('click', () => {
      slider.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    });

    nextBtn.addEventListener('click', () => {
      slider.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 8. TESTIMONIALS SLIDING CAROUSEL
  // ==========================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.test-dot');
  let currentSlide = 0;
  let slideInterval;

  function showTestimonial(index) {
    if (slides.length === 0) return;
    
    // Keep index in range
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    
    // Hide active slide, show target slide
    slides.forEach((slide, idx) => {
      if (idx === index) {
        slide.classList.remove('hidden');
        // Minor fade-in animation trigger
        slide.style.opacity = '0';
        setTimeout(() => { slide.style.opacity = '1'; }, 50);
      } else {
        slide.classList.add('hidden');
      }
    });

    // Update active dot indicators
    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.remove('bg-gray-300');
        dot.classList.add('bg-primary');
      } else {
        dot.classList.remove('bg-primary');
        dot.classList.add('bg-gray-300');
      }
    });

    currentSlide = index;
  }

  function startAutoSlide() {
    slideInterval = setInterval(() => {
      showTestimonial(currentSlide + 1);
    }, 6000);
  }

  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  // Bind dots to specific slides
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showTestimonial(idx);
      resetAutoSlide();
    });
  });

  // Start auto play
  if (slides.length > 0) {
    startAutoSlide();
  }

  // ==========================================
  // 9. ANIMATED STATISTICS COUNTER
  // ==========================================
  const counters = document.querySelectorAll('.stat-counter');
  
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const targetValue = parseInt(counter.getAttribute('data-target'), 10);
        
        let currentValue = 0;
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / targetValue), 10);
        
        const timer = setInterval(() => {
          currentValue += Math.ceil(targetValue / (duration / stepTime));
          if (currentValue >= targetValue) {
            counter.textContent = targetValue;
            clearInterval(timer);
          } else {
            counter.textContent = currentValue;
          }
        }, stepTime);
        
        observer.unobserve(counter); // Animate once
      }
    });
  }, {
    threshold: 0.5
  });

  counters.forEach(c => {
    counterObserver.observe(c);
  });

  // ==========================================
  // 10. DIALOG MODAL CONTROLLER
  // ==========================================
  const modal = document.getElementById('consultation-modal');
  const openModalButtons = document.querySelectorAll('[data-dialog-target="consultation-modal"]');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const successCloseBtn = document.getElementById('success-close-btn');
  const form = document.getElementById('consultation-form');
  const successMsg = document.getElementById('modal-success-msg');

  function openDialogModal() {
    if (modal) {
      modal.showModal();
      document.body.style.overflow = 'hidden'; // Stop body scrolling
    }
  }

  function closeDialogModal() {
    if (modal) {
      modal.close();
      document.body.style.overflow = ''; // Re-enable body scrolling
      // Reset form states
      if (form) form.reset();
      if (successMsg) successMsg.classList.add('hidden');
    }
  }

  openModalButtons.forEach(btn => {
    btn.addEventListener('click', openDialogModal);
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeDialogModal);
  }
  if (successCloseBtn) {
    successCloseBtn.addEventListener('click', closeDialogModal);
  }

  // Close modal when clicking outside (on the backdrop)
  if (modal) {
    modal.addEventListener('click', (e) => {
      const dialogDimensions = modal.getBoundingClientRect();
      if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
      ) {
        closeDialogModal();
      }
    });
  }

  // Consultation Form submission handling
  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Animate transition to success view
      successMsg.classList.remove('hidden');
      successMsg.style.opacity = '0';
      setTimeout(() => {
        successMsg.style.opacity = '1';
      }, 50);
    });
  }

  // ==========================================
  // 11. BUTTON RIPPLE EFFECT
  // ==========================================
  const rippleButtons = document.querySelectorAll('.ripple-btn');
  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

});
