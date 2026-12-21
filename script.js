// K&K INTERNATIONAL PRIVATE LIMITED — Homepage Interactivity

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const quoteTriggers = document.querySelectorAll('.quote-trigger');
  const footerProductLinks = document.querySelectorAll('.footer-product-link, .header-product-link');
  const navDropdown = document.getElementById('nav-products-dropdown');
  const navDropdownTrigger = navDropdown ? navDropdown.querySelector('.nav-dropdown-trigger') : null;
  const navLinks = document.querySelectorAll('.main-nav a.nav-link');
  const buyerMessageInput = document.getElementById('buyer-message');
  const rfqForm = document.getElementById('rfq-form');
  const rfqSuccess = document.getElementById('rfq-success');
  const formError = document.getElementById('form-error');
  const successSummary = document.getElementById('success-summary');
  const mailtoLaunch = document.getElementById('mailto-launch');
  const whatsappLaunch = document.getElementById('whatsapp-launch');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const copyBtns = document.querySelectorAll('.copy-btn');
  const toast = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header shadow & smooth scroll progress bar
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const handleScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
    if (scrollProgressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      scrollProgressBar.style.width = `${pct.toFixed(2)}%`;
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Silky Momentum Smooth Scrolling & Eased Anchor Navigation
  const prefersReducedScroll = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scrollTargetY = window.scrollY;
  let scrollCurrentY = window.scrollY;
  let scrollRaf = null;
  let isSmoothAnimating = false;

  const getMaxScrollY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const stepSmoothScroll = () => {
    const diff = scrollTargetY - scrollCurrentY;
    scrollCurrentY += diff * 0.1;

    if (Math.abs(diff) < 0.6) {
      scrollCurrentY = scrollTargetY;
      window.scrollTo(0, scrollCurrentY);
      isSmoothAnimating = false;
      scrollRaf = null;
      return;
    }

    window.scrollTo(0, scrollCurrentY);
    scrollRaf = requestAnimationFrame(stepSmoothScroll);
  };

  const scrollToTarget = (y) => {
    const clamped = Math.max(0, Math.min(getMaxScrollY(), y));
    if (prefersReducedScroll) {
      window.scrollTo(0, clamped);
      return;
    }
    if (!isSmoothAnimating) {
      scrollCurrentY = window.scrollY;
    }
    scrollTargetY = clamped;
    isSmoothAnimating = true;
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(stepSmoothScroll);
    }
  };

  if (!prefersReducedScroll && window.matchMedia('(pointer: fine)').matches) {
    document.documentElement.classList.add('has-smooth-scroll');

    window.addEventListener(
      'wheel',
      (event) => {
        if (event.ctrlKey || event.metaKey) return;
        const scrollable = event.target.closest('textarea, select, .nav-dropdown-menu, [data-native-scroll]');
        if (scrollable) return;

        event.preventDefault();
        if (!isSmoothAnimating) {
          scrollCurrentY = window.scrollY;
          scrollTargetY = window.scrollY;
        }
        const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
        scrollToTarget(scrollTargetY + delta * 1.05);
      },
      { passive: false }
    );

    window.addEventListener(
      'scroll',
      () => {
        if (!isSmoothAnimating) {
          scrollCurrentY = window.scrollY;
          scrollTargetY = window.scrollY;
        }
      },
      { passive: true }
    );
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top') {
        event.preventDefault();
        scrollToTarget(0);
        return;
      }
      const targetEl = document.querySelector(href);
      if (!targetEl) return;
      event.preventDefault();
      const headerOffset = header ? header.offsetHeight + 12 : 84;
      const topPos = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      scrollToTarget(topPos);
    });
  });

  // Mobile navigation drawer
  if (mobileToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      mobileToggle.setAttribute('aria-expanded', 'false');
    };

    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Header Products dropdown toggle & active nav link indicator
  if (navDropdown && navDropdownTrigger) {
    navDropdownTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = navDropdown.classList.toggle('is-open');
      navDropdownTrigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (event) => {
      if (!navDropdown.contains(event.target)) {
        navDropdown.classList.remove('is-open');
        navDropdownTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Product category filter tabs
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // Pre-fill message & scroll to contact form
  const focusQuoteForProduct = (productName) => {
    if (buyerMessageInput && productName) {
      buyerMessageInput.value = `Inquiry regarding ${productName} — please share catalog, MOQ, and export pricing.`;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const headerOffset = header ? header.offsetHeight + 12 : 84;
      const topPos = contactSection.getBoundingClientRect().top + window.scrollY - headerOffset;
      scrollToTarget(topPos);
    }
    const nameInput = document.getElementById('buyer-name');
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 550);
    }
  };

  quoteTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      focusQuoteForProduct(trigger.dataset.product);
    });
  });

  footerProductLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (buyerMessageInput && link.dataset.product) {
        buyerMessageInput.value = `Inquiry regarding ${link.dataset.product} — please share wholesale pricing.`;
      }
    });
  });

  // Toast helper
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  };

  // Copy contact details
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // Wholesale RFQ Form handling
  if (rfqForm && rfqSuccess) {
    rfqForm.addEventListener('submit', (event) => {
      event.preventDefault();
      formError.hidden = true;

      const formData = new FormData(rfqForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !email || !phone || !message) {
        formError.textContent = 'Please complete your full name, phone number, email address, and message.';
        formError.hidden = false;
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        formError.textContent = 'Please enter a valid email address.';
        formError.hidden = false;
        return;
      }

      const subject = `Apparel Inquiry from ${name}`;
      const bodyLines = [
        'Hello K&K INTERNATIONAL PRIVATE LIMITED,',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Message: ${message}`,
      ];

      const formattedBody = bodyLines.join('\n');

      if (mailtoLaunch) {
        mailtoLaunch.href = `mailto:kuwar@kandkinternational.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;
      }
      if (whatsappLaunch) {
        whatsappLaunch.href = `https://wa.me/917567405111?text=${encodeURIComponent(formattedBody)}`;
      }
      if (successSummary) {
        successSummary.textContent = `Thank you, ${name}. Your inquiry is ready to send directly to kuwar@kandkinternational.com or +91 7567405111.`;
      }

      rfqForm.hidden = true;
      rfqSuccess.hidden = false;
      showToast('Wholesale inquiry ready to send');
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        rfqForm.reset();
        rfqSuccess.hidden = true;
        rfqForm.hidden = false;
      });
    }
  }

  // Our Manufacturing Process Interactive Expanding Accordion
  const mfgCards = document.querySelectorAll('.mfg-proc-card');

  if (mfgCards.length > 0) {
    const setActiveMfgCard = (idx) => {
      mfgCards.forEach((card, i) => {
        card.classList.toggle('is-active', i === idx);
      });
    };

    mfgCards.forEach((card, i) => {
      card.addEventListener('mouseenter', () => setActiveMfgCard(i));
      card.addEventListener('focus', () => setActiveMfgCard(i));
      card.addEventListener('click', (event) => {
        if (!event.target.closest('a')) {
          setActiveMfgCard(i);
        }
      });
    });
  }

  // Client Testimonials Interactive Carousel
  const testimonialsData = [
    {
      quote: '"K&K International is a reliable manufacturing partner. The fabric quality, timely delivery and professional support have been exceptional."',
      author: 'Savannah Meyer',
      role: 'CEO, AB Tech',
      image: 'assets/images/testimonial-client.jpg?v=54',
    },
    {
      quote: '"Their men\'s denim washes and consistent fit grading helped us scale our private label collection across 40+ retail outlets smoothly."',
      author: 'Daniel Brooks',
      role: 'Sourcing Director, Northline Menswear',
      image: 'assets/images/testimonial-client-2.jpg?v=54',
    },
    {
      quote: '"From formal cotton poplins to bulk casual shirt assortments, K&K delivers competitive export pricing with dependable AQL inspection."',
      author: 'Aarav Patel',
      role: 'Managing Partner, Crestline Apparel',
      image: 'assets/images/testimonial-client-3.jpg?v=54',
    },
  ];

  // Preload all testimonial portraits immediately so slide transitions never lag
  testimonialsData.forEach((item) => {
    const preImg = new Image();
    preImg.src = item.image;
  });

  const tSectionEl = document.getElementById('testimonials');
  const tQuoteEl = document.getElementById('testimonial-quote');
  const tQuoteTextEl = document.getElementById('testimonial-quote-text');
  const tAuthorEl = document.getElementById('testimonial-author');
  const tRoleEl = document.getElementById('testimonial-role');
  const tImgEl = document.getElementById('testimonial-portrait-img');
  const tThumbEl = document.getElementById('testimonial-author-thumb');
  const tAuthorLockup = document.querySelector('.testimonial-author-lockup');
  const tPortraitFrame = document.querySelector('.testimonial-photo-frame');
  const tPrevBtn = document.getElementById('testimonial-prev');
  const tNextBtn = document.getElementById('testimonial-next');

  if (tQuoteEl && tPrevBtn && tNextBtn) {
    let tIndex = 0;
    let tAutoTimer = null;

    const triggerSlideAnimation = (el) => {
      if (!el) return;
      el.classList.remove('is-sliding-ltr');
      void el.offsetWidth;
      el.classList.add('is-sliding-ltr');
    };

    const renderTestimonial = (idx, animate = true) => {
      const item = testimonialsData[idx];
      if (tQuoteTextEl) {
        tQuoteTextEl.textContent = item.quote;
      } else {
        tQuoteEl.textContent = item.quote;
      }
      if (tAuthorEl) tAuthorEl.textContent = item.author;
      if (tRoleEl) tRoleEl.textContent = item.role;
      if (tImgEl) {
        tImgEl.src = item.image;
        tImgEl.alt = `${item.author} — ${item.role}`;
      }
      if (tThumbEl) {
        tThumbEl.src = item.image;
        tThumbEl.alt = item.author;
      }

      if (animate) {
        triggerSlideAnimation(tQuoteEl);
        triggerSlideAnimation(tAuthorLockup);
        triggerSlideAnimation(tPortraitFrame);
      }
    };

    const startAutoScroll = () => {
      clearInterval(tAutoTimer);
      tAutoTimer = setInterval(() => {
        tIndex = (tIndex + 1) % testimonialsData.length;
        renderTestimonial(tIndex, true);
      }, 4500);
    };

    tPrevBtn.addEventListener('click', () => {
      tIndex = (tIndex - 1 + testimonialsData.length) % testimonialsData.length;
      renderTestimonial(tIndex, true);
      startAutoScroll();
    });

    tNextBtn.addEventListener('click', () => {
      tIndex = (tIndex + 1) % testimonialsData.length;
      renderTestimonial(tIndex, true);
      startAutoScroll();
    });

    if (tSectionEl) {
      tSectionEl.addEventListener('mouseenter', () => clearInterval(tAutoTimer));
      tSectionEl.addEventListener('mouseleave', startAutoScroll);
    }

    startAutoScroll();
  }

  // Intersection Observer for subtle reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Custom Trailing Gold & Navy Mouse Cursor Animation
  const cursorRing = document.getElementById('kk-cursor-ring');
  const cursorDot = document.getElementById('kk-cursor-dot');
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursorRing && cursorDot && supportsFinePointer && !prefersReducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(animateCursor);
    };

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!cursorRing.classList.contains('is-visible')) {
        ringX = mouseX;
        ringY = mouseY;
        cursorRing.classList.add('is-visible');
        cursorDot.classList.add('is-visible');
      }

      if (!rafId) {
        rafId = requestAnimationFrame(animateCursor);
      }

      const interactiveTarget = event.target.closest(
        'a, button, input, select, textarea, .cat-lux-card, .mfg-proc-card, .pl-feature-card, .t-nav-btn'
      );
      cursorRing.classList.toggle('is-hover', Boolean(interactiveTarget));
      cursorDot.classList.toggle('is-hover', Boolean(interactiveTarget));
    });

    document.addEventListener('mousedown', (event) => {
      cursorRing.classList.add('is-down');
      const ripple = document.createElement('span');
      ripple.className = 'kk-cursor-ripple';
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });

    document.addEventListener('mouseup', () => {
      cursorRing.classList.remove('is-down');
    });

    document.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('is-visible');
      cursorDot.classList.remove('is-visible');
    });
  }
});
