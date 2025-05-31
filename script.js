let currentLang = "en";

function toggleExperience(element) {
  console.log('toggle...')
}

// function toggleExperience(element) {
//     const details = element.querySelector('.experience-details');
//     const icon = element.querySelector('.expand-icon');

//     // Close other expanded items
//     document.querySelectorAll('.experience-item').forEach(item => {
//         if (item !== element) {
//             item.classList.remove('expanded');
//             item.querySelector('.experience-details').classList.remove('expanded');
//             item.querySelector('.expand-icon').style.transform = 'rotate(0deg)';
//         }
//     });

//     // Toggle current item
//     element.classList.toggle('expanded');
//     details.classList.toggle('expanded');

//     if (element.classList.contains('expanded')) {
//         icon.style.transform = 'rotate(180deg)';
//     } else {
//         icon.style.transform = 'rotate(0deg)';
//     }
// }

function switchLanguage(lang) {
  if (currentLang === lang) return;

  // Update button states
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  document
    .querySelector(`[onclick="switchLanguage('${lang}')"]`)
    .classList.add("active");

  // Fade out current content
  const currentContent = document.getElementById(`${currentLang}-content`);
  const currentHeader = document.getElementById(`${currentLang}-header`);
  const newContent = document.getElementById(`${lang}-content`);
  const newHeader = document.getElementById(`${lang}-header`);

  // Header transition
  currentHeader.classList.add("hidden");
  newHeader.classList.remove("hidden");

  // Content transition
  currentContent.classList.remove("show");

  setTimeout(() => {
    currentContent.classList.add("hidden");
    newContent.classList.remove("hidden");

    setTimeout(() => {
      newContent.classList.add("show");
      // Re-animate skill bars
      animateSkillBars();
    }, 50);
  }, 300);

  currentLang = lang;
}

function animateSkillBars() {
  // No skill bars to animate anymore - certifications section doesn't use them
}

// Initial animation
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    animateSkillBars();
  }, 1200);
});

// Add smooth hover effects
document
  .querySelectorAll(".contact-item, .experience-item, .education-item")
  .forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "translateX(5px)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "";
    });
  });
