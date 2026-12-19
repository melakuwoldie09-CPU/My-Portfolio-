
document.addEventListener("DOMContentLoaded", function () {

    // MENU
    const menuToggle = document.getElementById("menuToggle");
    const menuPanel = document.getElementById("menuPanel");

    function closeMenu() {
        menuPanel.classList.remove("show");
    }

    menuToggle.addEventListener("click", function () {
        menuPanel.classList.toggle("show");
    });

    menuPanel.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    // LANGUAGE
    const englishBtn = document.getElementById("englishBtn");
    const amharicBtn = document.getElementById("amharicBtn");

    function changeLanguage(language) {
        document.documentElement.lang = language;

        document.querySelectorAll("[data-en]").forEach(function (element) {
            element.textContent = element.getAttribute("data-" + language);
        });

        englishBtn.classList.toggle("active", language === "en");
        amharicBtn.classList.toggle("active", language === "am");

        localStorage.setItem("portfolioLanguage", language);
    }

    englishBtn.addEventListener("click", function () {
        changeLanguage("en");
    });

    amharicBtn.addEventListener("click", function () {
        changeLanguage("am");
    });

    const savedLanguage =
        localStorage.getItem("portfolioLanguage") || "en";

    changeLanguage(savedLanguage);

    // LIGHT AND DARK MODE
    const lightModeBtn = document.getElementById("lightModeBtn");
    const darkModeBtn = document.getElementById("darkModeBtn");

    function changeTheme(theme) {
        document.body.classList.toggle("dark-mode", theme === "dark");

        lightModeBtn.classList.toggle("active", theme === "light");
        darkModeBtn.classList.toggle("active", theme === "dark");

        document.documentElement.setAttribute("data-theme", theme);

        localStorage.setItem("portfolioTheme", theme);

        const themeColor = theme === "dark" ? "#080d18" : "#102a43";
        document.querySelector('meta[name="theme-color"]')
            .setAttribute("content", themeColor);
    }

    lightModeBtn.addEventListener("click", function () {
        changeTheme("light");
    });

    darkModeBtn.addEventListener("click", function () {
        changeTheme("dark");
    });

    const savedTheme =
        localStorage.getItem("portfolioTheme") || "light";

    changeTheme(savedTheme);

    // FOOTER YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent =
            "Please configure an email service before sending messages.";
    });

    // SERVICE WORKER
    if ("serviceWorker" in navigator) {
        window.addEventListener("load", function () {
            navigator.serviceWorker.register("./sw.js")
                .then(function () {
                    console.log("Service Worker registered successfully.");
                })
                .catch(function (error) {
                    console.error("Service Worker error:", error);
                });
        });
    }

});
