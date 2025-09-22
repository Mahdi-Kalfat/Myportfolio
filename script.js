// Modern Portfolio JavaScript - Advanced Interactions

class ModernPortfolio {
  constructor() {
    this.init();
    this.bindEvents();
    this.animateOnScroll();
    this.initTheme();
    this.initTypingAnimation();
    this.initParticles();
  }

  init() {
    // Initialize tab functionality
    this.initTabs();
    
    // Initialize skill bars animation
    this.animateSkillBars();
    
    // Initialize portfolio filters
    this.initPortfolioFilters();
    
    // Initialize smooth scrolling
    this.initSmoothScroll();
    
    // Initialize loading animations
    this.initLoadingAnimations();
    
    // Add page load animation
    this.pageLoadAnimation();
  }

  bindEvents() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    // Contact form enhancement
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => this.handleContactForm(e));
    }

    // Add hover effects to cards
    this.addCardHoverEffects();

    // Add click effects to buttons
    this.addButtonEffects();

    // Window resize handler
    window.addEventListener('resize', () => this.handleResize());

    // Scroll handler for animations
    window.addEventListener('scroll', () => this.handleScroll());
  }

  initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => {
          content.classList.remove('block');
          content.classList.add('hidden');
        });
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
          targetContent.classList.remove('hidden');
          targetContent.classList.add('block');
          
          // Add entrance animation
          targetContent.style.animation = 'fadeInUp 0.6s ease-out';
          
          // Trigger skill bar animation if it's the resume tab
          if (targetTab === 'resume') {
            setTimeout(() => this.animateSkillBars(), 200);
          }
        }
      });
    });
  }

  animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress, .skill-fill');
    
    skillBars.forEach((bar, index) => {
      setTimeout(() => {
        bar.style.transform = 'scaleX(1)';
        bar.style.transformOrigin = 'left';
        bar.style.transition = 'transform 1s ease-out';
      }, index * 100);
    });
  }

  initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter projects with animation
        projectCards.forEach((card, index) => {
          const category = card.getAttribute('data-category');
          
          if (filter === 'all' || category === filter) {
            setTimeout(() => {
              card.style.display = 'block';
              card.style.animation = 'fadeInUp 0.6s ease-out';
            }, index * 100);
          } else {
            card.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    this.updateThemeIcon(savedTheme);
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    this.updateThemeIcon(newTheme);
    
    // Add theme transition animation
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 300);
  }

  updateThemeIcon(theme) {
    const themeIcon = document.querySelector('#themeToggle i');
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-purple-400';
    }
  }

  initTypingAnimation() {
    const typingElements = document.querySelectorAll('[data-typing]');
    
    typingElements.forEach(element => {
      const text = element.getAttribute('data-typing');
      const speed = parseInt(element.getAttribute('data-speed')) || 100;
      
      element.textContent = '';
      this.typeText(element, text, speed);
    });
  }

  typeText(element, text, speed) {
    let index = 0;
    const timer = setInterval(() => {
      element.textContent += text[index];
      index++;
      
      if (index >= text.length) {
        clearInterval(timer);
        element.classList.add('typing-complete');
      }
    }, speed);
  }

  initParticles() {
    // Simple particle system for background animation
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles-container';
    particleContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    `;
    
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 50; i++) {
      this.createParticle(particleContainer);
    }
  }

  createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: rgba(6, 182, 212, 0.5);
      border-radius: 50%;
      animation: float ${Math.random() * 10 + 5}s infinite ease-in-out;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-delay: ${Math.random() * 5}s;
    `;
    
    container.appendChild(particle);
  }

  initSmoothScroll() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  initLoadingAnimations() {
    // Add loading states to various elements
    const loadingElements = document.querySelectorAll('.modern-card, .project-card, .cert-card');
    
    loadingElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      
      setTimeout(() => {
        element.style.transition = 'all 0.6s ease-out';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }

  pageLoadAnimation() {
    // Animate page elements on load
    const sidebar = document.querySelector('aside');
    const main = document.querySelector('main');
    
    if (sidebar) {
      sidebar.style.transform = 'translateX(-100%)';
      sidebar.style.transition = 'transform 0.8s ease-out';
      setTimeout(() => {
        sidebar.style.transform = 'translateX(0)';
      }, 200);
    }
    
    if (main) {
      main.style.transform = 'translateX(100%)';
      main.style.transition = 'transform 0.8s ease-out';
      setTimeout(() => {
        main.style.transform = 'translateX(0)';
      }, 400);
    }
  }

  addCardHoverEffects() {
    const cards = document.querySelectorAll('.modern-card, .project-card, .cert-card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
        card.style.boxShadow = '';
      });
    });
  }

  addButtonEffects() {
    const buttons = document.querySelectorAll('.modern-btn, .filter-btn, .social-btn');
    
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}px;
          top: ${y}px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.6s ease-out;
          pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
          ripple.remove();
        }, 600);
      });
    });
  }

  handleContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = document.getElementById('submitBtn');
    const formMessages = document.getElementById('formMessages');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    const originalText = submitBtn.innerHTML;
    
    // Hide previous messages
    formMessages.classList.add('hidden');
    successMessage.classList.add('hidden');
    errorMessage.classList.add('hidden');
    
    // Validate form
    if (!this.validateForm(form)) {
      return;
    }
    
    // Get form data
    const name = form.querySelector('input[name="name"]').value;
    const email = form.querySelector('input[name="email"]').value;
    const subject = form.querySelector('input[name="subject"]').value;
    const message = form.querySelector('textarea[name="message"]').value;
    
    // Create Gmail compose link
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=Kalfat.mehdi@esprit.tn&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Opening Gmail...';
    submitBtn.disabled = true;
    
    // Open Gmail in new tab
    window.open(gmailLink, '_blank');
    
    // Show success message
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i>Gmail Opened!';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      
      formMessages.classList.remove('hidden');
      successMessage.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Gmail opened in new tab! Please send the email from Gmail.';
      successMessage.classList.remove('hidden');
      
      // Reset form
      form.reset();
      
      // Reset button after delay
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        formMessages.classList.add('hidden');
      }, 5000);
    }, 1000);
  }

  validateForm(form) {
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const subject = form.querySelector('input[name="subject"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();
    
    // Basic validation - only check if fields are not empty
    if (!name) {
      this.showValidationError('Please enter your name.');
      return false;
    }
    
    if (!email || !this.isValidEmail(email)) {
      this.showValidationError('Please enter a valid email address.');
      return false;
    }
    
    if (!subject) {
      this.showValidationError('Please enter a subject.');
      return false;
    }
    
    if (!message) {
      this.showValidationError('Please enter a message.');
      return false;
    }
    
    return true;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  showValidationError(message) {
    const formMessages = document.getElementById('formMessages');
    const errorMessage = document.getElementById('errorMessage');
    
    errorMessage.innerHTML = `<i class="fas fa-exclamation-circle mr-2"></i>${message}`;
    formMessages.classList.remove('hidden');
    errorMessage.classList.remove('hidden');
    
    // Hide after 5 seconds
    setTimeout(() => {
      formMessages.classList.add('hidden');
      errorMessage.classList.add('hidden');
    }, 5000);
  }

  animateOnScroll() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          
          // Trigger specific animations
          if (entry.target.classList.contains('skill-progress')) {
            this.animateSkillBars();
          }
        }
      });
    }, observerOptions);
    
    // Observe elements for scroll animations
    const elementsToAnimate = document.querySelectorAll(
      '.modern-card, .project-card, .cert-card, .timeline-item, .skill-progress'
    );
    
    elementsToAnimate.forEach(element => {
      observer.observe(element);
    });
  }

  handleResize() {
    // Handle responsive adjustments
    const isMobile = window.innerWidth < 768;
    const tabContainer = document.querySelector('nav');
    
    if (isMobile && tabContainer) {
      tabContainer.style.overflowX = 'auto';
      tabContainer.style.scrollbarWidth = 'none';
    }
  }

  handleScroll() {
    // Parallax effect for background elements
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.animate-float');
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // Update theme toggle position
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle && scrolled > 100) {
      themeToggle.style.background = 'rgba(0, 0, 0, 0.8)';
      themeToggle.style.backdropFilter = 'blur(10px)';
    } else if (themeToggle) {
      themeToggle.style.background = 'rgba(255, 255, 255, 0.1)';
      themeToggle.style.backdropFilter = 'blur(20px)';
    }
  }
}

// Global function for external tab switching
function switchTab(tabName) {
  const tabButton = document.querySelector(`[data-tab="${tabName}"]`);
  if (tabButton) {
    tabButton.click();
  }
}

// Add ripple effect CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
  
  @keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(20px); }
  }
  
  .animate-in {
    animation: fadeInUp 0.6s ease-out;
  }
  
  .typing-complete::after {
    content: '|';
    animation: blink 1s infinite;
  }
  
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;

document.head.appendChild(rippleStyle);

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ModernPortfolio();
});

// Add some utility functions
const PortfolioUtils = {
  // Smooth scroll to element
  scrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  },
  
  // Copy text to clipboard
  copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      this.showNotification('Copied to clipboard!');
    });
  },
  
  // Show notification
  showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 24px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      border-radius: 8px;
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
};

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;

document.head.appendChild(notificationStyle);
