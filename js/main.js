/**
 * LEAP LIMITLESS - CORE JAVASCRIPT
 * Executive Leadership & Immigrant Career Transformation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Drawer
  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  function openDrawer() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (drawerBackdrop) drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (drawerBackdrop) drawerBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // 2. Header Scroll Effect & Adaptive Dropdown Menu
  const header = document.querySelector('.site-header');
  const dropdownMenu = document.querySelector('.nav-dropdown-menu');
  const dropdownToggle = document.querySelector('.nav-item-dropdown');

  function checkAdaptiveDropdown() {
    if (!dropdownMenu || !dropdownToggle) return;

    if (document.body.classList.contains('lc-body')) {
      dropdownMenu.classList.add('adaptive-dark');
      return;
    }

    const rect = dropdownToggle.getBoundingClientRect();
    const sampleX = Math.round(rect.left + Math.min(60, rect.width / 2));
    const sampleY = Math.round(rect.bottom + 50);

    let isOverDark = false;
    const elements = document.elementsFromPoint(sampleX, sampleY);

    if (elements && elements.length) {
      for (const el of elements) {
        if (el === dropdownMenu || dropdownMenu.contains(el)) continue;
        if (el.closest('.site-header')) continue;

        // Dark section or dark container
        if (el.closest('.section-dark, .site-footer, .calc-output-panel, .diagnostic-header, .dark-surface, [data-theme="dark"]')) {
          isOverDark = true;
          break;
        }

        // Image or photo backdrop
        if (el.tagName === 'IMG' || el.tagName === 'PICTURE' || el.closest('.hero-image-frame, .hero-image-inner, .playbook-hero, .image-overlay')) {
          isOverDark = true;
          break;
        }

        // Background color brightness check
        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        const rgb = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (rgb) {
          const r = parseInt(rgb[1], 10);
          const g = parseInt(rgb[2], 10);
          const b = parseInt(rgb[3], 10);
          const isTransparent = bg.includes('rgba') && bg.includes(', 0)');
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          if (!isTransparent && brightness < 110) {
            isOverDark = true;
            break;
          }
        }
      }
    }

    if (isOverDark) {
      dropdownMenu.classList.add('adaptive-dark');
    } else {
      dropdownMenu.classList.remove('adaptive-dark');
    }
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
    checkAdaptiveDropdown();
  }, { passive: true });

  if (dropdownToggle) {
    dropdownToggle.addEventListener('mouseenter', checkAdaptiveDropdown);
  }
  checkAdaptiveDropdown();

  // 3. Modal Interactions (Consultation Intake)
  const modalTriggers = document.querySelectorAll('[data-open-modal]');
  const modalCloseButtons = document.querySelectorAll('[data-close-modal]');
  const modals = document.querySelectorAll('.modal-backdrop');

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-open-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(m => m.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // 4. Unified Submission Router (Submits to Microsoft Form: Leap Limitless Coaching Requests)
  const MS_FORM_ID = 'UpKv0Eu0xUSDrLy1GycO6-808UQy815Ct_t1ldoWaO9UNkY5S1lJR1pCWlpFQlJFSVlEQ0c0NzBGVC4u';
  const MS_FORM_BASE_URL = `https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=${MS_FORM_ID}`;
  const MS_FORM_API_URL = `https://forms.cloud.microsoft/formapi/api/d0af9252-b44b-44c5-83ac-bcb51b270eeb/users/44f134ef-f332-425e-b7fb-7595da1668ef/forms('${MS_FORM_ID}')/responses`;

  // Exact Question IDs from Gagan's Microsoft Form
  const MS_Q = {
    requestType: 'r99e013107f3542d7b71326586708f549',
    fullName: 'r2f2b4072347445aca2a1c4fbf6ab4341',
    email: 'rc41c2038581c478baf358654f07ef2cd',
    phone: 'r70a9d9278e7542f389109c5b3df81b67',
    roleOrg: 'r8c562b32fca5447383cc4a7848bf6606',
    focus: 'rca14cd2311164db891e38cca4dea0068',
    goals: 'readd2b5595e14cabaf81dc8c109a0f41'
  };

  function mapToMsFormChoice(type) {
    const t = String(type || '').toLowerCase();
    if (t.includes('discovery')) return 'Discovery Call (30-Min Consultation)';
    if (t.includes('pro bono')) return '1:1 Pro Bono Coaching Request';
    if (t.includes('nonprofit')) return 'Special Rates for Nonprofits';
    return 'General Inquiry / Newsletter';
  }

  window.buildPrefilledMsFormUrl = function (payload) {
    const choice = mapToMsFormChoice(payload.type);
    const params = new URLSearchParams({
      id: MS_FORM_ID,
      [MS_Q.requestType]: choice,
      [MS_Q.fullName]: payload.name || '',
      [MS_Q.email]: payload.email || '',
      [MS_Q.phone]: payload.phone || '',
      [MS_Q.roleOrg]: payload.roleOrg || '',
      [MS_Q.focus]: payload.focus || '',
      [MS_Q.goals]: payload.details || ''
    });
    return `https://forms.cloud.microsoft/Pages/ResponsePage.aspx?${params.toString()}`;
  };

  window.submitLeapLimitlessRequest = async function (payload) {
    const nowIso = new Date().toISOString();
    const choice = mapToMsFormChoice(payload.type);

    const msAnswers = [
      { questionId: MS_Q.requestType, answer1: choice },
      { questionId: MS_Q.fullName, answer1: payload.name || 'Website Visitor' },
      { questionId: MS_Q.email, answer1: payload.email || '' },
      { questionId: MS_Q.phone, answer1: payload.phone || 'Not provided' },
      { questionId: MS_Q.roleOrg, answer1: payload.roleOrg || 'Not specified' },
      { questionId: MS_Q.focus, answer1: payload.focus || 'General' },
      {
        questionId: MS_Q.goals,
        answer1: [payload.details, payload.extra, payload.sourcePage ? `(Source: ${payload.sourcePage})` : '']
          .filter(Boolean)
          .join(' | ')
      }
    ];

    const msBody = {
      startDate: nowIso,
      submitDate: nowIso,
      answers: JSON.stringify(msAnswers)
    };

    const endpoint = '/api/submit-ms-form';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(msBody)
      });
      const result = await response.json().catch(() => ({}));
      return {
        ok: response.ok,
        result,
        prefilledUrl: window.buildPrefilledMsFormUrl(payload)
      };
    } catch (networkErr) {
      console.warn('Direct MS Form API warning:', networkErr);
      return {
        ok: false,
        error: networkErr,
        prefilledUrl: window.buildPrefilledMsFormUrl(payload)
      };
    }
  };

  // Newsletter / Executive Briefing Opt-In Forms
  const briefingForms = document.querySelectorAll('.briefing-form');
  briefingForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button');
      if (input && input.value) {
        const subscriberEmail = input.value.trim();
        const origText = btn.innerHTML;
        btn.innerHTML = 'Subscribing...';
        btn.setAttribute('disabled', 'true');

        window.submitLeapLimitlessRequest({
          type: 'Newsletter Subscription',
          name: subscriberEmail.split('@')[0],
          email: subscriberEmail,
          focus: 'Monthly Coaching & Leadership Insights',
          details: 'Opted in via website newsletter form.'
        }).finally(() => {
          btn.innerHTML = 'Subscribed &amp; Confirmed <span class="icon">check</span>';
          btn.removeAttribute('disabled');
          btn.classList.add('btn-gold');
          input.value = '';
          setTimeout(() => {
            btn.innerHTML = origText;
            btn.classList.remove('btn-gold');
          }, 4000);
        });
      }
    });
  });

  // 5. Intersection Observer for Subtle Reveal
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // 6. Blueprint Tabs Switcher & Deep Linking (Rule 1 through Rule 5)
  const tabButtons = document.querySelectorAll('.blueprint-tab');
  const tabContents = document.querySelectorAll('.blueprint-content');

  function activateBlueprintTab(targetId, shouldScroll) {
    if (!targetId) return;
    const cleanId = targetId.replace(/^#/, '');
    const targetContent = document.getElementById(cleanId);
    const targetButton = document.querySelector(`.blueprint-tab[data-tab="${cleanId}"]`);

    if (targetContent && targetButton) {
      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      targetButton.classList.add('active');
      targetContent.classList.add('active');

      if (shouldScroll) {
        const headerOffset = 100;
        const elementPosition = targetButton.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: elementPosition - headerOffset,
          behavior: 'smooth'
        });
      }
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');
      activateBlueprintTab(targetId, false);
      if (history.replaceState) {
        history.replaceState(null, null, `#${targetId}`);
      }
    });
  });

  // Intercept all links targeting #tab-rule (including footer links)
  document.querySelectorAll('a[href*="#tab-rule"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const hashIndex = href.indexOf('#');
      if (hashIndex !== -1) {
        const hash = href.substring(hashIndex + 1);
        const targetContent = document.getElementById(hash);
        if (targetContent) {
          e.preventDefault();
          activateBlueprintTab(hash, true);
          if (history.pushState) {
            history.pushState(null, null, `#${hash}`);
          }
        }
      }
    });
  });

  // Handle URL hash on initial page load and on hashchange
  if (window.location.hash && window.location.hash.startsWith('#tab-rule')) {
    setTimeout(() => {
      activateBlueprintTab(window.location.hash, true);
    }, 150);
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash && window.location.hash.startsWith('#tab-rule')) {
      activateBlueprintTab(window.location.hash, true);
    }
  });

  // 7. Floating WhatsApp Quick-Connect Button + Anti-Spam Pre-Check Modal (Public Pages)
  const isInternalPage = /submissions\.html/i.test(window.location.pathname);
  if (!isInternalPage) {
    const waIconSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2C6.508 2 2.016 6.492 2.016 12.016c0 1.766.461 3.488 1.336 5.008L2 22l5.109-1.34a9.97 9.97 0 0 0 4.922 1.258h.004c5.523 0 10.016-4.492 10.016-10.016S17.555 2 12.031 2zm5.828 14.156c-.246.691-1.434 1.32-1.988 1.402-.508.074-1.168.105-1.883-.121-.434-.137-.992-.32-1.707-.629-3.004-1.297-4.965-4.324-5.113-4.523-.148-.199-1.219-1.621-1.219-3.094 0-1.473.77-2.195 1.043-2.496.273-.301.598-.375.797-.375s.398.004.574.012c.184.008.43-.07.672.512.246.598.844 2.059.918 2.207.074.148.125.324.023.523-.098.199-.148.324-.297.496-.148.172-.312.387-.445.52-.148.148-.305.309-.133.609.176.301.777 1.281 1.668 2.074 1.145 1.02 2.109 1.336 2.41 1.484.301.148.477.125.652-.074.176-.199.75-.875.949-1.176.199-.301.398-.25.672-.148.273.098 1.738.82 2.039.969.301.148.5.223.574.348.074.125.074.723-.172 1.414z"/></svg>';

    // Inject floating button
    if (!document.querySelector('.whatsapp-float')) {
      const waBtn = document.createElement('button');
      waBtn.type = 'button';
      waBtn.className = 'whatsapp-float';
      waBtn.setAttribute('data-whatsapp-trigger', '');
      waBtn.setAttribute('aria-label', 'Connect with Coach Gagan on WhatsApp');
      waBtn.title = 'Message Coach Gagan on WhatsApp';
      waBtn.innerHTML = `
        <span class="whatsapp-float-icon" aria-hidden="true">${waIconSvg}</span>
        <span class="whatsapp-float-label">WhatsApp</span>
      `;
      document.body.appendChild(waBtn);
    }

    // Inject Pre-Check Modal once
    let waBackdrop = document.getElementById('wa-precheck-modal');
    if (!waBackdrop) {
      waBackdrop = document.createElement('div');
      waBackdrop.id = 'wa-precheck-modal';
      waBackdrop.className = 'wa-modal-backdrop';
      waBackdrop.setAttribute('role', 'dialog');
      waBackdrop.setAttribute('aria-modal', 'true');
      waBackdrop.setAttribute('aria-labelledby', 'wa-modal-heading');
      waBackdrop.innerHTML = `
        <div class="wa-modal-card">
          <div class="wa-modal-header">
            <div class="wa-modal-title-group">
              <span class="wa-modal-badge-icon" aria-hidden="true">${waIconSvg}</span>
              <div>
                <h3 id="wa-modal-heading">Message Coach Gagan</h3>
                <p>Confidential coaching inquiries &amp; quick questions</p>
              </div>
            </div>
            <button type="button" class="wa-modal-close" id="wa-modal-close" aria-label="Close WhatsApp dialog">&times;</button>
          </div>
          <div class="wa-modal-body">
            <form id="wa-precheck-form" novalidate>
              <div class="wa-hp-trap" aria-hidden="true">
                <label for="wa-company-site">Leave this field empty</label>
                <input type="text" id="wa-company-site" name="company_site" tabindex="-1" autocomplete="off">
              </div>

              <div class="form-group">
                <label class="form-label" for="wa-first-name">Your Name *</label>
                <input type="text" id="wa-first-name" class="form-input" placeholder="e.g. Priya" maxlength="60" required>
              </div>

              <div class="form-group">
                <label class="form-label" for="wa-topic">How can Coach Gagan help? *</label>
                <select id="wa-topic" class="form-select" required>
                  <option value="" disabled selected>Select a coaching topic...</option>
                  <option value="1:1 Personal & Life Coaching">1:1 Personal &amp; Life Coaching</option>
                  <option value="Career Growth & Promotion">Career Growth &amp; Promotion</option>
                  <option value="Executive & Leadership Coaching">Executive &amp; Leadership Coaching</option>
                  <option value="Immigrant Professional Growth">Immigrant Professional Growth</option>
                  <option value="Corporate & Team Advisory">Corporate &amp; Team Advisory</option>
                  <option value="Pro Bono / Nonprofit Inquiry">Pro Bono / Nonprofit Inquiry</option>
                  <option value="Quick Question Before Booking">Quick Question Before Booking</option>
                </select>
              </div>

              <div class="wa-captcha-box">
                <div class="wa-captcha-top">
                  <label for="wa-captcha-answer">Quick Human Check *</label>
                  <button type="button" id="wa-captcha-refresh" class="wa-captcha-refresh">New Question</button>
                </div>
                <div class="wa-captcha-row">
                  <div id="wa-captcha-eq" class="wa-captcha-eq">...</div>
                  <span style="font-weight:700;color:var(--text-secondary);">=</span>
                  <input type="number" id="wa-captcha-answer" class="form-input wa-captcha-input" placeholder="Answer" required autocomplete="off" inputmode="numeric">
                </div>
                <div id="wa-error-msg" class="wa-error-msg" role="alert"></div>
              </div>

              <div id="wa-preview-box" class="wa-preview-box">
                <span class="wa-preview-label">WhatsApp Message Preview</span>
                <span id="wa-preview-text">Hi Coach Gagan, I'd like to connect about coaching with Leap Limitless.</span>
              </div>

              <button type="submit" class="wa-submit-btn">
                <span style="width:18px;height:18px;display:inline-flex;color:#25D366;">${waIconSvg}</span>
                <span>Continue to WhatsApp</span>
              </button>

              <p class="wa-modal-note">
                Coaching inquiries only. Unsolicited sales pitches are blocked.<br>
                Prefer to schedule directly? <a href="apply.html">Book a 30-Min Discovery Call</a>
              </p>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(waBackdrop);
    }

    const waForm = document.getElementById('wa-precheck-form');
    const waCloseBtn = document.getElementById('wa-modal-close');
    const waNameInput = document.getElementById('wa-first-name');
    const waTopicSelect = document.getElementById('wa-topic');
    const waEqEl = document.getElementById('wa-captcha-eq');
    const waAnsInput = document.getElementById('wa-captcha-answer');
    const waRefreshBtn = document.getElementById('wa-captcha-refresh');
    const waErrorEl = document.getElementById('wa-error-msg');
    const waHoneypot = document.getElementById('wa-company-site');
    const waPreviewText = document.getElementById('wa-preview-text');

    let waExpectedAnswer = 0;
    let waOpenedAt = 0;

    function buildWaMessage(nameVal, topicVal) {
      const cleanName = (nameVal || '').trim() || '[Your Name]';
      const cleanTopic = (topicVal || '').trim() || '[Coaching Topic]';
      return (
        `Hi Coach Gagan, this is ${cleanName}.\n` +
        `I'd like to connect regarding ${cleanTopic} with Leap Limitless.`
      );
    }

    function updateWaPreview() {
      if (!waPreviewText) return;
      const nameVal = (waNameInput?.value || '').trim();
      const topicOpt = waTopicSelect?.options?.[waTopicSelect.selectedIndex];
      const topicVal = waTopicSelect?.value ? (topicOpt?.text || waTopicSelect.value) : '';
      waPreviewText.textContent = buildWaMessage(nameVal, topicVal);
    }

    if (waNameInput) waNameInput.addEventListener('input', updateWaPreview);
    if (waTopicSelect) waTopicSelect.addEventListener('change', updateWaPreview);

    function generateWaChallenge() {
      const a = Math.floor(Math.random() * 8) + 2;
      const b = Math.floor(Math.random() * 7) + 1;
      waExpectedAnswer = a + b;
      if (waEqEl) waEqEl.textContent = `${a} + ${b}`;
      if (waAnsInput) waAnsInput.value = '';
    }

    function showWaError(msg) {
      if (!waErrorEl) return;
      waErrorEl.textContent = msg;
      waErrorEl.style.display = 'block';
    }

    function clearWaError() {
      if (!waErrorEl) return;
      waErrorEl.textContent = '';
      waErrorEl.style.display = 'none';
    }

    function openWaModal() {
      clearWaError();
      generateWaChallenge();
      updateWaPreview();
      waOpenedAt = Date.now();
      waBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => { if (waNameInput) waNameInput.focus(); }, 60);
    }

    function closeWaModal() {
      waBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-whatsapp-trigger]');
      if (trigger) {
        e.preventDefault();
        openWaModal();
      }
    });

    if (waCloseBtn) waCloseBtn.addEventListener('click', closeWaModal);
    if (waRefreshBtn) {
      waRefreshBtn.addEventListener('click', () => {
        clearWaError();
        generateWaChallenge();
        if (waAnsInput) waAnsInput.focus();
      });
    }

    waBackdrop.addEventListener('click', (e) => {
      if (e.target === waBackdrop) closeWaModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && waBackdrop.classList.contains('open')) {
        closeWaModal();
      }
    });

    if (waForm) {
      waForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearWaError();

        // 1. Honeypot check
        if (waHoneypot && waHoneypot.value.trim() !== '') {
          closeWaModal();
          return;
        }

        // 2. Bot speed check (must be open >= 1s)
        if (Date.now() - waOpenedAt < 1000) {
          showWaError('Please take a moment to complete the human check.');
          return;
        }

        const name = (waNameInput?.value || '').trim();
        const topic = (waTopicSelect?.value || '').trim();
        const ans = parseInt((waAnsInput?.value || '').trim(), 10);

        if (!name) {
          showWaError('Please enter your name.');
          waNameInput?.focus();
          return;
        }
        if (!topic) {
          showWaError('Please select a coaching topic.');
          waTopicSelect?.focus();
          return;
        }
        if (Number.isNaN(ans) || ans !== waExpectedAnswer) {
          showWaError('Incorrect sum. Please try the quick human check again.');
          generateWaChallenge();
          waAnsInput?.focus();
          return;
        }

        // Assemble WhatsApp URL dynamically only after verification (no raw wa.me in HTML)
        const target = ['1', '412', '634', '0208'].join('');
        const host = ['https://', 'wa', '.me/'].join('');
        const selectedTopicLabel = waTopicSelect?.options?.[waTopicSelect.selectedIndex]?.text || topic;
        const greeting = buildWaMessage(name, selectedTopicLabel);
        const finalUrl = `${host}${target}?text=${encodeURIComponent(greeting)}`;

        window.open(finalUrl, '_blank', 'noopener,noreferrer');
        waForm.reset();
        closeWaModal();
      });
    }
  }
});
