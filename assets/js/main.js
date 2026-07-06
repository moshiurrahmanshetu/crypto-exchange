/**
 * Premium Crypto Exchange Template Foundation JS
 * Custom Animations & Event Handling Engine
 * Author: AI Coding Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Theme Switcher Logic ---
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleUI(savedTheme);
  };

  const toggleTheme = () => {
    // Add theme-switching class to disable transitions for layout properties temporarily
    document.documentElement.classList.add('theme-switching');

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Switch the theme instantly
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeToggleUI(nextTheme);

    // Notify any active charts or other components
    window.dispatchEvent(new Event('themeChanged'));

    // Remove switching class after a short delay
    setTimeout(() => {
      document.documentElement.classList.remove('theme-switching');
    }, 150);
  };

  const updateThemeToggleUI = (theme) => {
    const toggleBtns = document.querySelectorAll('#theme-toggle-btn-header, [data-tooltip="Toggle UI Color Mode"], [data-tooltip="Toggle Theme Mode"]');
    toggleBtns.forEach(btn => {
      btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    });
  };

  // Add event listeners to all theme toggles globally
  document.querySelectorAll('#theme-toggle-btn-header, [data-tooltip="Toggle UI Color Mode"], [data-tooltip="Toggle Theme Mode"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleTheme();
    });
  });

  // Expose toggleTheme globally for any legacy inline onclick handlers
  window.toggleTheme = toggleTheme;

  // Initialize theme instantly on DOM load
  initTheme();

  // --- Global Profile Synchronizer ---
  const syncGlobalHeaderProfile = () => {
    const fullName = localStorage.getItem('profile-fullname') || 'John Doe';
    const avatarData = localStorage.getItem('profile-avatar');

    // 1. Calculate initials
    const parts = fullName.split(' ');
    const initials = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : fullName.slice(0, 2).toUpperCase();

    // 2. Update text representations
    const nameElements = document.querySelectorAll(
      '#header-profile-btn span, ' +
      '#profile-dropdown .font-sans.fw-bold, ' +
      '#profile-dropdown .text-center span.fw-bold, ' +
      '.header-name-preview, ' +
      '#welcome-greeting'
    );
    nameElements.forEach(el => {
      if (el.id === 'welcome-greeting') {
        const hours = new Date().getHours();
        const greetText = hours < 12 ? 'Good Morning' : hours < 18 ? 'Good Afternoon' : 'Good Evening';
        el.innerText = `${greetText}, ${fullName}!`;
      } else {
        el.innerText = fullName;
      }
    });

    // 3. Update avatars
    const profileButtons = [document.getElementById('header-profile-btn'), document.getElementById('header-profile-btn-mobile')];
    profileButtons.forEach(headerProfileBtn => {
      if (headerProfileBtn) {
        const iconElement = headerProfileBtn.querySelector('i');
        if (iconElement && !headerProfileBtn.querySelector('.avatar-circle')) {
          // Replace icon with a div.avatar-circle
          iconElement.remove();
          const div = document.createElement('div');
          div.className = 'avatar-circle';
          div.style.width = '32px';
          div.style.height = '32px';
          div.style.borderRadius = '50%';
          div.style.background = 'var(--grad-primary)';
          div.style.display = 'flex';
          div.style.justifyContent = 'center';
          div.style.alignItems = 'center';
          div.style.color = 'white';
          div.style.fontWeight = 'bold';
          div.style.fontSize = '0.8rem';
          headerProfileBtn.prepend(div);
        }
      }
    });

    const avatarCircles = document.querySelectorAll(
      '.avatar-circle, ' +
      '#header-profile-btn .avatar-circle, ' +
      '.header-avatar-preview'
    );
    avatarCircles.forEach(circle => {
      if (avatarData) {
        circle.style.backgroundImage = `url(${avatarData})`;
        circle.style.backgroundSize = 'cover';
        circle.style.backgroundPosition = 'center';
        circle.innerText = '';
      } else {
        circle.style.backgroundImage = '';
        circle.innerText = initials;
      }
    });
  };

  syncGlobalHeaderProfile();

  // --- 2. Loader Fade Out ---
  const loader = document.getElementById('app-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500); // Small delay for visual aesthetic
    });
  }

  // --- 3. Sticky Navbar & Scroll Progress ---
  const header = document.querySelector('header.main-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Sticky Header toggle
    if (header) {
      if (scrollTop > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Scroll Progress bar
    if (scrollProgress && docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollTop > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  // Smooth Back to Top Action
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 4. Material Ripple Effect for Premium Buttons ---
  const createRipple = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - radius;
    const y = e.clientY - rect.top - radius;

    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    // Remove previous ripple if any
    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) {
      existingRipple.remove();
    }

    button.appendChild(ripple);
  };

  const premiumButtons = document.querySelectorAll('.btn-premium, .ripple-btn');
  premiumButtons.forEach(btn => {
    btn.addEventListener('mousedown', createRipple);
  });

  // --- 5. Mouse Move Gradient coordinates for Glow Cards ---
  const handleGlowCardHover = () => {
    const glowCards = document.querySelectorAll('.glow-card, .glass-card, .trending-glass-card, .category-premium-card, .feature-premium-card');
    glowCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  };

  handleGlowCardHover();

  // --- 6. Stats & Counters Counter Animation ---
  const initCounters = () => {
    const counters = document.querySelectorAll('[data-counter-target]');
    
    const countUp = (counter) => {
      const target = +counter.getAttribute('data-counter-target');
      const prefix = counter.getAttribute('data-counter-prefix') || '';
      const suffix = counter.getAttribute('data-counter-suffix') || '';
      const decimals = +counter.getAttribute('data-counter-decimals') || 0;
      const speed = +counter.getAttribute('data-counter-speed') || 2000; // Duration in ms
      
      let startTimestamp = null;
      
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / speed, 1);
        const currentCount = progress * target;
        
        counter.textContent = prefix + currentCount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          counter.textContent = prefix + target.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
        }
      };
      
      window.requestAnimationFrame(step);
    };

    // Intersection Observer for performance & trigger on scroll
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  };

  initCounters();

  // --- 7. Search Popup Windows Logic ---
  const searchTriggers = document.querySelectorAll('.search-trigger-btn');
  const searchPopupOverlay = document.getElementById('search-popup-overlay');
  const searchCloseBtn = document.getElementById('search-close-btn');

  if (searchPopupOverlay) {
    searchTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        searchPopupOverlay.classList.add('show');
        const input = searchPopupOverlay.querySelector('.search-input-field');
        if (input) setTimeout(() => input.focus(), 300);
      });
    });

    const closeSearch = () => {
      searchPopupOverlay.classList.remove('show');
    };

    if (searchCloseBtn) {
      searchCloseBtn.addEventListener('click', closeSearch);
    }

    // Close on overlay background click
    searchPopupOverlay.addEventListener('click', (e) => {
      if (e.target === searchPopupOverlay) {
        closeSearch();
      }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchPopupOverlay.classList.contains('show')) {
        closeSearch();
      }
    });
  }

  // --- 8. Unified Global Sidebar & Navigation Drawer Controller ---
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  let drawerOverlay = document.querySelector('.mobile-overlay');

  // If a mobileNavDrawer exists but there's no overlay, append it dynamically to body for best UX
  if (mobileNavDrawer && !drawerOverlay) {
    drawerOverlay = document.createElement('div');
    drawerOverlay.className = 'mobile-overlay';
    document.body.appendChild(drawerOverlay);
  }

  // Restore desktop sidebar collapsed state on load
  if (mobileNavDrawer) {
    const isCollapsed = localStorage.getItem('sidebar-collapsed') === 'true';
    if (isCollapsed && window.innerWidth >= 992) {
      mobileNavDrawer.classList.add('collapsed');
    }
  }

  // Unified toggle function supporting both Desktop collapse and Mobile opening
  const toggleSidebar = () => {
    const wrapper = document.getElementById('mobile-nav-drawer') || mobileNavDrawer;
    if (!wrapper) return;

    const isMobile = window.innerWidth < 992;
    if (isMobile) {
      // Mobile Drawer Toggle
      if (wrapper.classList.contains('open')) {
        wrapper.classList.remove('open');
        if (drawerOverlay) drawerOverlay.classList.remove('show');
        document.body.style.overflow = '';
      } else {
        wrapper.classList.add('open');
        if (drawerOverlay) drawerOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
      }
    } else {
      // Desktop Collapse Toggle
      if (wrapper.classList.contains('collapsed')) {
        wrapper.classList.remove('collapsed');
        localStorage.setItem('sidebar-collapsed', 'false');
      } else {
        wrapper.classList.add('collapsed');
        localStorage.setItem('sidebar-collapsed', 'true');
      }
    }
  };

  // Bind to window to allow legacy inline onclick="toggleSidebar()" or toggleMobileNav()
  window.toggleSidebar = toggleSidebar;
  window.toggleMobileNav = toggleSidebar;

  // Event listeners for triggers
  document.querySelectorAll('.mobile-menu-toggle, #mobile-hamburger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleSidebar();
    });
  });

  // Attach listener to sidebar toggle button
  document.querySelectorAll('#sidebar-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleSidebar();
    });
  });

  const drawerCloseBtn = document.querySelector('.drawer-close-btn');
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const wrapper = document.getElementById('mobile-nav-drawer') || mobileNavDrawer;
      if (wrapper) {
        wrapper.classList.remove('open');
        if (drawerOverlay) drawerOverlay.classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => {
      const wrapper = document.getElementById('mobile-nav-drawer') || mobileNavDrawer;
      if (wrapper) {
        wrapper.classList.remove('open');
        drawerOverlay.classList.remove('show');
        document.body.style.overflow = '';
      }
    });
  }

  // --- 9. Dropdown Activations ---
  const dropdowns = document.querySelectorAll('.dropdown-trigger');
  dropdowns.forEach(dd => {
    const toggle = dd.querySelector('.dropdown-toggle-custom');
    if (toggle) {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        // Close other dropdowns first
        dropdowns.forEach(otherDd => {
          if (otherDd !== dd) otherDd.classList.remove('active');
        });
        
        dd.classList.toggle('active');
      });
    }
  });

  // Close dropdowns on document click
  document.addEventListener('click', () => {
    dropdowns.forEach(dd => dd.classList.remove('active'));
  });

  // Close dropdowns on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach(dd => dd.classList.remove('active'));
    }
  });

  // --- 10. AOS (Animate on Scroll) & Custom Scroll Animations ---
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quad',
      mirror: false
    });
  } else {
    // Custom native fallback for scroll fade up elements if AOS fails to load
    const customScrollAnimation = () => {
      const scrollElements = document.querySelectorAll('.fade-up-element');
      
      const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);
      };
      
      const displayScrollElement = (element) => {
        element.classList.add('visible');
      };
      
      const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
          if (elementInView(el, 1.15)) {
            displayScrollElement(el);
          }
        });
      };
      
      window.addEventListener('scroll', handleScrollAnimation);
      // Trigger once on startup
      setTimeout(handleScrollAnimation, 100);
    };
    customScrollAnimation();
  }

  // --- 11. Mouse move Parallax layer animation for Right-Side Composition ---
  const heroSection = document.querySelector('.premium-hero-section');
  if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
      const layers = heroSection.querySelectorAll('.parallax-layer');
      const rect = heroSection.getBoundingClientRect();
      const mouseX = e.clientX - rect.left - (rect.width / 2);
      const mouseY = e.clientY - rect.top - (rect.height / 2);
      
      layers.forEach(layer => {
        const speed = +layer.getAttribute('data-depth') || 0.05;
        const x = mouseX * speed;
        const y = mouseY * speed;
        layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    });
    
    // Reset position on mouse leave
    heroSection.addEventListener('mouseleave', () => {
      const layers = heroSection.querySelectorAll('.parallax-layer');
      layers.forEach(layer => {
        layer.style.transform = `translate3d(0, 0, 0)`;
      });
    });
  }

  // --- 12. Live Market Table Search & Filter Logic ---
  const initMarketFilters = () => {
    const searchInput = document.getElementById('market-search-input');
    const filterButtons = document.querySelectorAll('.filter-pill-btn');
    const tableRows = document.querySelectorAll('#premium-market-table-body tr');

    if (!tableRows.length) return;

    let activeCategory = 'all';
    let searchQuery = '';

    const filterTable = () => {
      tableRows.forEach(row => {
        const name = row.getAttribute('data-coin-name')?.toLowerCase() || '';
        const symbol = row.getAttribute('data-coin-symbol')?.toLowerCase() || '';
        const categories = row.getAttribute('data-categories')?.split(',') || [];

        const matchesSearch = name.includes(searchQuery) || symbol.includes(searchQuery);
        const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);

        if (matchesSearch && matchesCategory) {
          row.style.display = '';
          row.style.opacity = '1';
        } else {
          row.style.display = 'none';
          row.style.opacity = '0';
        }
      });
    };

    // Category button click
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-filter') || 'all';
        filterTable();
      });
    });

    // Search input typing
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterTable();
      });
    }
  };

  initMarketFilters();

  // --- 13. Showcase Parallax & Interactive 3D Card Tilt ---
  const initShowcaseInteractions = () => {
    const showcaseSection = document.querySelector('.trading-showcase-section');
    if (showcaseSection) {
      showcaseSection.addEventListener('mousemove', (e) => {
        const layers = showcaseSection.querySelectorAll('.parallax-layer');
        const rect = showcaseSection.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - (rect.width / 2);
        const mouseY = e.clientY - rect.top - (rect.height / 2);
        
        layers.forEach(layer => {
          const speed = +layer.getAttribute('data-depth') || 0.03;
          const x = mouseX * speed;
          const y = mouseY * speed;
          layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      });

      showcaseSection.addEventListener('mouseleave', () => {
        const layers = showcaseSection.querySelectorAll('.parallax-layer');
        layers.forEach(layer => {
          layer.style.transform = `translate3d(0, 0, 0)`;
        });
      });
    }

    // 3D Card Tilt Effect
    const tiltCards = document.querySelectorAll('.dash-premium-card');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardX = e.clientX - rect.left;
        const cardY = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Max tilt of 8 degrees for premium control
        const tiltX = ((cardY - centerY) / centerY) * -8;
        const tiltY = ((cardX - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px) scale(1.02)`;
        card.style.zIndex = '30';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.zIndex = '';
      });
    });
  };

  initShowcaseInteractions();

  // --- 14. Real-time Dashboard Number Fluctuations ---
  const initLiveFluctuations = () => {
    const btcPriceDisplay = document.querySelector('.dash-live-btc-price');
    const balanceDisplay = document.querySelector('.dash-live-balance');
    const orderbookBids = document.querySelectorAll('.orderbook-live-bid');
    const orderbookAsks = document.querySelectorAll('.orderbook-live-ask');

    const formatCurrency = (val) => {
      return '$' + val.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    let btcPrice = 114203.45;
    let balance = 48259.10;

    setInterval(() => {
      // Fluctuate BTC Price
      const btcDiff = (Math.random() - 0.48) * 12;
      btcPrice += btcDiff;
      if (btcPriceDisplay) {
        btcPriceDisplay.textContent = formatCurrency(btcPrice);
        
        if (btcDiff > 0) {
          btcPriceDisplay.classList.add('text-success');
          btcPriceDisplay.classList.remove('text-danger');
        } else {
          btcPriceDisplay.classList.add('text-danger');
          btcPriceDisplay.classList.remove('text-success');
        }
        setTimeout(() => {
          btcPriceDisplay.classList.remove('text-success', 'text-danger');
        }, 800);
      }

      // Fluctuate Balance
      const balanceDiff = btcDiff * 0.12;
      balance += balanceDiff;
      if (balanceDisplay) {
        balanceDisplay.textContent = formatCurrency(balance);
      }

      // Update bids
      if (orderbookBids.length > 0 && Math.random() > 0.4) {
        const randomIdx = Math.floor(Math.random() * orderbookBids.length);
        const bidRow = orderbookBids[randomIdx];
        const baseVal = parseFloat(bidRow.getAttribute('data-base') || '114200');
        const offset = (Math.random() - 0.5) * 6;
        bidRow.textContent = (baseVal + offset).toFixed(2);
        bidRow.classList.add('glow-pulse-text-success');
        setTimeout(() => bidRow.classList.remove('glow-pulse-text-success'), 600);
      }

      // Update asks
      if (orderbookAsks.length > 0 && Math.random() > 0.4) {
        const randomIdx = Math.floor(Math.random() * orderbookAsks.length);
        const askRow = orderbookAsks[randomIdx];
        const baseVal = parseFloat(askRow.getAttribute('data-base') || '114220');
        const offset = (Math.random() - 0.5) * 6;
        askRow.textContent = (baseVal + offset).toFixed(2);
        askRow.classList.add('glow-pulse-text-danger');
        setTimeout(() => askRow.classList.remove('glow-pulse-text-danger'), 600);
      }
    }, 2500);
  };

  initLiveFluctuations();

  // --- 15. Premium Custom Tooltips ---
  const initPremiumTooltips = () => {
    const tooltipTargets = document.querySelectorAll('[data-tooltip]');
    tooltipTargets.forEach(target => {
      let tooltipEl = null;

      target.addEventListener('mouseenter', () => {
        const text = target.getAttribute('data-tooltip');
        tooltipEl = document.createElement('div');
        tooltipEl.className = 'premium-tooltip-element';
        tooltipEl.textContent = text;
        document.body.appendChild(tooltipEl);

        const rect = target.getBoundingClientRect();
        const tooltipRect = tooltipEl.getBoundingClientRect();
        
        const top = rect.top - tooltipRect.height - 8 + window.scrollY;
        const left = rect.left + (rect.width / 2) - (tooltipRect.width / 2) + window.scrollX;

        tooltipEl.style.top = `${top}px`;
        tooltipEl.style.left = `${left}px`;
        tooltipEl.classList.add('show');
      });

      target.addEventListener('mouseleave', () => {
        if (tooltipEl) {
          tooltipEl.remove();
          tooltipEl = null;
        }
      });
    });
  };

  initPremiumTooltips();

  // --- 16. How It Works - Timeline Scroll Progress ---
  const initTimelineProgress = () => {
    const timelineProgress = document.getElementById('timeline-progress');
    const timelineContainer = document.querySelector('.timeline-container');
    if (!timelineProgress || !timelineContainer) return;

    const updateProgress = () => {
      const rect = timelineContainer.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how much of the timeline container has passed through the viewport
      const totalHeight = rect.height;
      const progressTop = viewportHeight / 2;
      const currentProgress = progressTop - rect.top;
      
      let percentage = (currentProgress / totalHeight) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      
      timelineProgress.style.height = `${percentage}%`;
    };

    window.addEventListener('scroll', updateProgress);
    window.addEventListener('resize', updateProgress);
    updateProgress();
  };

  initTimelineProgress();

  // --- 17. Testimonials Carousel Autoplay & Dot Control ---
  const initTestimonialsCarousel = () => {
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('.carousel-dot');
    if (!track || dots.length === 0) return;

    let currentIndex = 0;
    const cards = track.querySelectorAll('.testimonial-card-premium');
    const totalSlides = dots.length;
    let autoplayInterval = null;

    const updateCarousel = (index) => {
      currentIndex = index;
      
      // Calculate card width and offset dynamically
      const cardWidth = cards[0].offsetWidth;
      const gap = 28; // matching 1.75rem gap in style.css
      const offset = index * (cardWidth + gap);
      
      // Slide effect
      track.style.transform = `translateX(-${offset}px)`;
      
      // Active dots
      dots.forEach((dot, idx) => {
        if (idx === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const startAutoplay = () => {
      autoplayInterval = setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= totalSlides) nextIndex = 0;
        updateCarousel(nextIndex);
      }, 5000);
    };

    const stopAutoplay = () => {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
      }
    };

    // Attach click events to dots
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        stopAutoplay();
        updateCarousel(idx);
        startAutoplay();
      });
    });

    // Pause on hover
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    // Initial load
    startAutoplay();

    // Handle responsive resize adjustment
    window.addEventListener('resize', () => {
      updateCarousel(currentIndex);
    });
  };

  initTestimonialsCarousel();

  // --- 18. FAQ Accordion Click Controllers ---
  const initFAQAccordion = () => {
    const faqItems = document.querySelectorAll('.faq-card-item');
    faqItems.forEach(item => {
      const headerBtn = item.querySelector('.faq-card-header-btn');
      const bodyWrapper = item.querySelector('.faq-card-body-wrapper');
      
      if (headerBtn && bodyWrapper) {
        headerBtn.addEventListener('click', () => {
          const isActive = item.classList.contains('active');
          
          // Collapse all other FAQ items first
          faqItems.forEach(otherItem => {
            if (otherItem !== item) {
              otherItem.classList.remove('active');
              const otherWrapper = otherItem.querySelector('.faq-card-body-wrapper');
              if (otherWrapper) otherWrapper.style.maxHeight = '0px';
            }
          });

          // Toggle current FAQ item
          if (isActive) {
            item.classList.remove('active');
            bodyWrapper.style.maxHeight = '0px';
          } else {
            item.classList.add('active');
            const innerContent = bodyWrapper.querySelector('.faq-card-body-inner');
            const height = innerContent.offsetHeight;
            bodyWrapper.style.maxHeight = `${height}px`;
          }
        });
      }
    });
  };

  initFAQAccordion();

  // --- 19. Final CTA Mouse Parallax Effects ---
  const initCTAParallax = () => {
    const ctaSection = document.getElementById('final-cta');
    if (ctaSection) {
      ctaSection.addEventListener('mousemove', (e) => {
        const layers = ctaSection.querySelectorAll('.parallax-layer');
        const rect = ctaSection.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - (rect.width / 2);
        const mouseY = e.clientY - rect.top - (rect.height / 2);
        
        layers.forEach(layer => {
          const speed = +layer.getAttribute('data-depth') || 0.03;
          const x = mouseX * speed;
          const y = mouseY * speed;
          layer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      });

      ctaSection.addEventListener('mouseleave', () => {
        const layers = ctaSection.querySelectorAll('.parallax-layer');
        layers.forEach(layer => {
          layer.style.transform = `translate3d(0, 0, 0)`;
        });
      });
    }
  };

  initCTAParallax();
});
