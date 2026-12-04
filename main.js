 let navLinks = document.querySelectorAll(".nav-link");
let sections = document.querySelectorAll("section");
 
window.onscroll = function () {
    sections.forEach(function (section) {
        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute("id");
 
        if (top >= offset && top < offset + height) {
            navLinks.forEach(function (link) {
                link.classList.remove("active");
 
                if (link.getAttribute("href") == "#" + id) {
                    link.classList.add("active");
                }
            });
        }
    });
 
    let topButton = document.getElementById("topButton");
 
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
};
 
let themeButton = document.getElementById("themeButton");
 
themeButton.onclick = function () {
    document.documentElement.classList.toggle("dark");
 
    if (document.documentElement.classList.contains("dark")) {
        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
};
 
let tabButtons = document.querySelectorAll(".tab-button");
let projects = document.querySelectorAll(".project-card");
 
tabButtons.forEach(function (button) {
    button.onclick = function () {
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
 
        button.classList.add("active");
 
        let category = button.getAttribute("data-category");
 
        projects.forEach(function (project) {
            if (category == "all" || project.getAttribute("data-category") == category) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }
        });
    };
});
 
let slides = document.querySelectorAll(".testimonial-slide");
let nextButton = document.getElementById("nextButton");
let previousButton = document.getElementById("previousButton");
let currentSlide = 0;
 
function showSlide(index) {
    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });
 
    slides[index].classList.add("active");
}
 
nextButton.onclick = function () {
    currentSlide++;
 
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
 
    showSlide(currentSlide);
};
 
 let testimonialCards = document.querySelector(".testimonial-cards");
  let dots = document.querySelectorAll(".testimonial-dots span");
 
 
 
nextButton.onclick = function () {
    let firstCard = testimonialCards.firstElementChild;
    testimonialCards.appendChild(firstCard);
    updateDots();
};
 
previousButton.onclick = function () {
    let lastCard = testimonialCards.lastElementChild;
    testimonialCards.prepend(lastCard);
    updateDots();
};
 let themeButton = document.getElementById("themeButton");
 
themeButton.onclick = function () {
    document.documentElement.classList.toggle("dark");
 
    if (document.documentElement.classList.contains("dark")) {
        themeButton.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
        themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
};
 
let gearButton = document.getElementById("gearButton");
let settingsPanel = document.getElementById("settingsPanel");
let closeSettings = document.getElementById("closeSettings");
 
gearButton.onclick = function () {
    settingsPanel.classList.add("open");
};
 
closeSettings.onclick = function () {
    settingsPanel.classList.remove("open");
};
 
