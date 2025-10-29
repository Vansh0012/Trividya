const ctaBtn = document.getElementById("cta-btn");
const hero = document.getElementById("hero");
const mainPage = document.getElementById("main-page");
const navbar = document.getElementById("navbar");

ctaBtn.addEventListener("click", () => {
  const video = hero.querySelector("video");

  // Show main page immediately
  mainPage.classList.remove("hidden");
  mainPage.style.opacity = 0;
  mainPage.style.transform = "translateY(20px)";
  navbar.style.opacity = 0;
  navbar.style.transform = "translateY(-20px)";

  // Hero animation (zoom + fade out)
  video.classList.add("zoom-out");
  hero.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  hero.style.opacity = 0;
  hero.style.transform = "scale(1.05) translateY(-50px)";

  // Fade in main page + navbar
  setTimeout(() => {
    mainPage.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    mainPage.style.opacity = 1;
    mainPage.style.transform = "translateY(0)";
    navbar.style.opacity = 1;
    navbar.style.transform = "translateY(0)";
  }, 100);

  // Hide hero after animation
  setTimeout(() => {
    hero.style.display = "none";
    document.body.style.overflow = "auto";
  }, 800);
});

// Typing effect
const typingText = document.querySelector(".typing-text");
const words = ["Learn ethics.", "Build civic sense.", "Empower your mind."];
let wordIndex = 0;
let charIndex = 0;

function typeWord() {
  if (charIndex < words[wordIndex].length) {
    typingText.textContent += words[wordIndex][charIndex];
    charIndex++;
    setTimeout(typeWord, 100);
  } else {
    setTimeout(deleteWord, 1500);
  }
}

function deleteWord() {
  if (charIndex > 0) {
    typingText.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(deleteWord, 50);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWord, 500);
  }
}

typeWord();

// Animate sections on scroll
const sections = document.querySelectorAll("#main-page section, #faq");

function showSections() {
  const triggerBottom = window.innerHeight / 5 * 4;
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom){
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showSections);
showSections();

// Smooth scroll for CTA button
document.querySelectorAll(".scroll-cta").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.target);
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Smooth scroll for Start Learning button
const startCta = document.querySelector('.start-learning-cta');
startCta.addEventListener('click', () => {
  const target = document.querySelector(startCta.dataset.target);
  if(target){
    target.scrollIntoView({ behavior: 'smooth' });
  }
});
// Scroll animation
window.addEventListener("scroll", () => {
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
});

// FAQ Accordion with +/– toggle
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // Close all FAQs first
    faqItems.forEach((other) => {
      other.classList.remove("active");
      other.querySelector(".faq-icon").textContent = "+";
    });

    // Toggle current FAQ
    if (!isActive) {
      item.classList.add("active");
      icon.textContent = "–";
    }
  });
});
// Reveal sections on scroll
// reuse previously declared 'sections' NodeList
// const sections = document.querySelectorAll('#main-page section');

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  sections.forEach(section => {
    const boxTop = section.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      section.classList.add('show');
    } else {
      section.classList.remove('show');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

/* 🌈 Smooth Scrolling for all internal links & CTAs */
document.querySelectorAll('a[href^="#"], .scroll-cta, .back-to-top').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href') || link.dataset.target);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - 60, // adjusts for navbar height
        behavior: 'smooth'
      });
    }
  });
});

/* 🌀 Back to Top Button Appearance */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});


const startLearningBtn = document.getElementById('start-learning-btn');
const courseCards = document.getElementById('course-cards');

startLearningBtn.addEventListener('click', () => {
  // Reveal the course cards
  courseCards.style.display = 'grid';

  // Optional: Smooth scroll to cards
  courseCards.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Animate cards (fade-in)
  const cards = courseCards.querySelectorAll('.card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('fade-in');
    }, index * 200);
  });
});

if (startLearningBtn) {
  startLearningBtn.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.add('fade-out');
    setTimeout(() => {
      window.location.href = 'courses.html';
    }, 500); // delay for fade effect
  });
}





// Smooth scroll for all same-page anchors (robust version)
// Place this at the end of your main script file or before </body>
document.addEventListener('DOMContentLoaded', () => {
  // Get navbar height dynamically (if sticky)
  const navbar = document.getElementById('navbar');
  const navbarHeight = () => (navbar ? navbar.offsetHeight : 0);

  // Select all anchor links that contain a hash (internal anchors)
  const links = Array.from(document.querySelectorAll('a[href*="#"]'));

  links.forEach(link => {
    link.addEventListener('click', function (e) {
      // Get href and ignore empty or just '#'
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      // If link points to another page (has pathname) but same file, allow smooth scroll:
      // We should only handle scroll if the link's target is on the current page.
      // Extract hash from href (works for "#id", "index.html#id" and full URLs)
      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return; // no hash, skip

      const hash = href.slice(hashIndex); // includes '#'
      if (!hash || hash === '#') return;

      // If pathname is present, check if it targets this page
      // Create a temporary <a> to parse
      const tmp = document.createElement('a');
      tmp.href = href;
      const samePage = (tmp.pathname === location.pathname || tmp.pathname === '' || tmp.pathname === location.pathname.replace(/^\//, ''));
      if (!samePage && tmp.hostname !== location.hostname) {
        // External anchor or different page — don't intercept
        return;
      }

      // Find target element by ID (strip any leading #)
      const target = document.querySelector(hash);
      if (!target) {
        // No element found with that ID — let default behavior happen
        return;
      }

      // Prevent default and perform smooth scroll adjusted for navbar
      e.preventDefault();

      const targetTop = target.getBoundingClientRect().top + window.pageYOffset;
      const offset = navbarHeight(); // dynamic navbar height
      const scrollTo = Math.max(0, targetTop - offset - 12); // extra 12px gap

      window.scrollTo({
        top: scrollTo,
        behavior: 'smooth'
      });

      // Optional: update URL hash without jumping (pushState)
      try {
        history.pushState(null, '', hash);
      } catch (err) {
        // ignore if not allowed
      }
    });
  });
});
