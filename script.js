/* ============================================================
   INTERACTIVITY — script.js
   Dark mode, navbar, smooth scroll, form, animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ========== DARK MODE TOGGLE ==========
  const darkToggle = document.getElementById('darkToggle');
  const body = document.body;

  // Check saved preference
  if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark');
    darkToggle.textContent = '☀️';
  }

  darkToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    darkToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
  });

  // ========== NAVBAR SCROLL EFFECT ==========
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  });

  // ========== MOBILE NAV TOGGLE ==========
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.textContent = '☰';
    });
  });

  // ========== SMOOTH SCROLL (offset for fixed navbar) ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ========== CONTACT FORM ==========
  const form = document.getElementById('estimateForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      // Simulate form submission (replace with real Formspree endpoint)
      // To make this live: replace the URL below with your Formspree endpoint
      // and uncomment the fetch() block

      const formData = new FormData(form);

      // Simulated delay for demo
      await new Promise(resolve => setTimeout(resolve, 800));

      // UNCOMMENT FOR LIVE SUBMISSION:
      /*
      try {
        const response = await fetch('https://formspree.io/f/your-form-id', {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error('Failed to send');
      } catch (error) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        alert('Something went wrong. Please call us at (555) 234-5678.');
        return;
      }
      */

      // Show success
      form.style.display = 'none';
      formSuccess.style.display = 'block';
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
    });
  }

  // ========== LOAD CONFIG DATA (dynamic from config.js) ==========
  if (typeof CONFIG !== 'undefined') {
    const brandEl = document.getElementById('brandName');
    if (brandEl && CONFIG.business) {
      brandEl.textContent = CONFIG.business.name.split(' ')[0] || 'ProFlow';
    }
    console.log('✅ Config loaded:', CONFIG.business.name);
    console.log('📋 To customize this template, edit core/config.js');
  }

  // ========== PROMO BAR CLOSE ==========
  const promoBar = document.getElementById('promoBar');
  const promoClose = document.getElementById('promoClose');

  // Offset navbar below promo bar
  if (promoBar && navbar) {
    const adjustNav = () => { navbar.style.top = promoBar.offsetHeight + 'px'; };
    adjustNav();
    window.addEventListener('resize', adjustNav);
  }

  if (promoClose && promoBar) {
    promoClose.addEventListener('click', () => {
      promoBar.style.transition = 'all 0.3s ease';
      promoBar.style.maxHeight = promoBar.offsetHeight + 'px';
      requestAnimationFrame(() => {
        promoBar.style.maxHeight = '0';
        promoBar.style.padding = '0';
        promoBar.style.overflow = 'hidden';
        promoBar.style.opacity = '0';
        navbar.style.top = '0';
      });
      // Adjust navbar position after promo bar closes
      setTimeout(() => {
        promoBar.style.display = 'none';
      }, 300);
    });
  }

  // ========== LIVE "WE'RE OPEN" BADGE ==========
  const openBadge = document.getElementById('openBadge');
  const openBadgeText = document.getElementById('openBadgeText');
  if (openBadge && openBadgeText) {
    const updateOpenBadge = () => {
      const now = new Date();
      const day = now.getDay(); // 0=Sun, 6=Sat
      const hour = now.getHours();
      const minute = now.getMinutes();
      const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

      let isOpen = false;
      let statusText = '';

      if (day >= 1 && day <= 5) {
        // Mon-Fri: 7AM-7PM
        if (hour >= 7 && hour < 19) {
          isOpen = true;
          statusText = `Open Now — Until 7:00 PM (Current: ${timeStr})`;
        } else if (hour < 7) {
          statusText = `Closed — Opens at 7:00 AM Today`;
        } else {
          statusText = `Closed — Opens 7:00 AM Tomorrow`;
        }
      } else if (day === 6) {
        // Sat: 8AM-4PM
        if (hour >= 8 && hour < 16) {
          isOpen = true;
          statusText = `Open Now — Until 4:00 PM (Current: ${timeStr})`;
        } else if (hour < 8) {
          statusText = `Closed — Opens at 8:00 AM Today`;
        } else {
          statusText = `Closed — Opens Monday 7:00 AM`;
        }
      } else {
        statusText = `Closed — Opens Monday 7:00 AM`;
      }

      if (isOpen) {
        openBadge.classList.remove('closed');
        openBadgeText.textContent = statusText;
      } else {
        openBadge.classList.add('closed');
        openBadgeText.textContent = statusText;
      }
    };

    updateOpenBadge();
    setInterval(updateOpenBadge, 60000); // Update every minute
  }

  // ========== SCROLL ANIMATIONS (updated) ==========
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      '.service-card, .why-us-item, .testimonial-card, .pricing-card, .area-tag, .coupon-card, .tip-card, .stat-item, .membership-card, .trust-item'
    );

    elements.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 80;

      if (isVisible && !el.classList.contains('animated')) {
        el.classList.add('animated');
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.5s ease ${index * 0.05}s`;

        requestAnimationFrame(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
      }
    });
  };

  // Initial check + scroll listener
  animateOnScroll();
  window.addEventListener('scroll', animateOnScroll, { passive: true });

  console.log('🏠 ProFlow Home Services Template — Pro Edition Ready');
  console.log('💡 Customize in core/config.js | Deploy with Netlify | Form via Formspree');
  console.log('📊 Features: Live open badge | Coupons | Membership | Stats bar | Expert tips');
});
