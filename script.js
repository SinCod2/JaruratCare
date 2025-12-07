// Cancer Awareness & Support Website JavaScript
// Enhanced functionality with API integration and interactive features

document.addEventListener("DOMContentLoaded", function () {
  initializeWebsite();
});

function initializeWebsite() {
  initNavigation();
  initHeroAnimations();
  initQuotesAPI();
  initContactForm();
  initScrollEffects();
  initStatsCounter();
  initAccessibility();
  initThemeSystem();
}

// ==================== NAVIGATION ====================
function initNavigation() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const header = document.querySelector(".header");

  // Hamburger menu toggle
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Close menu when clicking nav links
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger?.classList.remove("active");
      navMenu?.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Header scroll effect
  let lastScrollTop = 0;
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
      header.style.background = "rgba(255, 255, 255, 0.98)";
      header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
    } else {
      header.style.background = "rgba(255, 255, 255, 0.95)";
      header.style.boxShadow = "0 1px 2px 0 rgb(0 0 0 / 0.05)";
    }

    // Auto-hide header on scroll down
    if (scrollTop > lastScrollTop && scrollTop > 500) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }
    lastScrollTop = scrollTop;
  });

  // Smooth scrolling for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}

// ==================== HERO ANIMATIONS ====================
function initHeroAnimations() {
  // Enhanced typing effect for hero title
  const titleLines = document.querySelectorAll(".title-line");

  titleLines.forEach((line, index) => {
    line.style.animationDelay = `${index * 0.2}s`;
  });

  // Floating elements animation enhancement
  const floatingElements = document.querySelectorAll(".float-element");
  floatingElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.5}s`;

    // Add random movement
    setInterval(() => {
      if (Math.random() > 0.7) {
        element.style.transform += ` scale(${0.8 + Math.random() * 0.4})`;
      }
    }, 3000 + Math.random() * 2000);
  });
}

// ==================== INSPIRATIONAL QUOTES API ====================
function initQuotesAPI() {
  const quoteText = document.getElementById("daily-quote");
  const quoteAuthor = document.getElementById("quote-author");
  const refreshButton = document.getElementById("refresh-quote");

  // Inspirational quotes database (backup/fallback)
  const inspirationalQuotes = [
    {
      text: "Hope is the thing with feathers that perches in the soul and sings the tune without the words and never stops at all.",
      author: "Emily Dickinson",
    },
    {
      text: "You are braver than you believe, stronger than you seem, and smarter than you think.",
      author: "A.A. Milne",
    },
    {
      text: "The best way to take care of the future is to take care of the present moment.",
      author: "Thich Nhat Hanh",
    },
    {
      text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
      author: "Ralph Waldo Emerson",
    },
    {
      text: "In the middle of difficulty lies opportunity.",
      author: "Albert Einstein",
    },
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    },
    {
      text: "Life is 10% what happens to you and 90% how you react to it.",
      author: "Charles R. Swindoll",
    },
    {
      text: "Your limitation—it's only your imagination.",
      author: "Unknown",
    },
    {
      text: "Sometimes you will never know the value of a moment until it becomes a memory.",
      author: "Dr. Seuss",
    },
    {
      text: "The way to get started is to quit talking and begin doing.",
      author: "Walt Disney",
    },
    {
      text: "Don't let yesterday take up too much of today.",
      author: "Will Rogers",
    },
    {
      text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.",
      author: "Unknown",
    },
  ];

  const cancerSpecificQuotes = [
    {
      text: "Cancer may have started the fight, but I will finish it.",
      author: "Cancer Survivor",
    },
    {
      text: "Every day I choose hope over fear, strength over weakness, and love over despair.",
      author: "Brave Warrior",
    },
    {
      text: "I am not defined by my diagnosis, but by how I choose to live with it.",
      author: "Cancer Fighter",
    },
    {
      text: "In the midst of winter, I found there was, within me, an invincible summer.",
      author: "Albert Camus",
    },
    {
      text: "The human spirit is stronger than anything that can happen to it.",
      author: "C.C. Scott",
    },
  ];

  let allQuotes = [...inspirationalQuotes, ...cancerSpecificQuotes];
  let currentQuoteIndex = 0;

  // Function to get quote from API with fallback
  async function getQuote() {
    try {
      // Primary API: Quotable (reliable free quotes API)
      const response = await fetch(
        "https://api.quotable.io/quotes/random?tags=inspirational|motivational|success|happiness|life&limit=1"
      );

      if (!response.ok) throw new Error("Primary API failed");

      const data = await response.json();
      if (data && data[0]) {
        return {
          text: data[0].content,
          author: data[0].author,
        };
      }
      throw new Error("No quote data");
    } catch (error) {
      console.log("Using fallback quotes due to:", error.message);

      // Fallback to local quotes
      const randomQuote =
        allQuotes[Math.floor(Math.random() * allQuotes.length)];
      return randomQuote;
    }
  }

  // Function to display quote with animation
  async function displayQuote() {
    try {
      refreshButton.disabled = true;
      refreshButton.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i><span>Loading...</span>';

      const quote = await getQuote();

      // Fade out current quote
      quoteText.style.opacity = "0";
      quoteAuthor.style.opacity = "0";

      setTimeout(() => {
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `— ${quote.author}`;

        // Fade in new quote
        quoteText.style.opacity = "1";
        quoteAuthor.style.opacity = "1";

        refreshButton.disabled = false;
        refreshButton.innerHTML =
          '<i class="fas fa-sync-alt"></i><span>New Quote</span>';
      }, 300);
    } catch (error) {
      console.error("Error fetching quote:", error);

      // Show error state
      quoteText.textContent =
        '"Every challenge is an opportunity to grow stronger."';
      quoteAuthor.textContent = "— Anonymous";

      refreshButton.disabled = false;
      refreshButton.innerHTML =
        '<i class="fas fa-sync-alt"></i><span>New Quote</span>';
    }
  }

  // Auto-rotate quotes every 30 seconds
  setInterval(displayQuote, 30000);

  // Manual refresh
  refreshButton?.addEventListener("click", displayQuote);

  // Initial quote load
  displayQuote();
}

// ==================== CONTACT FORM ====================
function initContactForm() {
  const form = document.getElementById("contact-form");
  const formInputs = form.querySelectorAll(".form-input");
  const submitButton = form.querySelector('button[type="submit"]');
  const successMessage = document.getElementById("form-success");

  // Real-time validation
  formInputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => clearFieldError(input));
  });

  // Form submission
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (validateForm()) {
      await submitForm(form, submitButton, successMessage);
    }
  });

  function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}-error`);

    let isValid = true;
    let errorMessage = "";

    switch (fieldName) {
      case "name":
        if (!value) {
          errorMessage = "Name is required";
          isValid = false;
        } else if (value.length < 2) {
          errorMessage = "Name must be at least 2 characters";
          isValid = false;
        } else if (!/^[a-zA-Z\s'-]+$/.test(value)) {
          errorMessage = "Please enter a valid name";
          isValid = false;
        }
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
          errorMessage = "Email is required";
          isValid = false;
        } else if (!emailRegex.test(value)) {
          errorMessage = "Please enter a valid email address";
          isValid = false;
        }
        break;

      case "subject":
        if (!value) {
          errorMessage = "Please select a subject";
          isValid = false;
        }
        break;

      case "message":
        if (!value) {
          errorMessage = "Message is required";
          isValid = false;
        } else if (value.length < 10) {
          errorMessage = "Message must be at least 10 characters";
          isValid = false;
        }
        break;
    }

    if (isValid) {
      field.classList.remove("error");
      errorElement.textContent = "";
      errorElement.classList.remove("show");
    } else {
      field.classList.add("error");
      errorElement.textContent = errorMessage;
      errorElement.classList.add("show");
    }

    return isValid;
  }

  function clearFieldError(field) {
    field.classList.remove("error");
    const errorElement = document.getElementById(`${field.name}-error`);
    errorElement.classList.remove("show");
  }

  function validateForm() {
    let isFormValid = true;

    formInputs.forEach((input) => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    return isFormValid;
  }

  async function submitForm(form, button, successMsg) {
    try {
      button.classList.add("loading");

      // Simulate form submission (replace with actual backend endpoint)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Show success message
      successMsg.classList.add("show");
      form.reset();

      // Hide success message after 5 seconds
      setTimeout(() => {
        successMsg.classList.remove("show");
      }, 5000);

      // Analytics tracking (if implemented)
      if (typeof gtag !== "undefined") {
        gtag("event", "form_submit", {
          event_category: "engagement",
          event_label: "contact_form",
        });
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert(
        "Sorry, there was an error sending your message. Please try again."
      );
    } finally {
      button.classList.remove("loading");
    }
  }
}

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
  // Smooth scroll for buttons
  window.scrollToSection = function (target) {
    const element = document.querySelector(target);
    if (element) {
      const offsetTop = element.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  // Scroll indicator animation
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", () => {
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    });

    // Hide scroll indicator when user scrolls
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset > 200;
      scrollIndicator.style.opacity = scrolled ? "0" : "0.7";
    });
  }

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");

        // Trigger counter animation for stats
        if (entry.target.classList.contains("stat-number")) {
          animateCounter(entry.target);
        }
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".motivation-card, .resource-card, .feature-item, .quote-card, .stat-number"
  );
  animatedElements.forEach((el) => {
    observer.observe(el);
  });
}

// ==================== STATS COUNTER ====================
function initStatsCounter() {
  function animateCounter(element) {
    if (element.classList.contains("animated")) return;

    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeOutQuart * target);

      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent =
          target.toLocaleString() +
          (element.textContent.includes("%") ? "" : "");
        element.classList.add("animated");
      }
    }

    requestAnimationFrame(updateCounter);
  }
}

// ==================== ACCESSIBILITY ====================
function initAccessibility() {
  // Keyboard navigation enhancement
  document.addEventListener("keydown", (e) => {
    // Skip to main content
    if (e.altKey && e.key === "1") {
      document.querySelector("#home")?.focus();
    }

    // Skip to navigation
    if (e.altKey && e.key === "2") {
      document.querySelector(".nav-menu")?.focus();
    }
  });

  // Focus management for mobile menu
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  hamburger?.addEventListener("click", () => {
    if (navMenu?.classList.contains("active")) {
      navLinks[0]?.focus();
    }
  });

  // Reduced motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.setProperty("--transition", "none");
    document.documentElement.style.setProperty("--transition-fast", "none");
  }

  // High contrast mode detection
  if (window.matchMedia("(prefers-contrast: high)").matches) {
    document.body.classList.add("high-contrast");
  }
}

// ==================== THEME SYSTEM ====================
function initThemeSystem() {
  // Auto dark mode based on system preference
  const prefersDarkMode = window.matchMedia("(prefers-color-scheme: dark)");

  function updateTheme(e) {
    if (e.matches) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }

  prefersDarkMode.addEventListener("change", updateTheme);
  updateTheme(prefersDarkMode);
}

// ==================== PERFORMANCE OPTIMIZATIONS ====================

// Lazy loading for images
function initLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Service Worker registration for PWA capabilities
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("SW registered: ", registration);
      })
      .catch((registrationError) => {
        console.log("SW registration failed: ", registrationError);
      });
  });
}

// ==================== UTILITY FUNCTIONS ====================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Error handling and logging
window.addEventListener("error", (e) => {
  console.error("Global error:", e.error);
  // Could send to analytics or error tracking service
});

window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled promise rejection:", e.reason);
});

// ==================== ADDITIONAL FEATURES ====================

// Copy to clipboard functionality
function copyToClipboard(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text);
  } else {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand("copy");
    } catch (err) {
      console.error("Fallback: Oops, unable to copy", err);
    }
    document.body.removeChild(textArea);
  }
}

// Share functionality
function shareContent(title, text, url) {
  if (navigator.share) {
    navigator
      .share({
        title: title,
        text: text,
        url: url,
      })
      .catch(console.error);
  } else {
    // Fallback: copy URL to clipboard
    copyToClipboard(url || window.location.href);
    alert("Link copied to clipboard!");
  }
}

// Print functionality
function printPage() {
  window.print();
}

// ==================== ANALYTICS & TRACKING ====================
function trackEvent(eventName, eventData = {}) {
  // Google Analytics 4
  if (typeof gtag !== "undefined") {
    gtag("event", eventName, eventData);
  }

  // Custom analytics could be added here
  console.log("Event tracked:", eventName, eventData);
}

// Track page interactions
document.addEventListener("click", (e) => {
  const element = e.target.closest("[data-track]");
  if (element) {
    const trackingData = {
      element_type: element.tagName.toLowerCase(),
      element_text: element.textContent.trim().substring(0, 50),
      element_class: element.className,
    };
    trackEvent("element_click", trackingData);
  }
});

// Export functions for global use
window.CancerSupport = {
  scrollToSection: window.scrollToSection,
  copyToClipboard,
  shareContent,
  printPage,
  trackEvent,
};
