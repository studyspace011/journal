// js/app.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Display Date
    const dateElement = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('en-US', options);

    // 2. Initialize Theme (Light/Dark)
    initTheme();
});

// Navigation Helper
function openSection(sectionName) {
    window.location.href = `journal.html?section=${sectionName}`;
}

// Theme Logic
function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const storedTheme = localStorage.getItem('theme');

    // Apply saved theme or system preference
    if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Toggle Click Event
    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}