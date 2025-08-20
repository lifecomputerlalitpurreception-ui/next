document.addEventListener("DOMContentLoaded", () => {
  // ==========================
  // Mobile Menu Toggle
  // ==========================
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      // Toggle between bars/close icon
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });
  }

  // ==========================
  // Collect All Categories
  // ==========================
  const allCategories = Array.from(
    document.querySelectorAll(".category-item")
  ).map((item) => ({
    icon: item.querySelector("i") ? item.querySelector("i").className : "",
    text: item.textContent.trim(),
    category: item.dataset.category, // use dataset for real filename
  }));

  // ==========================
  // Search Logic
  // ==========================
  function initSearch() {
    const searchInput = document.getElementById("searchInput");
    const searchDropdown = document.getElementById("searchDropdown");

    if (!searchInput || !searchDropdown) return;

    // Show dropdown on focus
    searchInput.addEventListener("focus", () => updateDropdown(""));

    // Filter categories on typing
    searchInput.addEventListener("input", (e) =>
      updateDropdown(e.target.value.toLowerCase())
    );

    // Hide dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-container")) {
        searchDropdown.style.display = "none";
      }
    });

    function updateDropdown(query) {
      searchDropdown.innerHTML = "";
      const filtered = allCategories.filter((c) =>
        c.text.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        searchDropdown.style.display = "none";
        return;
      }

      searchDropdown.style.display = "block";

      filtered.forEach((cat) => {
        const item = document.createElement("div");
        item.className = "search-dropdown-item";
        item.innerHTML = `<i class="${cat.icon}"></i> ${cat.text}`;
        item.addEventListener("click", () => {
          // Redirect to separate page instead of anchor
          window.location.href = `${cat.category}.html`;
        });
        searchDropdown.appendChild(item);
      });
    }
  }

  // Initialize search
  initSearch();

  // ==========================
  // Category Redirect Clicks
  // ==========================
  document.querySelectorAll(".category-item").forEach((item) => {
    item.addEventListener("click", () => {
      const category = item.dataset.category; // use the data-category attribute
      window.location.href = `${category}.html`; // go to painting.html, photography.html, etc.
    });
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".print");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop < windowHeight - 100) {
        section.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Run on load in case elements are already in view
});



const cards = document.querySelectorAll('.artist-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Animate once
    }
  });
}, {
  threshold: 0.2
});

cards.forEach(card => observer.observe(card));

