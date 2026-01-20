/* =========================
   LOADING SCREEN
========================= */
window.addEventListener("load", () => {
   const loader = document.querySelector(".loading-screen");
   if (!loader) return;
 
   setTimeout(() => {
     loader.classList.add("fade-out");
     setTimeout(() => loader.remove(), 600);
   }, 800);
 });
 
 
 /* =========================
    SMOOTH SCROLL NAVIGATION
 ========================= */
 document.querySelectorAll('.navbar a').forEach(anchor => {
   anchor.addEventListener('click', function (e) {
     e.preventDefault();
 
     const targetId = this.getAttribute('href');
     const targetSection = document.querySelector(targetId);
 
     if (targetSection) {
       targetSection.scrollIntoView({
         behavior: 'smooth',
         block: 'start'
       });
     }
   });
 });
 
 
 /* =========================
    ACTIVE NAV ON SCROLL
 ========================= */
 const sections = document.querySelectorAll("section");
 const navLinks = document.querySelectorAll(".navbar a");
 
 window.addEventListener("scroll", () => {
   let current = "";
 
   sections.forEach(section => {
     const sectionTop = section.offsetTop - 120;
     const sectionHeight = section.offsetHeight;
 
     if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
       current = section.getAttribute("id");
     }
   });
 
   navLinks.forEach(link => {
     link.classList.remove("active");
     if (link.getAttribute("href") === `#${current}`) {
       link.classList.add("active");
     }
   });
 });
 

/* =========================
   HOME SECTION - SMOOTH SCROLL
========================= */

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for CTA buttons
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Skip if it's just "#" or a download link
      if (href === '#' || this.hasAttribute('download')) return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});



const items = document.querySelectorAll('.experience-item');
const contents = document.querySelectorAll('.experience-content');

items.forEach(item => {
  item.addEventListener('click', () => {
    items.forEach(i => i.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    item.classList.add('active');
    document.getElementById(item.dataset.target).classList.add('active');
  });
});

/* =========================
   ABOUT SECTION ANIMATIONS
========================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------
     Shared Observer Options
  ------------------------- */
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
  };

  /* -------------------------
     About Hero Reveal
  ------------------------- */
  const aboutHero = document.querySelector('.about-hero');

  if (aboutHero) {
    aboutHero.style.opacity = '0';
    aboutHero.style.transform = 'translateY(40px)';
    aboutHero.style.transition = 'all 0.8s ease';

    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          heroObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    heroObserver.observe(aboutHero);
  }

  /* -------------------------
     Pillar Cards Reveal
  ------------------------- */
  const pillarCards = document.querySelectorAll('.pillar-card');

  pillarCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
  });

  const pillarObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 150);
        pillarObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  pillarCards.forEach(card => pillarObserver.observe(card));

  /* -------------------------
     Education & Credentials Reveal
  ------------------------- */
  const credentialItems = document.querySelectorAll(
    '.credential-item, .credentials-list li'
  );

  credentialItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease';
  });

  const credentialObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 120);
        credentialObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  credentialItems.forEach(item => credentialObserver.observe(item));

});

// Animate education cards
const educationCards = document.querySelectorAll('.education-card');

const educationObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 150);
      educationObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -100px 0px'
});

educationCards.forEach(card => {
  educationObserver.observe(card);
});


/* =========================
   PROJECTS SECTION - LIGHTWEIGHT
========================= */

document.addEventListener('DOMContentLoaded', () => {
  
  // Filter functionality
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      projectCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Modal functionality
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const viewBtns = document.querySelectorAll('.view-detail-btn');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const data = card.dataset;
      
      const tags = data.tags.split(',');
      const features = data.features.split('|');
      const links = JSON.parse(data.links);
      
      modalBody.innerHTML = `
        <div class="modal-header">
          <h2>${data.title}</h2>
          <p class="modal-subtitle">${data.subtitle}</p>
        </div>
        
        <div class="modal-tags">
          ${tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>

        <div class="modal-section">
          <h3>About the Project</h3>
          <p>${data.description}</p>
        </div>

        <div class="modal-section">
          <h3>Key Features</h3>
          <ul>${features.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>

        <div class="modal-section">
          <h3>Tools & Technologies</h3>
          <p>${data.tools}</p>
        </div>

        <div class="modal-section">
          <h3>My Role</h3>
          <p>${data.role}</p>
        </div>

        <div class="modal-section">
          <h3>Project Links</h3>
          <div class="modal-links">
            ${links.map(l => `
              <a href="${l.url}" class="modal-link" target="_blank">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                ${l.text}
              </a>
            `).join('')}
          </div>
        </div>
      `;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close modal
  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelector('.modal-close').addEventListener('click', closeModal);
  document.querySelector('.modal-overlay').addEventListener('click', closeModal);
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});

/* ================================
   CONTACT SECTION INTERACTIONS
================================ */

// Reveal on scroll
const contactCards = document.querySelectorAll('.contact-card');

const contactObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('contact-show');
      }
    });
  },
  {
    threshold: 0.2
  }
);

contactCards.forEach(card => {
  contactObserver.observe(card);
});


// Reflective hover effect (light follow)
contactCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });

  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--x', `50%`);
    card.style.setProperty('--y', `50%`);
  });
});


// Optional: copy email / whatsapp on click
contactCards.forEach(card => {
  card.addEventListener('click', (e) => {
    const type = card.querySelector('h4')?.innerText;

    if (type === 'Email') {
      e.preventDefault();
      navigator.clipboard.writeText('your@email.com');
      showContactToast('Email copied to clipboard');
    }

    if (type === 'WhatsApp') {
      e.preventDefault();
      navigator.clipboard.writeText('+628xxxxxxxxxx');
      showContactToast('WhatsApp number copied');
    }
  });
}); 


// Simple toast
function showContactToast(text) {
  const toast = document.createElement('div');
  toast.className = 'contact-toast';
  toast.innerText = text;

  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}
