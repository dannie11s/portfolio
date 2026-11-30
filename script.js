/**
 * Danniel Serrano - Portfolio Script
 * Interactive behaviors: Theme toggling, modals, copy-to-clipboard, form handling
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initScrollSpy();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   Theme Switcher (Dark / Light)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('.theme-icon');
  const savedTheme = localStorage.getItem('danniel_portfolio_theme');

  if (savedTheme === 'light') {
    document.body.classList.remove('dark-theme');
    document.body.classList.add('light-theme');
    updateThemeIcon('light');
  } else {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
    updateThemeIcon('dark');
  }

  themeToggleBtn.addEventListener('click', () => {
    if (document.body.classList.contains('dark-theme')) {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('danniel_portfolio_theme', 'light');
      updateThemeIcon('light');
    } else {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
      localStorage.setItem('danniel_portfolio_theme', 'dark');
      updateThemeIcon('dark');
    }
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }
}

/* --------------------------------------------------------------------------
   Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('close-menu-btn');
  const menuOverlay = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta a');

  menuBtn?.addEventListener('click', () => {
    menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeMenu = () => {
    menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeMenu);
  menuOverlay?.addEventListener('click', (e) => {
    if (e.target === menuOverlay) closeMenu();
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* --------------------------------------------------------------------------
   Scrollspy (Active Nav Link Tracking)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Smooth Scroll Behavior
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   SuGuard Modal Functions
   -------------------------------------------------------------------------- */
window.openSuGuardModal = function() {
  const modal = document.getElementById('suguard-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeSuGuardModal = function() {
  const modal = document.getElementById('suguard-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
};

document.getElementById('suguard-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'suguard-modal') {
    window.closeSuGuardModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.closeSuGuardModal();
  }
});

/* --------------------------------------------------------------------------
   Clipboard Copy & Toast Notification
   -------------------------------------------------------------------------- */
window.copyToClipboard = function(text, btnElement) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied "${text}" to clipboard!`);
    if (btnElement) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = '<i class="fa-solid fa-check" style="color: #34d399;"></i>';
      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
      }, 2000);
    }
  }).catch(err => {
    console.error('Failed to copy: ', err);
  });
};

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* --------------------------------------------------------------------------
   Contact Form Handler
   -------------------------------------------------------------------------- */
window.handleFormSubmit = function(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  const statusEl = document.getElementById('form-status');

  // Prepare standard mailto fallback link
  const bodyContent = `Sender: ${name} (${email})\n\nMessage:\n${message}`;
  const mailtoLink = `mailto:serranodanniel17@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyContent)}`;

  statusEl.className = 'form-status success';
  statusEl.innerHTML = `Opening your email client... If it doesn't open automatically, <a href="${mailtoLink}" style="text-decoration: underline; color: #38bdf8;">click here to email Danniel</a>.`;

  // Trigger mail client
  window.location.href = mailtoLink;
};
