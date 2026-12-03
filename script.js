(() => {
  'use strict';

  const menuToggle = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  const chatLauncher = document.querySelector('#chat-launcher');
  const chatPanel = document.querySelector('#chat-panel');
  const chatClose = document.querySelector('#chat-close');
  const chatForm = document.querySelector('#chat-form');
  const chatInput = document.querySelector('#chat-input');
  const chatMessages = document.querySelector('#chat-messages');

  const setMenuOpen = (open) => {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };

  menuToggle?.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });
  primaryNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  const setChatOpen = (open) => {
    if (!chatPanel || !chatLauncher) return;
    chatPanel.hidden = !open;
    chatLauncher.setAttribute('aria-expanded', String(open));
    if (open) chatInput?.focus();
    else chatLauncher.focus();
  };
  chatLauncher?.addEventListener('click', () => setChatOpen(chatPanel?.hidden ?? true));
  chatClose?.addEventListener('click', () => setChatOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && chatPanel && !chatPanel.hidden) setChatOpen(false);
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') setMenuOpen(false);
  });

  const answerFor = (question) => {
    const text = question.trim().toLowerCase();
    if (/\b(service|offer|do you|what do|animation|anime|cartoon|2d|3d|ugc|product ad|edit|editing|content|social|marketing|film|story)\b/.test(text)) {
      return 'Locus Zyan offers AI UGC and product ads, AI filmmaking, anime and 2D/3D animation, AI video editing, content creation, social media management and AI-powered digital marketing. Current listing details are on the public Fiverr profile.';
    }
    if (/\b(price|pricing|cost|quote|contact|email|phone|whatsapp|reach|start|inquiry|inquire)\b/.test(text)) {
      return 'For current service details, pricing and inquiry options, open the public Locus Zyan Fiverr profile.';
    }
    if (/\b(work|portfolio|sample|project|example)\b/.test(text)) {
      return 'The selected work page links to public Fiverr portfolio titles and describes owner-reported project experience. Portfolio listings are seller-authored.';
    }
    if (/\b(review|rating|testimonial)\b/.test(text)) {
      return 'The public Fiverr profile displays a 5.0 average across two reviews. This site shows one full review text supplied by the owner, verbatim.';
    }
    return 'I do not have a prepared answer for that question. Please check the public Locus Zyan Fiverr profile for current service information.';
  };

  const addBubble = (text, kind) => {
    if (!chatMessages) return;
    const bubble = document.createElement('p');
    bubble.className = `chat-bubble ${kind === 'user' ? 'chat-bubble-user' : 'chat-bubble-assistant'}`;
    bubble.textContent = text;
    chatMessages.append(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const ask = (question) => {
    const clean = question.trim().slice(0, 240);
    if (!clean) return;
    addBubble(clean, 'user');
    addBubble(answerFor(clean), 'assistant');
  };

  chatForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!chatInput) return;
    ask(chatInput.value);
    chatInput.value = '';
    chatInput.focus();
  });
  document.querySelectorAll('#chat-suggestions [data-question]').forEach((button) => {
    button.addEventListener('click', () => ask(button.dataset.question || ''));
  });

  const popCards = document.querySelectorAll('.collab-brand, .collab-detail, .review-card, .route-project, .work-card');
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  if (popCards.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    const popObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-pop-in-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });
    popCards.forEach((card, index) => {
      card.style.setProperty('--pop-delay', `${Math.min(index * 75, 450)}ms`);
      card.classList.add('pop-in-pending');
      popObserver.observe(card);
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
