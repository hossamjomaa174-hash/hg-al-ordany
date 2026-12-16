/* Mobile Menu */

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {

  navLinks.classList.toggle("active");

  const icon = menuBtn.querySelector("i");

  if (navLinks.classList.contains("active")) {

    icon.classList.remove("fa-bars");

    icon.classList.add("fa-xmark");

  } else {

    icon.classList.remove("fa-xmark");

    icon.classList.add("fa-bars");

  }

});


/* Close Menu */

document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", function() {

    navLinks.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");

    icon.classList.add("fa-bars");

  });

});


/* Scroll Animation */

const revealElements =
  document.querySelectorAll(".reveal");

const observer =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

        }

      });

    },

    {
      threshold: 0.12
    }

  );

revealElements.forEach(element => {

  observer.observe(element);

});


/* Current Year */

document.getElementById("year").textContent =
  new Date().getFullYear();
