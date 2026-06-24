document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initClientMarquee();
  initProjectsFilter();
  initOrgChart();
  initRFQForm();
  initWhatsAppWidget();
});

/* ==========================================================================
   1. NAVIGATION LOGIC
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('header');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  // Sticky Header on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close Mobile Menu on Nav Link Click (only for hash links)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Don't close if it's a dropdown toggle on mobile
      if (window.innerWidth <= 768 && link.classList.contains('dropdown-toggle')) {
        e.preventDefault();
        const submenu = link.nextElementSibling;
        if (submenu) {
          submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
        }
        return;
      }
      
      if (href && href.startsWith('#')) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (window.innerWidth <= 768) {
          menu.style.display = 'none';
        }
      });
    }
  });
}

/* ==========================================================================
   2. CLIENT SLIDER MARQUEE (EMAAR, Nakheel, DP World, etc.)
   ========================================================================== */
function initClientMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  // We double the elements inside the marquee to create an endless loop
  const clone = track.innerHTML;
  track.innerHTML = clone + clone;
}

/* ==========================================================================
   3. FEATURED PROJECTS (Filterable Portfolio)
   ========================================================================== */
function initProjectsFilter() {
  const projectCards = document.querySelectorAll('.projects-grid .project-card');
  const filterBtns = document.querySelectorAll('.projects-filter .filter-btn');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-categories').split(' ');
        if (filterVal === 'all' || categories.includes(filterVal)) {
          card.style.display = 'block';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   4. INTERACTIVE ORGANIZATIONAL CHART
   ========================================================================== */
const staffData = {
  'director': {
    name: 'Sinan Koloth Davood',
    title: 'Managing Director',
    qual: 'BE (Mechanical Engineering)',
    desc: 'Directs the overall engineering, sales, production, and corporate administration pipelines. Serves as the primary coordinator for key contractor partnerships with Emaar and Nakheel across the UAE.',
    contact: '+971 58 514 9009'
  },
  'sales': {
    name: 'Majeed Cheedi Kunnummal',
    title: 'Sales & Marketing Head',
    qual: 'BE (Mechanical) / MBA (Marketing)',
    desc: 'Oversees the pre-qualification submittals for major consultants (ATKINS, Arkiplan) and secures Nominated Subcontractor agreements. Manages estimations and B2B contract negotiations.',
    contact: 'sales@ocel.ae'
  },
  'production': {
    name: 'Babar Akhtar',
    title: 'Production General Manager',
    qual: 'BE (Industrial Production) / MBA',
    desc: 'Directs operations at the 25,000 Sq.Ft Sharjah workshop. Manages resource scheduling, raw steel procurement, and fabrication workflows ensuring hot-dip galvanizing and structural compliance.',
    contact: 'production@ocel.ae'
  },
  'finance': {
    name: 'S. B. Moideen Kunhi',
    title: 'Finance Controller',
    qual: 'M.Com / CPA Equivalent',
    desc: 'Manages project auditing, bank guarantees, cash flow projections, and regulatory VAT filing (TRN 100565853700003) for public sector and developer account payables.',
    contact: 'accounts@ocel.ae'
  },
  'design': {
    name: 'Prashant Patil',
    title: 'Engineering & Design Head',
    qual: 'BE (Structural Engineering)',
    desc: 'Leads the drafting room in generating CAD shop drawings, finite element analysis (FEA) for canopy wind ratings, and structural calculations required for Estidama and municipality permits.',
    contact: 'design@ocel.ae'
  },
  'execution': {
    name: 'Saif Kazi & Site Team',
    title: 'Site Execution Lead Engineers',
    qual: 'BE (Civil Engineering) / certified OSHA',
    desc: 'Coordinates on-site installations, scaffolding setup, perimeter boundary alignment, and direct supervision of certified welder operators at project zones (Expo, Abu Dhabi Airport, Meydan).',
    contact: 'site.ops@ocel.ae'
  }
};

function initOrgChart() {
  const nodes = document.querySelectorAll('.org-node');
  const popup = document.getElementById('org-node-popup');
  const closeBtn = document.getElementById('popup-close-btn');

  if (nodes.length === 0 || !popup) return;

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const staffKey = node.getAttribute('data-staff');
      const data = staffData[staffKey];
      
      if (data) {
        nodes.forEach(n => n.classList.remove('active'));
        node.classList.add('active');

        document.getElementById('popup-name').innerText = data.name;
        document.getElementById('popup-role').innerText = `${data.title} (${data.qual})`;
        document.getElementById('popup-desc').innerText = data.desc;
        document.getElementById('popup-contact-text').innerText = data.contact;

        // Set avatar initials
        const initials = data.name.split(' ').map(w => w[0]).join('').substring(0, 2);
        document.getElementById('popup-avatar-initials').innerText = initials;

        popup.classList.add('active');
        
        if (window.innerWidth <= 768) {
          popup.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('active');
      nodes.forEach(n => n.classList.remove('active'));
    });
  }
}

/* ==========================================================================
   5. MULTI-STEP RFQ FORM WIZARD
   ========================================================================== */
function initRFQForm() {
  const form = document.getElementById('rfq-wizard-form');
  const steps = document.querySelectorAll('.form-step-panel');
  const stepIndicators = document.querySelectorAll('.form-step');
  const nextBtns = document.querySelectorAll('.btn-next');
  const prevBtns = document.querySelectorAll('.btn-prev');
  const successScreen = document.getElementById('rfq-success');
  let currentStep = 0;

  if (!form) return;

  // Move to next step
  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        stepIndicators[currentStep].classList.remove('active');
        stepIndicators[currentStep].classList.add('completed');

        steps[currentStep].classList.remove('active');
        currentStep++;
        steps[currentStep].classList.add('active');
        stepIndicators[currentStep].classList.add('active');
      }
    });
  });

  // Move to previous step
  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stepIndicators[currentStep].classList.remove('active');
      steps[currentStep].classList.remove('active');
      currentStep--;
      steps[currentStep].classList.add('active');
      stepIndicators[currentStep].classList.add('active');
      stepIndicators[currentStep].classList.remove('completed');
    });
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateStep(currentStep)) {
      form.style.display = 'none';
      document.querySelector('.form-steps').style.display = 'none';
      successScreen.classList.add('active');
      successScreen.scrollIntoView({ behavior: 'smooth' });
    }
  });

  // File drag & drop feedback
  const dropZone = document.getElementById('file-dropzone');
  const fileInput = document.getElementById('rfq-file');
  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        dropZone.querySelector('.file-upload-text').innerHTML = `Selected File: <span>${fileInput.files[0].name}</span>`;
      }
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--color-accent)';
        dropZone.style.backgroundColor = 'rgba(255, 184, 0, 0.05)';
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--color-border)';
        dropZone.style.backgroundColor = 'transparent';
      }, false);
    });

    dropZone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      const files = dt.files;
      if (files.length > 0) {
        fileInput.files = files;
        dropZone.querySelector('.file-upload-text').innerHTML = `Dropped File: <span>${files[0].name}</span>`;
      }
    });
  }

  // Simple client-side step validator
  function validateStep(stepIdx) {
    const activePanel = steps[stepIdx];
    const requiredInputs = activePanel.querySelectorAll('[required]');
    let isValid = true;

    activePanel.querySelectorAll('.form-input').forEach(input => {
      input.style.borderColor = 'var(--color-border)';
    });

    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--color-error)';
      }

      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          isValid = false;
          input.style.borderColor = 'var(--color-error)';
        }
      }
    });

    return isValid;
  }
}

/* ==========================================================================
   6. WHATSAPP FLOATING WIDGET
   ========================================================================== */
function initWhatsAppWidget() {
  const widget = document.getElementById('whatsapp-chat-widget');
  if (!widget) return;

  widget.addEventListener('click', () => {
    const phoneNumber = '+971585149009';
    const textMessage = 'Hello OCEL Technical Service, I would like to request a quote or project drawings details.';
    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  });
}
