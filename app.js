document.addEventListener('DOMContentLoaded', () => {

  // LIGHT / DARK MODE THEME TOGGLE
  const navThemeToggle = document.getElementById('nav-theme-toggle');
  const dockThemeToggle = document.getElementById('dock-theme-toggle');
  const navThemeIcon = document.getElementById('nav-theme-icon');
  const dockThemeIcon = document.getElementById('dock-theme-icon');

  // Load theme from localStorage (default to 'dark')
  // One-time reset to force the new default Dark Mode for returning visitors
  if (localStorage.getItem('theme_reset_dark') !== 'true') {
    localStorage.setItem('theme', 'dark');
    localStorage.setItem('theme_reset_dark', 'true');
  }

  // Load theme from localStorage (default to 'dark')
  const currentTheme = localStorage.getItem('theme') || 'dark';
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    updateThemeIcons(true);
  }

  function updateThemeIcons(isLight) {
    if (isLight) {
      if (navThemeIcon) {
        navThemeIcon.className = 'fa-solid fa-sun nav-item-icon';
      }
      if (dockThemeIcon) {
        dockThemeIcon.className = 'fa-solid fa-sun';
      }
      if (navThemeToggle) {
        navThemeToggle.title = 'Switch to Dark Mode';
      }
      if (dockThemeToggle) {
        dockThemeToggle.title = 'Switch to Dark Mode';
      }
    } else {
      if (navThemeIcon) {
        navThemeIcon.className = 'fa-solid fa-moon nav-item-icon';
      }
      if (dockThemeIcon) {
        dockThemeIcon.className = 'fa-solid fa-moon';
      }
      if (navThemeToggle) {
        navThemeToggle.title = 'Switch to Light Mode';
      }
      if (dockThemeToggle) {
        dockThemeToggle.title = 'Switch to Light Mode';
      }
    }
  }

  function toggleTheme() {
    const isLightNow = document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', isLightNow ? 'light' : 'dark');
    updateThemeIcons(isLightNow);
    createNotification(`Switched to ${isLightNow ? 'Light' : 'Dark'} Mode!`);
  }

  if (navThemeToggle) {
    navThemeToggle.addEventListener('click', toggleTheme);
  }
  if (dockThemeToggle) {
    dockThemeToggle.addEventListener('click', toggleTheme);
  }


  // NAVIGATION ACTIVE SECTION HIGHLIGHT
  const navItems = document.querySelectorAll('.nav-item, .dock-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Allow scroll behavior for anchor tags
      if (item.tagName === 'A' && item.getAttribute('href').startsWith('#')) {
        const targetId = item.getAttribute('href');
        if (targetId === '#') return;
        
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Highlight nav item based on scroll position
  const sections = document.querySelectorAll('article.card');
  const scrollOffset = 200;

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - scrollOffset)) {
        current = section.getAttribute('id');
      }
    });

    if (current) {
      navItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        if (href && href.slice(1) === current) {
          item.classList.add('active');
        }
      });
    }
  });

  // CONNECTION BUTTON LOGIC
  const btnConnect = document.getElementById('btn-connect');
  const connectionsCountElement = document.getElementById('connections-count');
  let isConnected = false;

  if (btnConnect) {
    btnConnect.addEventListener('click', () => {
      isConnected = !isConnected;
      
      if (isConnected) {
        btnConnect.innerHTML = '<i class="fa-solid fa-clock"></i> Pending';
        btnConnect.classList.remove('btn-primary');
        btnConnect.classList.add('btn-secondary');
        connectionsCountElement.textContent = '501 connections';
        
        // Open the contact modal to show contact options
        const contactModal = document.getElementById('contact-modal');
        if (contactModal) {
          contactModal.classList.add('active');
        }
        createNotification('Opening contact options to connect...');
      } else {
        btnConnect.innerHTML = '<i class="fa-solid fa-user-plus"></i> Connect';
        btnConnect.classList.remove('btn-secondary');
        btnConnect.classList.add('btn-primary');
        connectionsCountElement.textContent = '500+ connections';
      }
    });
  }

  // Connect buttons in "People Also Viewed" sidebar
  const sidebarConnectBtns = document.querySelectorAll('.btn-connect-viewed');
  sidebarConnectBtns.forEach(btn => {
    let subConnected = false;
    const targetName = btn.getAttribute('data-name');
    
    btn.addEventListener('click', () => {
      subConnected = !subConnected;
      if (subConnected) {
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Pending';
        btn.classList.add('btn-secondary');
        btn.style.color = 'var(--text-muted)';
        btn.style.borderColor = 'var(--border-color)';
        createNotification(`Invitation sent to ${targetName}`);
      } else {
        btn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Connect';
        btn.classList.remove('btn-secondary');
        btn.style.color = 'var(--accent-mint)';
        btn.style.borderColor = 'var(--accent-mint)';
      }
    });
  });

  // ==========================================
  // SKILL RECOMMENDATIONS
  // ==========================================
  const endorseButtons = document.querySelectorAll('.btn-endorse');

  // Load state from localStorage if it exists
  endorseButtons.forEach(btn => {
    const skillKey = btn.getAttribute('data-skill');
    const isEndorsed = localStorage.getItem(`endorsed_${skillKey}`) === 'true';
    const counterSpan = btn.parentElement.querySelector('.endorsement-counter');
    let currentCount = parseInt(counterSpan.textContent);
    
    if (isEndorsed) {
      btn.classList.add('endorsed');
      btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Recommended</span>';
    }

    btn.addEventListener('click', () => {
      const currentlyEndorsed = btn.classList.contains('endorsed');
      
      if (!currentlyEndorsed) {
        // Recommend
        btn.classList.add('endorsed');
        btn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Recommended</span>';
        currentCount += 1;
        counterSpan.textContent = `${currentCount} recommendations`;
        localStorage.setItem(`endorsed_${skillKey}`, 'true');
        createNotification(`You recommended Reem Tofik for this skill!`);
      } else {
        // Un-recommend
        btn.classList.remove('endorsed');
        btn.innerHTML = '<i class="fa-solid fa-thumbs-up"></i> <span>Recommend</span>';
        currentCount -= 1;
        counterSpan.textContent = `${currentCount} recommendations`;
        localStorage.setItem(`endorsed_${skillKey}`, 'false');
      }
    });
  });

  // ==========================================
  // CONTACT INFO MODAL
  // ==========================================
  const contactModal = document.getElementById('contact-modal');
  const contactTriggers = document.querySelectorAll('.btn-contact-trigger');
  const btnCloseContact = document.getElementById('btn-close-contact');

  contactTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      contactModal.classList.add('active');
    });
  });

  if (btnCloseContact) {
    btnCloseContact.addEventListener('click', () => {
      contactModal.classList.remove('active');
    });
  }

  // Close modal when clicking outside contents
  window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove('active');
    }
  });

  // Close modal on Escape key press
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal.classList.contains('active')) {
      contactModal.classList.remove('active');
    }
  });

  // ==========================================
  // DIRECT MESSAGING WIDGET LOGIC
  // ==========================================
  const chatWidget = document.getElementById('chat-widget');
  const chatHeader = document.getElementById('chat-header');
  const chatChevron = document.getElementById('chat-chevron');
  const btnMessageTrigger = document.getElementById('btn-message-trigger');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatBody = document.getElementById('chat-body');

  // Minimize/Maximize Chat
  const toggleChat = () => {
    const isExpanded = chatWidget.classList.contains('expanded');
    if (isExpanded) {
      chatWidget.classList.remove('expanded');
      chatChevron.className = 'fa-solid fa-chevron-up';
    } else {
      chatWidget.classList.add('expanded');
      chatChevron.className = 'fa-solid fa-chevron-down';
    }
  };

  chatHeader.addEventListener('click', toggleChat);

  // Message trigger on Profile Hero card
  if (btnMessageTrigger) {
    btnMessageTrigger.addEventListener('click', () => {
      chatWidget.classList.add('expanded');
      chatChevron.className = 'fa-solid fa-chevron-down';
      chatInput.focus();
    });
  }

  // Form submission / Sending Messages
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      appendChatMessage(text, 'sent');
      chatInput.value = '';

      // Simulated Response
      setTimeout(() => {
        simulateReemResponse(text);
      }, 1000);
    });
  }

  function appendChatMessage(text, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${type}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    msgDiv.innerHTML = `
      <p class="message-text">${escapeHTML(text)}</p>
      <span class="message-time">${time}</span>
    `;
    
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  const responses = [
    "Thank you for your message! I'm glad you stopped by my portfolio.",
    "That sounds interesting! Let's schedule a call to talk further.",
    "I'd love to tell you more about my work on Puppy Lovers and Apple Web Redesign. What details are you interested in?",
    "If you have any feedback or project files you'd like to share, I'm ready to take a look!",
    "Feel free to connect with me on GitHub. I'm always up for collaboration."
  ];

  let responseIndex = 0;

  function simulateReemResponse(userMessage) {
    const textLower = userMessage.toLowerCase();
    let reply = "";

    if (textLower.includes('puppy') || textLower.includes('dog')) {
      reply = "The 'Puppy Lovers' web page (WebAssignment 2) features puppy adoption listings, styled slideshows, and custom CSS layout modules.";
    } else if (textLower.includes('apple')) {
      reply = "The 'Apple Web Redesign' (WebAssignment 3) was a design study rebuilding Apple's flagship layout with premium CSS grids and slider micro-interactions.";
    } else if (textLower.includes('ethioconnect') || textLower.includes('connect')) {
      reply = "EthioConnect is a responsive dashboard communications UI built using Bootstrap grids to link local Ethiopian communities.";
    } else if (textLower.includes('license') || textLower.includes('business')) {
      reply = "The Business License Portal is a custom styled form registration interface designed for the Trade Bureau / Mayor's Office in Addis Ababa.";
    } else if (textLower.includes('workflow') || textLower.includes('n8n') || textLower.includes('automation')) {
      reply = "AI Research Workflow includes automated AI search scripts and API integration node maps (n8n JSON) powered by Tavily and custom agents.";
    } else if (textLower.includes('languages') || textLower.includes('c++') || textLower.includes('python') || textLower.includes('java') || textLower.includes('javascript')) {
      reply = "I write code in C++, Python, Java, and JavaScript. I also build AI automations and design UI graphics.";
    } else {
      reply = responses[responseIndex];
      responseIndex = (responseIndex + 1) % responses.length;
    }

    appendChatMessage(reply, 'received');
  }

  // ==========================================
  // SEARCH BAR FILTERING LOGIC
  // ==========================================
  const searchInput = document.getElementById('search-input');
  
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      // Filter Projects
      const projectCards = document.querySelectorAll('.project-card');
      projectCards.forEach(card => {
        const title = card.querySelector('.project-card-title').textContent.toLowerCase();
        const subtitle = card.querySelector('.project-card-subtitle').textContent.toLowerCase();
        const tags = Array.from(card.querySelectorAll('.tech-tag')).map(t => t.textContent.toLowerCase());
        
        const isMatch = title.includes(query) || subtitle.includes(query) || tags.some(t => t.includes(query));
        
        if (isMatch || !query) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });

      // Filter Skills
      const skillItems = document.querySelectorAll('.skill-item');
      skillItems.forEach(item => {
        const name = item.querySelector('.skill-name').textContent.toLowerCase();
        const isMatch = name.includes(query);
        
        if (isMatch || !query) {
          item.style.display = 'flex';
          item.style.opacity = '1';
        } else {
          item.style.display = 'none';
          item.style.opacity = '0';
        }
      });
    });
  }

  // ==========================================
  // CUSTOM TOAST NOTIFICATION WIDGET
  // ==========================================
  function createNotification(message) {
    // Check if toast-container exists, else create it
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
      
      // Add styles dynamically for toast container
      const style = document.createElement('style');
      style.textContent = `
        .toast-container {
          position: fixed;
          bottom: 24px;
          left: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 3000;
          pointer-events: none;
        }
        .toast {
          background-color: var(--bg-card-solid);
          color: var(--text-main);
          border: 1px solid var(--accent-mint);
          padding: 12px 20px;
          border-radius: var(--border-radius-sm);
          font-size: 0.85rem;
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4), var(--glow-shadow);
          transform: translateY(20px);
          opacity: 0;
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .toast.show {
          transform: translateY(0);
          opacity: 1;
        }
        .toast-icon {
          color: var(--accent-mint);
        }
      `;
      document.head.appendChild(style);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="fa-solid fa-circle-check toast-icon"></i>
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger transition Reflow
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Remove toast after duration
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3500);
  }
});
