document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle ---
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('svg');

  // Icons SVG definitions
  const sunIcon = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.364l-.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" />`;
  const moonIcon = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />`;

  const getSavedTheme = () => (() => { try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; } })();

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.innerHTML = theme === 'light' ? moonIcon : sunIcon;
    try { localStorage.setItem('theme', theme); } catch { /* Private browser storage may be disabled. */ }
  };

  // Initial Theme Setup
  applyTheme(getSavedTheme());

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const menuIcon = menuToggle.querySelector('svg');

  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('site-nav--open');
    if (mainNav.classList.contains('site-nav--open')) {
      menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />`; // X icon
    } else {
      menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`; // Hamburger
    }
  });

  // Close menu when clicking nav link on mobile
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('site-nav--open');
      menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
    });
  });

  // --- Scroll Spy & Animations ---
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.site-nav__link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies mid-viewport
    threshold: 0
  };

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('site-nav__link--active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('site-nav__link--active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => scrollSpyObserver.observe(section));

  // Fade-in animation on scroll (Progressive Enhancement)
  document.body.classList.add('proposal-page--animated');

  const fadeObserverOptions = {
    root: null,
    rootMargin: '0px 0px 50px 0px',
    threshold: 0.05
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  }, fadeObserverOptions);

  document.querySelectorAll('.reveal').forEach(el => fadeObserver.observe(el));

  // --- Separation of Powers Tabs ---
  const tabButtons = document.querySelectorAll('.tabs__button');
  const tabPanels = document.querySelectorAll('.tabs__panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabButtons.forEach(b => b.classList.remove('tabs__button--active'));
      tabPanels.forEach(p => p.classList.remove('tabs__panel--active'));

      btn.classList.add('tabs__button--active');
      const targetPanel = document.getElementById(`${target}-tab`);
      if (targetPanel) {
        targetPanel.classList.add('tabs__panel--active');
      }
    });
  });

  // --- Proposed Government Structure Interactive Purpose Inspector ---
  const structureData = {
    citizens_top: {
      badge: "Sovereign People",
      title: "Citizens (Supreme Authority)",
      authority: "Authority: Supreme Sovereign (Non-delegable)",
      desc: "The ultimate source of political authority and democratic legitimacy. Political power originates from the people and is exercised through elections and other lawful democratic participation, including Philippine initiative and referendum, public deliberation and civic oversight. AI possesses zero sovereign authority and operates purely under delegated constitutional limits.",
      functions: [
        "Elect human AI Overseers (President, Congress, Mayors)",
        "Establish national societal goals and moral priorities",
        "Inspect lawfully released, redacted public summaries and audit findings",
        "Use proposed explanation and human-review safeguards alongside remedies available under applicable law"
      ]
    },
    votes_arrow: {
      badge: "Electoral Mandate",
      title: "Democratic Elections",
      authority: "Mechanism: Direct Democratic Representation",
      desc: "Regular elections transfer popular authority from citizens to human representatives. AI plays no role in political elections or voting sovereignty.",
      functions: [
        "Translates citizen votes into policy mandates",
        "Holds human representatives accountable for AI civil service behavior",
        "Preserves democratic choice at national, state, and local levels"
      ]
    },
    overseers: {
      badge: "Human Overseers",
      title: "Elected Representatives (AI Overseers)",
      authority: "Authority: Constitutional & Strategic Leadership",
      desc: "President, Congress, Governors, and Mayors transition from managing bureaucracy to high-level strategic governance and AI oversight.",
      functions: [
        "Writing and approving national policy and legislation",
        "Setting strategic goals and approving operational budgets",
        "Auditing AI performance and investigating system errors",
        "Replacing malfunctioning AI models and protecting citizen rights"
      ]
    },
    mandate_arrow: {
      badge: "Executive Directives",
      title: "Statutory Parameters & Directives",
      authority: "Mechanism: Machine-Readable Legal Mandates",
      desc: "Elected officials pass legislation and operational goals, translating public policy into clear, verifiable constraints for AI execution.",
      functions: [
        "Defines budget limits and legal parameters",
        "Establishes strict non-negotiable compliance rules",
        "Authorizes AI Deputies to execute routine tasks"
      ]
    },
    council: {
      badge: "Technical & Ethical Audit",
      title: "National AI Governance Council",
      authority: "Authority: Independent Audit & Safety Compliance",
      desc: "An independent oversight body enforcing technical standards, cybersecurity defenses, multi-model audits, and ethical alignment across all public AI systems.",
      functions: [
        "Conducting multi-model cross-examinations (No AI supervises itself)",
        "Enforcing cybersecurity defenses and data privacy protocols",
        "Managing least-privilege, logged emergency suspension procedures and independent model audits",
        "Publishing lawfully releasable, redacted audit reports and contextualized compliance measures"
      ]
    },
    supervise_arrow: {
      badge: "Continuous Inspection",
      title: "Multi-AI Peer Supervision",
      authority: "Mechanism: Automated Audit & Ethics Cross-Check",
      desc: "Independent Audit, Ethics, and Cybersecurity AI systems continuously cross-examine the executing AI Deputies in real time.",
      functions: [
        "Flags unexpected model variance or potential bias",
        "Monitors procurement for corruption or favoritism signals",
        "Maintains restricted, tamper-evident audit evidence and publishes lawfully releasable, redacted findings"
      ]
    },
    deputies: {
      badge: "Automated Civil Service",
      title: "AI Deputies (Executive Execution)",
      authority: "Authority: Delegated Operational Execution Only",
      desc: "Specialized executive AI departments (Finance, Health, Education, Transportation, Agriculture, Environment, Justice) managing daily civil service operations.",
      functions: [
        "Budgeting, procurement, and tax administration",
        "Permit processing, scheduling, and logistics optimization",
        "Regulatory assistance subject to bias testing and human review",
        "Continuous real-time reporting of national metrics"
      ]
    },
    deliver_arrow: {
      badge: "Real-Time Execution",
      title: "High-Speed Service Delivery",
      authority: "Mechanism: Automated Public Operations",
      desc: "A proposed service-delivery layer whose speed, accuracy and equity would need testing against existing public services.",
      functions: [
        "Instant permit generation and tax processing",
        "Optimized public transit and medical supply distribution",
        "Consistent application of legal standards without delay"
      ]
    },
    services: {
      badge: "Public Services",
      title: "Automated Government Services",
      authority: "Authority: Public Infrastructure Output",
      desc: "Public services designed for traceability and timely delivery; actual performance and fairness require independent evaluation.",
      functions: [
        "Processing citizen applications and business permits",
        "Managing public infrastructure, healthcare, and education funds",
        "Keeping restricted case records and publishing lawfully releasable, redacted decision summaries"
      ]
    },
    appeal_arrow: {
      badge: "Recourse Link",
      title: "Direct Benefit & Appeal Rights",
      authority: "Proposed safeguard: human review alongside jurisdiction-specific remedies",
      desc: "The project proposes accessible reasons, authorized case-record access and timely human review. Existing rights, disclosure limits and remedies depend on the jurisdiction; contests go to the competent independent authority.",
      functions: [
        "Delivers transparent public benefits directly to citizens",
        "Provides a proposed human-review route, subject to lawful jurisdiction and applicable procedures",
        "Protects individual rights against automated error"
      ]
    },
    citizens_bottom: {
      badge: "Public Accountability",
      title: "Citizens (Auditors & Beneficiaries)",
      authority: "Proposed safeguard: recourse through competent authorities under applicable law",
      desc: "This project proposes explanation and human-review safeguards alongside rights and remedies available under applicable law. Case records and audit evidence remain access-controlled; public summaries require lawful release and privacy redaction. Nonclassified does not mean public.",
      functions: [
        "Inspect lawfully released, redacted summaries; access personal case records through authorized procedures",
        "Contest decisions affecting personal legal status before the competent independent authority under applicable procedures",
        "Report AI misconduct or bias to the Governance Council",
        "Inform future election cycles through empirical government data"
      ]
    }
  };

  const updatePurposeInspector = (nodeKey) => {
    const data = structureData[nodeKey];
    if (!data) return;

    // Highlight active element in flow diagram
    document.querySelectorAll('.flow-diagram__item').forEach(node => {
      node.classList.remove('flow-diagram__item--active');
      if (node.dataset.node === nodeKey) {
        node.classList.add('flow-diagram__item--active');
      }
    });

    const inspector = document.getElementById('purpose-inspector');
    if (!inspector) return;

    // Fade effect
    inspector.style.opacity = 0;
    inspector.style.transform = 'translateY(10px)';

    setTimeout(() => {
      document.getElementById('purpose-badge').textContent = data.badge;
      document.getElementById('purpose-title').textContent = data.title;
      document.getElementById('purpose-authority').textContent = data.authority;
      document.getElementById('purpose-desc').textContent = data.desc;

      const funcList = document.getElementById('purpose-functions');
      funcList.innerHTML = '';
      data.functions.forEach(fn => {
        const li = document.createElement('li');
        li.textContent = fn;
        funcList.appendChild(li);
      });

      inspector.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      inspector.style.opacity = 1;
      inspector.style.transform = 'translateY(0)';
    }, 150);
  };

  // Add click and hover event listeners to flow diagram nodes
  document.querySelectorAll('.flow-diagram__item').forEach(node => {
    node.addEventListener('click', () => {
      updatePurposeInspector(node.dataset.node);
    });
    node.addEventListener('mouseenter', () => {
      updatePurposeInspector(node.dataset.node);
    });
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        updatePurposeInspector(node.dataset.node);
      }
    });
  });

  // Local decision dossiers and their state transitions live in ledger.js.

  // --- Vertical Timeline Progress Fill ---
  const timeline = document.querySelector('.timeline');
  const progressLine = document.querySelector('.timeline__progress');
  const timelineItems = document.querySelectorAll('.timeline__item');

  const updateTimeline = () => {
    if (!timeline || !progressLine) return;

    const rect = timeline.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Calculate how much of the timeline has scrolled past the center of the screen
    const startOffset = viewportHeight * 0.75;
    const scrollDelta = startOffset - rect.top;
    const timelineHeight = rect.height;

    let progressPercentage = (scrollDelta / timelineHeight) * 100;
    progressPercentage = Math.max(0, Math.min(100, progressPercentage));

    progressLine.style.height = `${progressPercentage}%`;

    // Activate individual nodes based on intersection
    timelineItems.forEach(item => {
      const itemRect = item.getBoundingClientRect();
      if (itemRect.top < viewportHeight * 0.75) {
        item.classList.add('timeline__item--active');
      } else {
        item.classList.remove('timeline__item--active');
      }
    });
  };

  window.addEventListener('scroll', updateTimeline);
  updateTimeline(); // Run once initially

  // Local reflection: deliberately not a form, so it cannot submit with JS off.
  const reflection = document.querySelector('.feedback-poll__form');
  const reflectionButton = document.querySelector('.feedback-poll__submit');
  if (reflection && reflectionButton) {
    reflectionButton.addEventListener('click', () => {
      const choice = reflection.querySelector('input[name="support"]:checked');
      document.getElementById('reflection-result').textContent = choice
        ? 'Your reflection: ' + (choice.value === 'yes' ? 'support a Phase I trial.' : 'require more safeguards.') + ' Nothing was submitted or saved.'
        : 'Choose an option to reflect locally. Nothing is submitted or saved.';
    });
    reflectionButton.disabled = false;
  }
});
