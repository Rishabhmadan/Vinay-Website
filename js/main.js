/**
 * Premium Dynamic Scripting for Vinay Solanki Revamp
 * Author: Antigravity Team
 */

document.addEventListener('DOMContentLoaded', () => {
  // Theme Switching
  const themeToggle = document.getElementById('theme-toggle');
  
  // Set theme from localStorage or default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
      localStorage.setItem('theme', theme);
    });
  }

  // Sticky Header Scrolled State
  const header = document.querySelector('.header-wrapper');
  const checkScroll = () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial check

  // Reading Progress Bar
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      progressBar.style.width = scrolled + '%';
    });
  }

  // IntersectionObserver for Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing once revealed
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // Active Navigation Link Highlighting
  const currentUrl = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      // Handle home/index vs subpages
      if (currentUrl === '/' || currentUrl.endsWith('index.html')) {
        if (href === 'index.html' || href === '/') {
          link.classList.add('active');
        }
      } else if (currentUrl.includes(href) && href !== 'index.html' && href !== '/') {
        link.classList.add('active');
      }
    }
  });

  // Mobile Hamburger Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.querySelector('.nav-links');
  
  if (hamburger && navLinksContainer) {
    // Create mobile menu panel dynamically if needed or toggle responsive class
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinksContainer.classList.toggle('mobile-active');
      
      // Animate hamburger bars
      const spans = hamburger.querySelectorAll('span');
      if (hamburger.classList.contains('active')) {
        spans[0].style.transform = 'translateY(8px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
        
        // Show menu slide overlay
        navLinksContainer.style.display = 'flex';
        navLinksContainer.style.flexDirection = 'column';
        navLinksContainer.style.position = 'fixed';
        navLinksContainer.style.top = '73px';
        navLinksContainer.style.left = '0';
        navLinksContainer.style.width = '100vw';
        navLinksContainer.style.height = 'calc(100vh - 73px)';
        navLinksContainer.style.backgroundColor = 'var(--bg)';
        navLinksContainer.style.padding = '3rem 2rem';
        navLinksContainer.style.gap = '2.5rem';
        navLinksContainer.style.zIndex = '999';
        navLinksContainer.style.animation = 'slideIn 0.3s forwards';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
        
        navLinksContainer.style.display = '';
        navLinksContainer.style.flexDirection = '';
        navLinksContainer.style.position = '';
        navLinksContainer.style.backgroundColor = '';
        navLinksContainer.style.padding = '';
        navLinksContainer.style.gap = '';
        navLinksContainer.style.animation = '';
      }
    });

    // Close mobile menu on clicking links
    navLinksContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (hamburger.classList.contains('active')) {
          hamburger.click();
        }
      });
    });
  }

  // Blog Category Filtering
  const filterChips = document.querySelectorAll('.filter-chip');
  const blogCards = document.querySelectorAll('.blog-card-wrapper');

  if (filterChips.length > 0 && blogCards.length > 0) {
    filterChips.forEach(chip => {
      chip.addEventListener('click', () => {
        // Toggle active chip style
        filterChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const filterValue = chip.getAttribute('data-filter');

        blogCards.forEach(card => {
          const category = card.getAttribute('data-category');
          
          if (filterValue === 'all' || category === filterValue) {
            // First display it
            card.style.display = 'block';
            
            // Then apply smooth fade-in after a micro-delay to let display update
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 50);
          } else {
            // Apply fade-out and translation effect
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            // Wait for transitions to finish before setting display none
            setTimeout(() => {
              if (card.style.opacity === '0') {
                card.style.display = 'none';
              }
            }, 400);
          }
        });
      });
    });
  }

  // Contact Form Submission Animation
  const contactForm = document.getElementById('consultation-form');
  const formCardContainer = document.getElementById('form-card-container');

  if (contactForm && formCardContainer) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect user info for personalized feedback
      const userName = document.getElementById('input-name')?.value || 'Friend';
      
      // Animate form card fading out
      formCardContainer.style.opacity = '0';
      formCardContainer.style.transform = 'scale(0.95)';
      formCardContainer.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

      setTimeout(() => {
        // Replace form with premium glassmorphism success content
        formCardContainer.innerHTML = `
          <div style="text-align: center; padding: 2rem 1rem;" class="reveal active">
            <div style="background: linear-gradient(135deg, var(--accent) 0%, #059669 100%); width: 70px; height: 70px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 2rem auto; box-shadow: 0 0 20px rgba(16, 185, 129, 0.4); animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style="font-size: 2.25rem; font-family: 'Outfit'; margin-bottom: 1rem; background: var(--primary-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Inquiry Submitted!</h2>
            <p style="font-size: 1.1rem; color: var(--text); font-weight: 600; margin-bottom: 1rem;">Thank you, ${userName}!</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; max-width: 320px; margin: 0 auto 2.5rem auto;">
              Your details have been successfully transmitted. Vinay directly reviews all startup pitches and advisory inquiries, and will reach out to you within 48 business hours.
            </p>
            <button onclick="window.location.reload();" class="btn btn-secondary" style="font-size: 0.9rem; padding: 0.75rem 1.5rem;">
              <span>Submit Another Inquiry</span>
            </button>
          </div>
        `;
        
        // Fade success content in beautifully
        formCardContainer.style.opacity = '1';
        formCardContainer.style.transform = 'scale(1)';
      }, 400);
    });
  }

  // 3D Book Cover Mouse-Tracking Tilt Effect
  const bookVisual = document.getElementById('book-visual-wrapper');
  const bookContainer = document.getElementById('book-container-3d');

  if (bookVisual && bookContainer) {
    bookVisual.addEventListener('mousemove', (e) => {
      const rect = bookVisual.getBoundingClientRect();
      
      // Get mouse position relative to the visual container
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate normalized offsets (-0.5 to 0.5) from the center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const percentX = (x - centerX) / centerX;
      const percentY = (y - centerY) / centerY;
      
      // Compute tilt angles (max tilt: 22 degrees)
      const maxTilt = 22;
      const rotateY = percentX * maxTilt;
      const rotateX = -percentY * maxTilt; // invert Y to rotate up when cursor is high
      
      // Apply transform with minimum lag for interactive response
      bookContainer.style.transition = 'transform 0.08s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      bookContainer.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale3d(1.04, 1.04, 1.04)`;
    });

    bookVisual.addEventListener('mouseleave', () => {
      // Restore default resting transform and smooth transition
      bookContainer.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
      bookContainer.style.transform = 'rotateY(-15deg) rotateX(5deg) scale3d(1, 1, 1)';
    });
  }
});

// CSS Animations injected dynamically
const style = document.createElement('style');
style.textContent = `
@keyframes slideIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: scale(1); }
}
`;
document.head.appendChild(style);
