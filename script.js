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
      if (!href || href === '#' || href === '#enquiry' || anchor.hasAttribute('data-open-enquiry')) return;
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

  // Mobile navigation drawer + Products dropdown submenu
  if (mobileToggle && mobileDrawer) {
    const mobileSubToggle = mobileDrawer.querySelector('.mobile-dropdown-toggle');
    const mobileSubmenu = mobileDrawer.querySelector('.mobile-submenu');

    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      mobileToggle.setAttribute('aria-expanded', 'false');
      if (mobileSubmenu && mobileSubToggle) {
        mobileSubmenu.hidden = true;
        mobileSubToggle.classList.remove('is-open');
        mobileSubToggle.setAttribute('aria-expanded', 'false');
      }
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !mobileDrawer.hidden;
      if (isOpen) {
        closeDrawer();
      } else {
        mobileDrawer.hidden = false;
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    if (mobileSubToggle && mobileSubmenu) {
      mobileSubToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !mobileSubmenu.hidden;
        mobileSubmenu.hidden = isOpen;
        mobileSubToggle.classList.toggle('is-open', !isOpen);
        mobileSubToggle.setAttribute('aria-expanded', String(!isOpen));
      });
    }

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    // Close mobile menu when clicking anywhere outside the header/drawer
    document.addEventListener('click', (e) => {
      if (!mobileDrawer.hidden && !e.target.closest('.site-header')) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  // Header Products hover accessibility & active nav link indicator
  if (navDropdown && navDropdownTrigger) {
    navDropdown.addEventListener('mouseenter', () => {
      navDropdown.classList.add('is-open');
    });

    navDropdown.addEventListener('mouseleave', () => {
      navDropdown.classList.remove('is-open');
    });

    document.addEventListener('click', (event) => {
      if (!navDropdown.contains(event.target)) {
        navDropdown.classList.remove('is-open');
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
    if (trigger.hasAttribute('data-open-enquiry')) return;
    trigger.addEventListener('click', () => {
      focusQuoteForProduct(trigger.dataset.product);
    });
  });

  const buyerProductSelect = document.getElementById('buyer-product');

  footerProductLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const prod = link.dataset.product;
      if (buyerProductSelect && prod) {
        buyerProductSelect.value = prod;
      }
      if (buyerMessageInput && prod) {
        buyerMessageInput.value = `Inquiry regarding ${prod} — please share wholesale pricing.`;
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
      const firstName = String(formData.get('first_name') || '').trim();
      const lastName = String(formData.get('last_name') || '').trim();
      const name = String(formData.get('name') || `${firstName} ${lastName}`).trim();
      const email = String(formData.get('email') || '').trim();
      const countryCode = String(formData.get('country_code') || '').trim();
      const rawPhone = String(formData.get('phone') || '').trim();
      const phone = countryCode && rawPhone && !rawPhone.startsWith('+') ? `${countryCode} ${rawPhone}` : rawPhone;
      const requirement = String(formData.get('requirement') || '').trim();
      const orderVolume = String(formData.get('order_volume') || '').trim();
      const productCategory = String(formData.get('product_category') || '').trim();
      const company = String(formData.get('company') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!name || !email || !rawPhone || !message) {
        formError.textContent = 'Please complete your name, phone number, email address, and message.';
        formError.hidden = false;
        return;
      }

      if (rfqForm.querySelector('#buyer-product') && (!orderVolume || !productCategory)) {
        formError.textContent = 'Please select your product category and order volume.';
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
        ...(company ? [`Company / Brand: ${company}`] : []),
        ...(productCategory ? [`Product Category: ${productCategory}`] : []),
        ...(requirement ? [`Requirement / Purpose: ${requirement}`] : []),
        ...(orderVolume ? [`Order Volume: ${orderVolume}`] : []),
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
          window.location.href = 'manufacturing.html';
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

  // Send an Enquiry Blurred Modal Controller
  const enquiryModal = document.getElementById('enquiry-modal');
  const enquiryModalClose = document.getElementById('enquiry-modal-close');
  const openEnquiryTriggers = document.querySelectorAll('[data-open-enquiry]');
  const modalForm = document.getElementById('modal-rfq-form');
  const modalSuccess = document.getElementById('modal-rfq-success');
  const modalError = document.getElementById('modal-form-error');
  const modalSummary = document.getElementById('modal-success-summary');
  const modalMailto = document.getElementById('modal-mailto-launch');
  const modalWhatsapp = document.getElementById('modal-whatsapp-launch');
  const modalResetBtn = document.getElementById('modal-reset-btn');
  const modalFirstInput = document.getElementById('modal-first-name');
  const modalProductSelect = document.getElementById('modal-product');
  const modalMessageInput = document.getElementById('modal-message');

  if (enquiryModal) {
    const openEnquiryModal = (productName) => {
      if (mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
      if (productName && modalProductSelect) {
        modalProductSelect.value = productName;
      }
      if (productName && modalMessageInput && !modalMessageInput.value.trim()) {
        modalMessageInput.value = `Inquiry regarding ${productName} — please share catalog, MOQ, and export pricing.`;
      }
      enquiryModal.hidden = false;
      document.body.classList.add('modal-open');
      requestAnimationFrame(() => {
        enquiryModal.classList.add('is-open');
        if (modalFirstInput) {
          setTimeout(() => modalFirstInput.focus({ preventScroll: true }), 120);
        }
      });
    };

    const closeEnquiryModal = () => {
      enquiryModal.classList.remove('is-open');
      document.body.classList.remove('modal-open');
      setTimeout(() => {
        if (!enquiryModal.classList.contains('is-open')) {
          enquiryModal.hidden = true;
        }
      }, 240);
    };

    openEnquiryTriggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openEnquiryModal(trigger.dataset.product || '');
      });
    });

    if (enquiryModalClose) {
      enquiryModalClose.addEventListener('click', closeEnquiryModal);
    }

    enquiryModal.addEventListener('click', (event) => {
      if (event.target === enquiryModal) {
        closeEnquiryModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && enquiryModal.classList.contains('is-open')) {
        closeEnquiryModal();
      }
    });

    if (window.location.search.includes('enquiry=open') || window.location.hash === '#enquiry') {
      openEnquiryModal('');
    }
  }

  if (modalForm && modalSuccess) {
    modalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (modalError) modalError.hidden = true;

      const formData = new FormData(modalForm);
      const firstName = String(formData.get('first_name') || '').trim();
      const lastName = String(formData.get('last_name') || '').trim();
      const fullName = `${firstName} ${lastName}`.trim();
      const email = String(formData.get('email') || '').trim();
      const countryCode = String(formData.get('country_code') || '+91').trim();
      const rawPhone = String(formData.get('phone') || '').trim();
      const phone = rawPhone && !rawPhone.startsWith('+') ? `${countryCode} ${rawPhone}` : rawPhone;
      const productCategory = String(formData.get('product_category') || '').trim();
      const orderVolume = String(formData.get('order_volume') || '').trim();
      const message = String(formData.get('message') || '').trim();

      if (!firstName || !lastName || !email || !rawPhone || !productCategory || !orderVolume || !message) {
        if (modalError) {
          modalError.textContent = 'Please complete all required fields before submitting your enquiry.';
          modalError.hidden = false;
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (modalError) {
          modalError.textContent = 'Please enter a valid email address.';
          modalError.hidden = false;
        }
        return;
      }

      const subject = `Apparel Enquiry from ${fullName}`;
      const formattedBody = [
        'Hello K&K INTERNATIONAL PRIVATE LIMITED,',
        '',
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Product Category: ${productCategory}`,
        `Order Volume: ${orderVolume}`,
        `Message: ${message}`,
      ].join('\n');

      if (modalMailto) {
        modalMailto.href = `mailto:kuwar@kandkinternational.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedBody)}`;
      }
      if (modalWhatsapp) {
        modalWhatsapp.href = `https://wa.me/917567405111?text=${encodeURIComponent(formattedBody)}`;
      }
      if (modalSummary) {
        modalSummary.textContent = `Thank you, ${fullName}. Your enquiry is ready to send directly to kuwar@kandkinternational.com or +91 7567405111.`;
      }

      modalForm.hidden = true;
      modalSuccess.hidden = false;
      showToast('Wholesale enquiry ready to send');
    });

    if (modalResetBtn) {
      modalResetBtn.addEventListener('click', () => {
        modalForm.reset();
        modalSuccess.hidden = true;
        modalForm.hidden = false;
      });
    }
  }

  // Product Detail Page Interactivity (Thumbnails, Zoom Lightbox, Tabs, Dynamic Category)
  const pdMainImg = document.getElementById('pd-main-img');
  const pdThumbs = document.querySelectorAll('.pd-thumb');
  const pdZoomBtn = document.getElementById('pd-zoom-btn');
  const pdLightbox = document.getElementById('pd-lightbox');
  const pdLightboxImg = document.getElementById('pd-lightbox-img');
  const pdLightboxClose = document.getElementById('pd-lightbox-close');
  const pdTabBtns = document.querySelectorAll('.pd-tab-btn');
  const pdTabPanels = document.querySelectorAll('.pd-tab-panel');

  if (pdMainImg && pdThumbs.length > 0) {
    let swapTimer = null;
    const activateThumb = (btn) => {
      const nextSrc = btn.dataset.src;
      if (!nextSrc) return;
      const wasActive = btn.classList.contains('is-active');
      pdThumbs.forEach((t) => {
        const isCurrent = t === btn;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });
      if (wasActive && pdMainImg.getAttribute('src') === nextSrc) return;

      const thumbImg = btn.querySelector('img');
      if (thumbImg && thumbImg.alt) {
        pdMainImg.alt = thumbImg.alt;
      }

      if (swapTimer) clearTimeout(swapTimer);
      pdMainImg.classList.add('is-swapping');
      swapTimer = setTimeout(() => {
        pdMainImg.src = nextSrc;
        pdMainImg.classList.remove('is-swapping');
      }, 90);
    };

    pdThumbs.forEach((btn) => {
      btn.addEventListener('mouseenter', () => activateThumb(btn));
      btn.addEventListener('focus', () => activateThumb(btn));
      btn.addEventListener('click', () => activateThumb(btn));
    });
  }

  if (pdZoomBtn && pdLightbox && pdLightboxImg && pdMainImg) {
    const closeLightbox = () => {
      pdLightbox.hidden = true;
    };
    pdZoomBtn.addEventListener('click', () => {
      pdLightboxImg.src = pdMainImg.src;
      pdLightbox.hidden = false;
    });
    if (pdLightboxClose) {
      pdLightboxClose.addEventListener('click', closeLightbox);
    }
    pdLightbox.addEventListener('click', (event) => {
      if (event.target === pdLightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !pdLightbox.hidden) closeLightbox();
    });
  }

  if (pdTabBtns.length > 0 && pdTabPanels.length > 0) {
    pdTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tabKey = btn.dataset.tab;
        pdTabBtns.forEach((b) => {
          const active = b.dataset.tab === tabKey;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        pdTabPanels.forEach((panel) => {
          const show = panel.dataset.panel === tabKey;
          panel.classList.toggle('is-active', show);
          panel.hidden = !show;
        });
      });
    });
  }

  // Dynamic ?cat= category hydration on product-detail.html
  if (document.body.classList.contains('product-detail-page')) {
    const catalogData = {
      'casual-shirts': {
        crumb: "Men's Casual Shirts",
        pill: "MEN'S CASUAL SHIRTS",
        title: "Men's Casual Shirt",
        lead: "A premium quality casual shirt crafted from breathable fabric for all-day comfort. Designed with a modern fit, it's perfect for casual outings, office wear, and everyday styling.",
        fabric: '100% Cotton / Cotton Blend',
        fit: 'Regular Fit',
        sizes: 'S, M, L, XL, XXL, 3XL (Custom Sizes Available)',
        color: 'As per requirement / Custom options',
        moq: '100 Pieces (can be discussed)',
        desc: "This men's casual shirt is made from high-quality fabric that offers breathability, softness, and a neat finish. With its regular fit and durable stitching, it is a reliable choice for casual and semi-formal wear, and can be customized as per your brand requirements.",
        bullets: [
          '100% cotton / cotton blend fabric',
          'Soft, skin-friendly & breathable',
          'Neat stitching & strong buttons',
          'Regular fit for all-day comfort',
          'Available in multiple colors, patterns & sizes',
        ],
        productName: "Men's Casual Shirts",
        gallery: [
          'assets/images/mens-shirts.jpg',
          'assets/images/casual-blue-oxford.jpg',
          'assets/images/casual-linen-shirt.jpg',
          'assets/images/casual-folded-swatches.jpg',
        ],
      },
      'denim-jeans': {
        crumb: "Men's Denim Jeans",
        pill: "MEN'S DENIM JEANS",
        title: "Men's Denim Jeans",
        lead: 'Engineered from durable cotton and stretch denim twill with precision enzyme washes, reinforced bar-tack stitching, and consistent international waist-to-inseam grading.',
        fabric: '100% Cotton / Stretch Selvedge Denim',
        fit: 'Slim, Regular & Straight Fit',
        sizes: '28 to 40 Waist (Custom Grading Available)',
        color: 'Indigo, Vintage Wash, Charcoal & Black',
        moq: '100 Pieces (can be discussed)',
        desc: 'Our men’s denim jeans combine rugged cotton twill strength with soft enzyme and stone-wash finishes tailored for wholesale retailers and private label brands.',
        bullets: [
          'Heavyweight 11–13.5 oz cotton & elastane denim',
          'Custom enzyme, whiskering & vintage wash options',
          'Brass/antique copper rivets & reinforced YKK hardware',
          'Double-needle felled seams & bar-tack stress points',
          'Custom leather patches, hangtags & sizing',
        ],
        productName: "Men's Denim Jeans",
        gallery: [
          'assets/images/mens-denim.jpg',
          'assets/images/denim-charcoal-pocket.jpg',
          'assets/images/denim-selvedge-fold.jpg',
          'assets/images/about-sewing-craft.jpg',
        ],
      },
      'formal-shirts': {
        crumb: "Men's Formal Shirts",
        pill: "MEN'S FORMAL SHIRTS",
        title: "Men's Formal Shirt",
        lead: 'Crisp executive dress shirts tailored from high-count combed cotton poplin and twill with fused structured collars, neat plackets, and wrinkle-resistant finishes.',
        fabric: '100% Combed Cotton Poplin / Twill',
        fit: 'Slim & Tailored Classic Fit',
        sizes: 'S to 3XL / Collar 38–46 cm',
        color: 'White, Sky Blue, Charcoal & Stripes',
        moq: '100 Pieces (can be discussed)',
        desc: 'Precision single-needle stitching and breathable high-density cotton weaves ensure crisp drape across corporate, formal retail, and hospitality uniform programs.',
        bullets: [
          'High-density 40s–60s combed cotton poplin & twill',
          'Stiff fused collar & adjustable dual-button cuffs',
          'Crisp pearlized buttons & box-pleat back yoke',
          'Colorfast reactive dyeing & pre-shrunk control',
          'Export shirt-board folding & individual polybags',
        ],
        productName: "Men's Formal Shirts",
        gallery: [
          'assets/images/formal-main.jpg',
          'assets/images/formal-collar-closeup.jpg',
          'assets/images/formal-white-shirt.jpg',
          'assets/images/formal-folded-trio.jpg',
        ],
      },
      'private-label': {
        crumb: 'Customized Private Label Apparel',
        pill: 'CUSTOMIZED PRIVATE LABEL',
        title: 'Customized Private Label Apparel',
        lead: 'Complete OEM & private label menswear manufacturing — custom woven brand labels, neck tapes, swing tags, engraved trims, and branded export packaging.',
        fabric: 'Custom Mill-Dyed Cotton, Denim, Poplin & Twill',
        fit: 'Brand-Specified Tailored Fit & Grading',
        sizes: 'Custom International Size Specs (XS–4XL)',
        color: 'Pantone Shade Matching & Yarn-Dyed Checks',
        moq: '100 Pieces per style / color (OEM Ready)',
        desc: 'Partner with our in-house pattern masters and compliance teams to launch or scale your private clothing label with custom trims, wash recipes, and retail-ready packaging.',
        bullets: [
          'Custom woven main labels, wash-care & size tabs',
          'Bespoke hangtags, polybags & branded master cartons',
          'Tech-pack sampling, fit approvals & Pantone lab dips',
          'Multi-stage AQL quality inspection across all lines',
          'Confidential OEM manufacturing & global export shipping',
        ],
        productName: 'Customized Private Label Apparel',
        cardTagline: 'Custom woven labels, trims & tags',
        gallery: [
          'assets/images/private-label-swatches.jpg',
          'assets/images/private-label-atelier.jpg',
          'assets/images/why-spools.jpg',
          'assets/images/about-sewing-craft.jpg',
        ],
      },
      'bulk-wholesale': {
        crumb: 'Bulk Wholesale Garments',
        pill: 'BULK WHOLESALE & OEM',
        title: 'Bulk Wholesale Garments',
        lead: 'Factory-direct assorted wholesale runs and end-to-end OEM manufacturing across men’s denim jeans, casual shirts, formal dress shirts, and private label programs with AQL quality control.',
        fabric: 'Cotton Twill, Poplin, Oxford & Denim',
        fit: 'Regional & Global Retail Grading',
        sizes: 'Full Size Ratios (S–4XL / 28–42)',
        color: 'Assorted Packs or Custom Pantone Dyeing',
        moq: '100 Pieces per style (Export container tiers available)',
        desc: 'Direct textile sourcing, in-house stitching lines, customized packaging, and export documentation tailored for wholesalers, chain retailers, and importers worldwide.',
        bullets: [
          'Mixed-size wholesale ratio packs or custom runs',
          'Custom woven labels, swing tags & branded cartons',
          'Multi-stage fabric, stitching & finishing QC checks',
          'Flexible production capacity for container exports',
          'Dedicated wholesale pricing & trade desk support',
        ],
        productName: 'Bulk Wholesale Garments',
        cardTagline: 'Export-ready factory assortments',
        gallery: [
          'assets/images/bulk-rack-main.jpg',
          'assets/images/mens-denim.jpg',
          'assets/images/hero-apparel.jpg',
          'assets/images/casual-folded-swatches.jpg',
        ],
      },
    };

    const params = new URLSearchParams(window.location.search);
    const rawCat = params.get('cat') || 'casual-shirts';
    const catKey = catalogData[rawCat] ? rawCat : 'casual-shirts';
    const data = catalogData[catKey];

    document.title = `${data.title} | Product Categories | K&K INTERNATIONAL PRIVATE LIMITED`;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    setText('pd-breadcrumb-current', data.crumb);
    setText('pd-category-pill', data.pill);
    setText('pd-title', data.title);
    setText('pd-lead', data.lead);
    setText('pd-spec-fabric', data.fabric);
    setText('pd-spec-fit', data.fit);
    setText('pd-spec-sizes', data.sizes);
    setText('pd-spec-color', data.color);
    setText('pd-spec-moq', data.moq);
    setText('pd-desc-text', data.desc);

    const checkList = document.getElementById('pd-check-list');
    if (checkList && Array.isArray(data.bullets)) {
      checkList.innerHTML = '';
      data.bullets.forEach((b) => {
        const li = document.createElement('li');
        const circle = document.createElement('span');
        circle.className = 'pd-check-circle';
        circle.setAttribute('aria-hidden', 'true');
        circle.innerHTML = '&#10003;';
        const txt = document.createElement('span');
        txt.textContent = b;
        li.append(circle, txt);
        checkList.appendChild(li);
      });
    }

    if (pdMainImg && data.gallery && data.gallery.length) {
      pdMainImg.src = data.gallery[0];
      pdMainImg.alt = data.title;
      pdThumbs.forEach((btn, i) => {
        const src = data.gallery[i] || data.gallery[0];
        btn.dataset.src = src;
        btn.classList.toggle('is-active', i === 0);
        const im = btn.querySelector('img');
        if (im) im.src = src;
      });
      const c1 = document.getElementById('pd-collage-1');
      const c2 = document.getElementById('pd-collage-2');
      const c3 = document.getElementById('pd-collage-3');
      if (c1) c1.src = data.gallery[1] || data.gallery[0];
      if (c2) c2.src = data.gallery[3] || data.gallery[2] || data.gallery[0];
      if (c3) c3.src = data.gallery[2] || data.gallery[0];
    }

    // Dynamically render the other 4 official product categories in Related Products
    const relGrid = document.querySelector('.pd-related-grid');
    if (relGrid) {
      const relatedMeta = {
        'denim-jeans': { img: 'assets/images/mens-denim.jpg', desc: 'Selvedge, stretch & enzyme-washed fits' },
        'casual-shirts': { img: 'assets/images/cat-casual.jpg', desc: 'Oxford, linen & yarn-dyed checks' },
        'formal-shirts': { img: 'assets/images/cat-formal.jpg', desc: 'Crisp cotton poplin & executive tailoring' },
        'private-label': { img: 'assets/images/cat-privatelabel.jpg', desc: 'Custom woven labels, trims & tags' },
        'bulk-wholesale': { img: 'assets/images/cat-bulk.jpg', desc: 'Export-ready factory assortments' },
      };
      const others = Object.keys(relatedMeta).filter((k) => k !== catKey).slice(0, 4);
      relGrid.innerHTML = '';
      others.forEach((k, idx) => {
        const item = catalogData[k];
        const meta = relatedMeta[k];
        const num = String(idx + 1).padStart(2, '0');
        const card = document.createElement('a');
        card.href = `product-detail.html?cat=${k}`;
        card.className = 'cat-lux-card pd-rel-lux';
        card.innerHTML = `
          <div class="cat-lux-media pd-rel-lux-media">
            <span class="cat-lux-num">${num}</span>
            <img src="${meta.img}" alt="${item.productName}" class="cat-lux-img cat-lux-img-center" />
          </div>
          <div class="cat-lux-body pd-rel-lux-body">
            <h3>${item.productName}</h3>
            <p>${meta.desc}</p>
            <span class="cat-lux-cta">
              <span>View Details</span>
              <span class="cat-lux-arrow" aria-hidden="true">&rarr;</span>
            </span>
          </div>
        `;
        relGrid.appendChild(card);
      });

      const relCircles = document.querySelectorAll('.pd-related-arrows .pd-rel-circle');
      const getRelStep = () => {
        const firstCard = relGrid.querySelector('.pd-rel-lux');
        return firstCard ? firstCard.getBoundingClientRect().width + 14 : 260;
      };
      const scrollRelatedBy = (dir) => {
        const maxScroll = relGrid.scrollWidth - relGrid.clientWidth;
        if (maxScroll <= 4) return;
        const step = getRelStep();
        if (dir > 0 && relGrid.scrollLeft >= maxScroll - 8) {
          relGrid.scrollTo({ left: 0, behavior: 'smooth' });
        } else if (dir < 0 && relGrid.scrollLeft <= 8) {
          relGrid.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          relGrid.scrollBy({ left: dir * step, behavior: 'smooth' });
        }
      };

      if (relCircles.length >= 2) {
        relCircles[0].addEventListener('click', () => scrollRelatedBy(-1));
        relCircles[1].addEventListener('click', () => scrollRelatedBy(1));
      }

      let relAutoTimer = null;
      const startRelAuto = () => {
        if (relAutoTimer) clearInterval(relAutoTimer);
        relAutoTimer = setInterval(() => {
          if (relGrid.scrollWidth > relGrid.clientWidth + 10) {
            scrollRelatedBy(1);
          }
        }, 3000);
      };
      const stopRelAuto = () => {
        if (relAutoTimer) {
          clearInterval(relAutoTimer);
          relAutoTimer = null;
        }
      };

      startRelAuto();
      relGrid.addEventListener('touchstart', stopRelAuto, { passive: true });
      relGrid.addEventListener('touchend', startRelAuto, { passive: true });
      relGrid.addEventListener('mouseenter', stopRelAuto);
      relGrid.addEventListener('mouseleave', startRelAuto);
    }

    const pdQuoteBtn = document.getElementById('pd-quote-btn');
    if (pdQuoteBtn) pdQuoteBtn.dataset.product = data.productName;
    const pdWaBtn = document.getElementById('pd-wa-btn');
    if (pdWaBtn) {
      pdWaBtn.href = `https://wa.me/917567405111?text=${encodeURIComponent(
        `Hello K&K International, I would like an enquiry for ${data.productName}.`
      )}`;
    }
  }

  // About Page — Inside Our Company Interactive Bento Tabs
  const companyBento = document.getElementById('ab-company-bento');
  const companyTabs = document.querySelectorAll('[data-company-tab]');
  if (companyBento && companyTabs.length) {
    const companyGalleryMap = {
      facility: [
        { src: 'assets/images/mfg-factory-floor.jpg', alt: 'K&K International high-capacity garment manufacturing floor and stitching lines' },
        { src: 'assets/images/mf-proc-pattern.jpg', alt: 'Pattern drafting and technical garment grading workspace' },
        { src: 'assets/images/about-sewing-craft.jpg', alt: 'Precision single-needle stitching and garment inspection' },
        { src: 'assets/images/bulk-rack-main.jpg', alt: 'Finished tailored menswear dress shirts hanging on export racks' },
        { src: 'assets/images/mfg-packaging.jpg', alt: 'Branded garment tagging and export-ready finishing desk' },
      ],
      production: [
        { src: 'assets/images/about-sewing-craft.jpg', alt: 'Industrial sewing workstation producing heavy menswear apparel' },
        { src: 'assets/images/mfg-stitching.jpg', alt: 'Operator guiding denim seams on industrial lockstitch machine' },
        { src: 'assets/images/mfg-cutting.jpg', alt: 'Automated rotary fabric cutting table for accurate panels' },
        { src: 'assets/images/mfg-factory-floor.jpg', alt: 'Full-scale apparel stitching production floor in operation' },
        { src: 'assets/images/mf-proc-fabric.jpg', alt: 'Premium indigo denim and woven fabric rolls staged for cutting' },
      ],
      quality: [
        { src: 'assets/images/mf-proc-qc.jpg', alt: 'Dedicated quality assurance team inspecting garment stitching and measurements' },
        { src: 'assets/images/private-label-swatches.jpg', alt: 'Fabric shade band and woven trim color matching' },
        { src: 'assets/images/formal-collar-closeup.jpg', alt: 'Structured crisp collar and placket stitching inspection' },
        { src: 'assets/images/denim-charcoal-pocket.jpg', alt: 'Heavyweight denim rivet, bar-tack and wash inspection' },
        { src: 'assets/images/casual-folded-swatches.jpg', alt: 'Pre-shrunk cotton shirting fabric quality testing' },
      ],
      packing: [
        { src: 'assets/images/mfg-packaging.jpg', alt: 'Custom K&K hangtag finishing and retail folding station' },
        { src: 'assets/images/formal-folded-trio.jpg', alt: 'Neatly pressed formal shirts packed in assortments' },
        { src: 'assets/images/bulk-rack-main.jpg', alt: 'Steam-pressed shirts prepared for bulk poly-bag packing' },
        { src: 'assets/images/denim-selvedge-fold.jpg', alt: 'Stacked wholesale denim jeans ready for ratio carton packing' },
        { src: 'assets/images/mens-shirts.jpg', alt: 'Color-sorted men shirts staged for international shipment' },
      ],
      team: [
        { src: 'assets/images/mfg-factory-floor.jpg', alt: 'Skilled K&K International production operators and supervisors on the floor' },
        { src: 'assets/images/mf-proc-qc.jpg', alt: 'Technical garment merchandisers and QA leads reviewing bulk runs' },
        { src: 'assets/images/mf-proc-pattern.jpg', alt: 'Master pattern makers preparing graded size specifications' },
        { src: 'assets/images/about-sewing-craft.jpg', alt: 'Experienced tailoring specialists handling precision stitching' },
        { src: 'assets/images/mfg-stitching.jpg', alt: 'Dedicated assembly line craftsmen focused on seam consistency' },
      ],
    };

    const bentoImgs = companyBento.querySelectorAll('img');
    companyTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-company-tab');
        const list = companyGalleryMap[key];
        if (!list) return;

        companyTabs.forEach((btn) => {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        companyBento.classList.add('is-switching');
        setTimeout(() => {
          bentoImgs.forEach((imgEl, i) => {
            if (list[i]) {
              imgEl.src = list[i].src;
              imgEl.alt = list[i].alt;
            }
          });
          companyBento.classList.remove('is-switching');
        }, 140);
      });
    });
  }
});
