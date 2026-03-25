const cursorGlow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
menuBtn?.addEventListener('click', () => mobileNav.classList.toggle('open'));
document.querySelectorAll('.mobile-nav a').forEach(link => link.addEventListener('click', () => mobileNav.classList.remove('open')));

const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => revealObserver.observe(el));

const counters = document.querySelectorAll('.count');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target);
    let value = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      value += step;
      if (value >= target) value = target;
      el.textContent = value;
      if (value < target) requestAnimationFrame(tick);
    };
    tick();
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

const projectData = {
  painease: {
    type: 'Featured iOS App',
    title: 'PainEase',
    description: 'PainEase is a calming mobile app concept focused on supportive pain management through guided breathing, wellness information, and a soft healing-first interface.',
    focus: 'Calming UX, health-centered interaction, visual clarity, and a gentle app identity.',
    role: 'UI direction, concept design, interaction flow, and front-end app thinking.',
    tools: 'SwiftUI, product design, branding direction, and interface prototyping.',
    image: 'assets/painease.png'
  },
  colorfrenzy: {
    type: 'Interactive Game Project',
    title: 'Color Frenzy',
    description: 'A fast reaction game built around quick decisions, bold prompts, and touch-first gameplay. The challenge comes from speed and the need to stop yourself from tapping at the wrong time.',
    focus: 'High-energy interaction, bold visual feedback, and simple but addictive mechanics.',
    role: 'Gameplay implementation, screen design direction, and iteration based on feedback.',
    tools: 'Swift, iPad interaction design, motion cues, and leaderboard-ready UI thinking.',
    image: 'assets/colorfrenzy.png'
  },
  occ: {
    type: 'Academic Web Platform',
    title: 'OCC Web Assessment Tool',
    description: 'A structured academic reporting system for faculty and administrators with secure workflows, organized data handling, and reporting support.',
    focus: 'Architecture, reporting workflows, access control, and maintainable interface structure.',
    role: 'System thinking, interface planning, documentation support, and design refinement.',
    tools: 'Web architecture, frontend structure, role-based flows, and reporting design.',
    image: 'assets/occ.png'
  },
  shifa: {
    type: 'Business Website',
    title: 'Shifa Pharmacy Website',
    description: 'A clean pharmacy website concept designed to feel professional, trustworthy, and easy to navigate for real users seeking healthcare services and information.',
    focus: 'Trust-building visuals, service clarity, brand consistency, and polished layout design.',
    role: 'Brand direction, layout styling, UI refinement, and website presentation choices.',
    tools: 'HTML, CSS, branding, web UI design, and conversion-focused layout planning.',
    image: 'assets/shifa.png'
  },
  alp: {
    type: 'Inventory App Concept',
    title: 'ALP Inventory',
    description: 'An inventory-focused app concept built around structured item organization, user roles, and cloud-aware collaboration for managing products clearly and efficiently.',
    focus: 'Organization, roles, scalable item views, and clean management flows.',
    role: 'Product structure, visual design direction, and interaction planning.',
    tools: 'iOS app thinking, CloudKit concepts, role-based access, and workflow design.',
    image: 'assets/alp.png'
  },
  foundit: {
    type: 'Software Engineering Team Project',
    title: 'Safe Return',
    description: 'A lost-and-found reporting system with mobile-first reporting, QR verification, location tagging, and in-app messaging for a better campus recovery workflow.',
    focus: 'Usability, tracking, communication, and trustworthy verification features.',
    role: 'Backend development and testing strategy within the team project.',
    tools: 'Flutter, Firebase, Node.js, and software engineering collaboration.',
    image: 'assets/foundit.png'
  }
};

const modal = document.getElementById('projectModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalType = document.getElementById('modalType');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalFocus = document.getElementById('modalFocus');
const modalRole = document.getElementById('modalRole');
const modalTools = document.getElementById('modalTools');

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  modalImage.src = project.image;
  modalImage.alt = `${project.title} preview`;
  modalType.textContent = project.type;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalFocus.textContent = project.focus;
  modalRole.textContent = project.role;
  modalTools.textContent = project.tools;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card').forEach(card => {
  const key = card.dataset.project;
  card.addEventListener('click', () => openProject(key));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProject(key);
    }
  });
});

document.getElementById('openFeatured')?.addEventListener('click', () => openProject('painease'));
modalBackdrop?.addEventListener('click', closeProject);
modalClose?.addEventListener('click', closeProject);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) closeProject();
});

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

function applyTilt(event, element) {
  const rect = element.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const rotateX = ((y / rect.height) - 0.5) * -8;
  const rotateY = ((x / rect.width) - 0.5) * 10;
  element.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
}

document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('mousemove', (e) => applyTilt(e, el));
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

const magneticButtons = document.querySelectorAll('.magnetic');
magneticButtons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});
