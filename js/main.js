/* CampaignClik - Global JavaScript */

document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle ---
  const themeToggle = document.querySelector('.theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';
  
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let newTheme = theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // --- Sticky Navigation Header ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });

  // --- Mobile Hamburger Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- Viewport Reveal Animations ---
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial check

  // --- Success Statistics Counters ---
  const statsSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-number');
  let startedCounters = false;

  const startCounters = () => {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      const suffix = stat.getAttribute('data-suffix') || '';
      const duration = 2000; // ms
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          stat.textContent = target.toLocaleString() + suffix;
        } else {
          stat.textContent = Math.floor(current).toLocaleString() + suffix;
        }
      }, stepTime);
    });
  };

  if (statsSection && statNumbers.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !startedCounters) {
          startCounters();
          startedCounters = true;
        }
      });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      
      // Close other FAQs
      faqItems.forEach(otherItem => otherItem.classList.remove('open'));
      
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // --- Careers Accordion ---
  const careerItems = document.querySelectorAll('.career-item');
  careerItems.forEach(item => {
    const headerEl = item.querySelector('.career-header');
    if (headerEl) {
      headerEl.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        careerItems.forEach(c => c.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // --- Blog Filters and Search ---
  const blogSearch = document.getElementById('blog-search');
  const categoryBtns = document.querySelectorAll('.blog-category-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  const filterBlogPosts = () => {
    const query = blogSearch ? blogSearch.value.toLowerCase() : '';
    const activeCategoryBtn = document.querySelector('.blog-category-btn.active');
    const selectedCategory = activeCategoryBtn ? activeCategoryBtn.getAttribute('data-category') : 'all';

    blogCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      const category = card.getAttribute('data-category');
      
      const matchesQuery = title.includes(query) || desc.includes(query);
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

      if (matchesQuery && matchesCategory) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  if (categoryBtns && categoryBtns.length > 0) {
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterBlogPosts();
      });
    });
  }

  if (blogSearch) {
    blogSearch.addEventListener('input', filterBlogPosts);
  }

  // --- Global Modal Actions (Enrollment & Careers) ---
  const modalOverlay = document.getElementById('global-modal');
  const modalContainer = document.getElementById('modal-dynamic-content');
  const modalClose = document.querySelector('.modal-close-btn');

  const openModal = (htmlContent) => {
    if (modalOverlay && modalContainer) {
      modalContainer.innerHTML = htmlContent;
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setupModalFormHandlers();
    }
  };

  const closeModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => {
        modalContainer.innerHTML = '';
      }, 300);
    }
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Course Enrollment Trigger
  document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const courseTitle = btn.getAttribute('data-course');
      const courseHtml = `
        <h3 class="form-title">Enroll in Program</h3>
        <p class="form-subtitle">Securing your spot for: <strong>${courseTitle}</strong></p>
        <form id="enrollment-form">
          <input type="hidden" name="course" value="${courseTitle}">
          <div class="form-group">
            <label for="enroll-name">Full Name</label>
            <input type="text" id="enroll-name" class="form-control" placeholder="Afrith Developer" required>
          </div>
          <div class="form-group">
            <label for="enroll-email">Email Address</label>
            <input type="email" id="enroll-email" class="form-control" placeholder="afrith@example.com" required>
          </div>
          <div class="form-group">
            <label for="enroll-phone">Phone Number</label>
            <input type="tel" id="enroll-phone" class="form-control" placeholder="+1 (555) 000-0000" required>
          </div>
          <div class="form-group">
            <label for="enroll-experience">Experience Level</label>
            <select id="enroll-experience" class="form-control" style="background-color: var(--bg-secondary); border-color: var(--border-color); color: var(--text-primary); border-radius: 8px;" required>
              <option value="">Select Level</option>
              <option value="beginner">Beginner (No experience)</option>
              <option value="intermediate">Intermediate (Some marketing knowledge)</option>
              <option value="advanced">Advanced (Industry professional)</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Confirm Enrollment</button>
          <div class="form-feedback" id="enroll-feedback"></div>
        </form>
      `;
      openModal(courseHtml);
    });
  });

  // Career Application Trigger
  document.querySelectorAll('.apply-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const jobTitle = btn.getAttribute('data-job');
      const jobHtml = `
        <h3 class="form-title">Apply for Position</h3>
        <p class="form-subtitle">Join our team as: <strong>${jobTitle}</strong></p>
        <form id="career-form">
          <input type="hidden" name="job" value="${jobTitle}">
          <div class="form-group">
            <label for="apply-name">Full Name</label>
            <input type="text" id="apply-name" class="form-control" placeholder="Jane Doe" required>
          </div>
          <div class="form-group">
            <label for="apply-email">Email Address</label>
            <input type="email" id="apply-email" class="form-control" placeholder="jane.doe@example.com" required>
          </div>
          <div class="form-group">
            <label for="apply-phone">Phone Number</label>
            <input type="tel" id="apply-phone" class="form-control" placeholder="+1 (555) 123-4567" required>
          </div>
          <div class="form-group">
            <label for="apply-portfolio">Portfolio Link / website</label>
            <input type="url" id="apply-portfolio" class="form-control" placeholder="https://myportfolio.com">
          </div>
          <div class="form-group">
            <label for="apply-message">Cover Letter Note</label>
            <textarea id="apply-message" class="form-control" placeholder="Why are you a great fit for this role?" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Submit Application</button>
          <div class="form-feedback" id="apply-feedback"></div>
        </form>
      `;
      openModal(jobHtml);
    });
  });

  // Setup Dynamic Form Listeners inside Modal
  const setupModalFormHandlers = () => {
    const enrollForm = document.getElementById('enrollment-form');
    if (enrollForm) {
      enrollForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const feedback = document.getElementById('enroll-feedback');
        feedback.className = 'form-feedback success';
        feedback.textContent = 'Success! Enrollment requested. We will email details shortly.';
        enrollForm.reset();
        setTimeout(closeModal, 2000);
      });
    }

    const careerForm = document.getElementById('career-form');
    if (careerForm) {
      careerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const feedback = document.getElementById('apply-feedback');
        feedback.className = 'form-feedback success';
        feedback.textContent = 'Application submitted! Our HR team will reach out soon.';
        careerForm.reset();
        setTimeout(closeModal, 2000);
      });
    }
  };

  // --- Contact Form Handling ---
  const contactForm = document.getElementById('agency-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = document.getElementById('contact-feedback');
      feedback.className = 'form-feedback success';
      feedback.textContent = 'Thank you! Your message has been sent successfully. We will contact you within 24 hours.';
      contactForm.reset();
    });
  }

  // --- Newsletter Form Handling ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for subscribing to our Digital Growth Newsletter!');
      newsletterForm.reset();
    });
  }

  // --- Live Chat Window ---
  const chatBubble = document.querySelector('.chat-bubble');
  const chatWindow = document.querySelector('.chat-window');
  const chatClose = document.querySelector('.chat-close');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.querySelector('.chat-send-btn');
  const chatBody = document.querySelector('.chat-body');

  if (chatBubble && chatWindow) {
    chatBubble.addEventListener('click', () => {
      chatWindow.classList.toggle('open');
    });

    if (chatClose) {
      chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('open');
      });
    }

    const appendChatMessage = (text, sender) => {
      const msg = document.createElement('div');
      msg.className = `chat-msg ${sender}`;
      msg.textContent = text;
      chatBody.appendChild(msg);
      chatBody.scrollTop = chatBody.scrollHeight;
    };

    const handleSendMessage = () => {
      const text = chatInput.value.trim();
      if (!text) return;
      
      appendChatMessage(text, 'user');
      chatInput.value = '';

      // Simulate bot typing response
      setTimeout(() => {
        let reply = "Hello! Thanks for reaching out. A CampaignClik strategist will be right with you. What services are you interested in?";
        if (text.toLowerCase().includes('seo')) {
          reply = "SEO is our specialty! We help companies scale organic traffic. Would you like a free SEO audit?";
        } else if (text.toLowerCase().includes('price') || text.toLowerCase().includes('pricing') || text.toLowerCase().includes('cost')) {
          reply = "Our pricing plans depend on the campaign scope. You can review our standard rates on the Courses page or request a customized Marketing Proposal!";
        } else if (text.toLowerCase().includes('course') || text.toLowerCase().includes('learn')) {
          reply = "We offer premium certification programs in digital marketing. Click our Courses page to learn more and enroll!";
        }
        appendChatMessage(reply, 'bot');
      }, 1000);
    };

    if (chatSendBtn) {
      chatSendBtn.addEventListener('click', handleSendMessage);
    }

    if (chatInput) {
      chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          handleSendMessage();
        }
      });
    }
  }
});
